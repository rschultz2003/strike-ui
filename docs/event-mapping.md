# Mapping provider events to props

Items take plain props. Your app owns the stream. These tables show which stream events feed which props. Field names follow each provider's public API at the time of writing: check them against the SDK version you run.

## generic

The shape every mapping reduces to.

| What happened | Item | Props to set |
| --- | --- | --- |
| Model starts thinking | `Reasoning` | `streaming` true |
| Thinking text arrives | `Reasoning` | append to `children` |
| Thinking ends | `Reasoning` | `streaming` false, `duration` in ms |
| Model asks for a tool | `ToolCall` | `name`, `args`, `status="running"` |
| Tool needs permission | `ApprovalPrompt` then `ToolCall` | `status="waiting"` on the step; resolve, then run |
| Tool returns | `ToolCall` | `result`, `status="done"`, `duration` |
| Tool throws | `ToolCall` | `error`, `status="failed"` |
| Answer text arrives | `StreamedAnswer` | append to `text`, `streaming` true |
| Answer ends | `StreamedAnswer` | `streaming` false |
| Usage reported | `ContextMeter`, `UsageLedger` | `used` or `segments`; one row per model |
| Sub-agent starts or stops | `DelegationTree` | add a node; update its `status` |
| Control moves to another agent | `Handoff` | `from`, `to`, `reason`, `status` |

Status mapping: not started is `queued`, in flight is `running`, blocked on a person is `waiting`, success is `done`, error is `failed`, cancelled or not needed is `skipped`.

## anthropic

Messages API streaming events.

| Event | Item | Props |
| --- | --- | --- |
| `content_block_start` with `type: "thinking"` | `Reasoning` | `streaming` true |
| `content_block_delta` with `thinking_delta` | `Reasoning` | append `delta.thinking` to `children` |
| `content_block_stop` for a thinking block | `Reasoning` | `streaming` false, `duration` |
| `content_block_start` with `type: "tool_use"` | `ToolCall` | `name` from `content_block.name`, `status="running"`; key by `content_block.id` |
| `content_block_delta` with `input_json_delta` | `ToolCall` | accumulate `delta.partial_json`; parse on `content_block_stop` into `args` |
| Your `tool_result` block with `is_error: false` | `ToolCall` | `result` from `content`, `status="done"` |
| Your `tool_result` block with `is_error: true` | `ToolCall` | `error` from `content`, `status="failed"` |
| `content_block_delta` with `text_delta` | `StreamedAnswer` | append `delta.text` to `text` |
| `message_stop` | `StreamedAnswer` | `streaming` false |
| `message_start` and `message_delta` `usage` | `ContextMeter`, `UsageLedger` | `input_tokens`, `cache_read_input_tokens`, `output_tokens` |
| Citations on text blocks | `Sources`, `Citation` | one source per cited document or URL |

## openai

Responses API streaming events.

| Event | Item | Props |
| --- | --- | --- |
| `response.reasoning_summary_text.delta` | `Reasoning` | `streaming` true, append `delta` |
| `response.reasoning_summary_text.done` | `Reasoning` | `streaming` false |
| `response.output_item.added` with `type: "function_call"` | `ToolCall` | `name`, `status="running"`; key by `call_id` |
| `response.function_call_arguments.delta` and `.done` | `ToolCall` | accumulate, then parse into `args` |
| Your `function_call_output` item | `ToolCall` | `result` or `error`, `status` |
| `response.output_text.delta` | `StreamedAnswer` | append `delta` to `text` |
| `response.completed` | `StreamedAnswer` | `streaming` false; read `response.usage` |
| `response.output_text.annotation.added` with `url_citation` | `Sources`, `Citation` | `title`, `url` |

## vercel-ai-sdk

AI SDK UI message parts from `useChat`.

| Part | Item | Props |
| --- | --- | --- |
| `type: "reasoning"` | `Reasoning` | `children` from `text`; `streaming` while `state` is `"streaming"` |
| `type: "tool-<name>"` with `state: "input-streaming"` | `ToolCall` | `name`, `status="running"`, partial `args` from `input` |
| same, `state: "input-available"` | `ToolCall` | `args` from `input`, `status="running"` |
| same, `state: "output-available"` | `ToolCall` | `result` from `output`, `status="done"` |
| same, `state: "output-error"` | `ToolCall` | `error` from `errorText`, `status="failed"` |
| `type: "text"` | `StreamedAnswer` | `text`; `streaming` while chat `status` is `"streaming"` |
| `type: "source-url"` | `Sources`, `Citation` | `title`, `url` |
| chat `status` | `Composer` | `busy` when `"submitted"` or `"streaming"`; `onStop` calls `stop()` |
