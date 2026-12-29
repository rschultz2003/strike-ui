# StrikeUI

**241 free website sections, widgets and animations, for people who build with AI and don’t want it to show.**

<a href="https://strikeui.com"><img src="assets/wall.webp" alt="A wall of the same purple AI page turns into 516 different StrikeUI pieces" width="100%"></a>

[See them working](https://strikeui.com/free) · [Whole library](https://strikeui.com/library.html) · [Connect your AI](https://strikeui.com/connect)

Everything in this repo is free, for your own sites and for client work. If it saves you some time, leave a star so more people find it.

## A few of them

<table>
<tr><td width="33%"><a href="blocks/hero-split.tsx"><img src="assets/hero-split.webp" alt="Hero" width="100%"></a><br><a href="blocks/hero-split.tsx">Hero</a></td><td width="33%"><a href="blocks/kpi-tiles.tsx"><img src="assets/kpi-tiles.webp" alt="Key metrics" width="100%"></a><br><a href="blocks/kpi-tiles.tsx">Key metrics</a></td><td width="33%"><a href="blocks/flavour-pick.tsx"><img src="assets/flavour-pick.webp" alt="Flavour picker" width="100%"></a><br><a href="blocks/flavour-pick.tsx">Flavour picker</a></td></tr>
<tr><td width="33%"><a href="blocks/collection-tiles.tsx"><img src="assets/collection-tiles.webp" alt="Collections" width="100%"></a><br><a href="blocks/collection-tiles.tsx">Collections</a></td><td width="33%"><a href="blocks/switch-cards.tsx"><img src="assets/switch-cards.webp" alt="Setting cards" width="100%"></a><br><a href="blocks/switch-cards.tsx">Setting cards</a></td><td width="33%"><a href="blocks/product-quick.tsx"><img src="assets/product-quick.webp" alt="Quick buy card" width="100%"></a><br><a href="blocks/product-quick.tsx">Quick buy card</a></td></tr>
<tr><td width="33%"><a href="blocks/home-rows.tsx"><img src="assets/home-rows.webp" alt="Homes for sale" width="100%"></a><br><a href="blocks/home-rows.tsx">Homes for sale</a></td><td width="33%"><a href="blocks/habit-grid.tsx"><img src="assets/habit-grid.webp" alt="Habit tracker" width="100%"></a><br><a href="blocks/habit-grid.tsx">Habit tracker</a></td><td width="33%"><a href="blocks/star-face.tsx"><img src="assets/star-face.webp" alt="Feedback slider" width="100%"></a><br><a href="blocks/star-face.tsx">Feedback slider</a></td></tr>
<tr><td width="33%"><a href="blocks/menu-today.tsx"><img src="assets/menu-today.webp" alt="Today’s menu" width="100%"></a><br><a href="blocks/menu-today.tsx">Today’s menu</a></td><td width="33%"><a href="blocks/shipping-goal.tsx"><img src="assets/shipping-goal.webp" alt="Free shipping bar" width="100%"></a><br><a href="blocks/shipping-goal.tsx">Free shipping bar</a></td><td width="33%"><a href="blocks/date-picker.tsx"><img src="assets/date-picker.webp" alt="Date picker" width="100%"></a><br><a href="blocks/date-picker.tsx">Date picker</a></td></tr>
</table>

## Use one

**Ask your AI.** Connect it once, then ask for what you need, such as “add a booking form from StrikeUI”. It works with Claude, ChatGPT, Cursor and anything else that takes a connector.

```
https://strikeui.com/mcp?free
```

**Paste it.** Open a file in the [html](html) folder, copy all of it, and paste it into your page. There’s nothing to install.

**Install it in React.** Needs React 19 and shadcn CLI 4.7 or later.

```bash
npx shadcn@latest add https://strikeui.com/r/faq-list.json
```

It works with npm, pnpm, yarn and bun. To use short names, add this to `components.json`:

```json
{
  "registries": {
    "@strikeui": "https://strikeui.com/r/{name}.json"
  }
}
```

## What’s here

| Folder | What’s in it |
| --- | --- |
| [html](html) | 214 website sections and widgets as plain HTML |
| [blocks](blocks) | The same 214 for React |
| [components](components) | 18 parts for chat and AI apps, in React |
| [motion](motion) | Shimmer Text, in React. A light that moves across a short label like Thinking or Searching while work is in progress. |
| [scenes](scenes) | 8 animated drawings |
| [icons](icons) | 87 moving icons |
| [looks](looks) | 12 styles. Add one file and every piece changes to match |
| [ads](ads) | 4 ad templates |
| [docs](docs) | How to put them together, and [how to make an AI website that doesn’t look like one](docs/stand-out.md) |

Every piece is one file with its styles inside, and it doesn’t load anything from other websites. The looks are the exception: they get their fonts from Google Fonts.

## All the free pieces

<details>
<summary><b>Website sections and widgets</b>, 214</summary>

| Piece | What it does | Install |
| --- | --- | --- |
| [Review grid](blocks/review-grid.tsx) | All your reviews in a masonry grid that stays still, whether they’re one line or a paragraph. | `npx shadcn@latest add https://strikeui.com/r/review-grid.json` |
| [Date picker](blocks/date-picker.tsx) | A monthly calendar for one date or a start and end date. Press the month or year at the top to jump to another. | `npx shadcn@latest add https://strikeui.com/r/date-picker.json` |
| [Date input](blocks/date-field.tsx) | Type a date like 14 March or open the calendar and pick one. It shows the full date back so the day and month don’t get mixed up. | `npx shadcn@latest add https://strikeui.com/r/date-field.json` |
| [Time picker](blocks/time-picker.tsx) | Available times grouped into morning, afternoon and evening. Times that are taken don’t show. | `npx shadcn@latest add https://strikeui.com/r/time-picker.json` |
| [Customer photos](blocks/gallery-wall.tsx) | Up to eight customer photos in staggered columns, each with a first name and suburb. A photo can link to the product in it. | `npx shadcn@latest add https://strikeui.com/r/gallery-wall.json` |
| [Video](blocks/video-player.tsx) | A video with your own cover image. It doesn’t load until someone presses play, so your page stays fast. Works with a video file, YouTube or Vimeo. | `npx shadcn@latest add https://strikeui.com/r/video-player.json` |
| [Review card](blocks/review-card.tsx) | A single review with stars, the customer’s name and a photo of the job. Long reviews are shortened with a Read more link. | `npx shadcn@latest add https://strikeui.com/r/review-card.json` |
| [Service list](blocks/service-cards.tsx) | Up to six services with a short line and a price for each. The row someone hovers over lights up in your colour. | `npx shadcn@latest add https://strikeui.com/r/service-cards.json` |
| [Review request](blocks/star-ask.tsx) | Customers tap a star rating and write a few words that come to you. Everyone gets the same link to post on Google too. | `npx shadcn@latest add https://strikeui.com/r/star-ask.json` |
| [Feedback slider](blocks/star-face.tsx) | Customers drag a slider and the face goes from a frown to a smile. They send you their answer with one button. | `npx shadcn@latest add https://strikeui.com/r/star-face.json` |
| [NPS survey](blocks/score-ten.tsx) | Asks how likely people are to recommend you, from 0 to 10, then asks a follow-up question based on their score. | `npx shadcn@latest add https://strikeui.com/r/score-ten.json` |
| [Review badge](blocks/review-badge.tsx) | Your star rating in a small badge. Press it to see your latest reviews. | `npx shadcn@latest add https://strikeui.com/r/review-badge.json` |
| [Star rating line](blocks/badge-line.tsx) | Your stars, score and number of reviews on one line, linked to where people can check them. | `npx shadcn@latest add https://strikeui.com/r/badge-line.json` |
| [Suburb list](blocks/towns-list.tsx) | A list of the suburbs you cover in large text. Each one can link to its own page, which helps with local search. | `npx shadcn@latest add https://strikeui.com/r/towns-list.json` |
| [How it works](blocks/how-it-works.tsx) | Two to four numbered steps, each a little higher than the last. They appear one after another as you scroll. | `npx shadcn@latest add https://strikeui.com/r/how-it-works.json` |
| [Numbered steps](blocks/steps-numbers.tsx) | Up to four steps down the page with a large number next to each one. | `npx shadcn@latest add https://strikeui.com/r/steps-numbers.json` |
| [Team list](blocks/team-list.tsx) | Up to six people in large type with their role and a line about them. You don’t need photos. | `npx shadcn@latest add https://strikeui.com/r/team-list.json` |
| [Who’s working today](blocks/who-is-in.tsx) | Your team and the days they work. Whoever’s in now is shown first with their finish time, and the others show when they’re back. | `npx shadcn@latest add https://strikeui.com/r/who-is-in.json` |
| [Price list](blocks/price-list.tsx) | Up to three groups of items with prices. Google can read them too. | `npx shadcn@latest add https://strikeui.com/r/price-list.json` |
| [Example prices](blocks/job-costs.tsx) | Recent jobs with a photo, what was done, how long it took and what the customer paid. | `npx shadcn@latest add https://strikeui.com/r/job-costs.json` |
| [RSVP form](blocks/rsvp-form.tsx) | Two big buttons for yes and no. Yes asks for names and food, and no asks for a message. | `npx shadcn@latest add https://strikeui.com/r/rsvp-form.json` |
| [Next departures](blocks/leaves-at.tsx) | The next departures from today’s timetable, counting down in minutes by themselves. | `npx shadcn@latest add https://strikeui.com/r/leaves-at.json` |
| [Signature](blocks/sign-typed.tsx) | Customers type their name and it appears as a handwritten signature. They tick to agree and send it. | `npx shadcn@latest add https://strikeui.com/r/sign-typed.json` |
| [Contact list](blocks/contact-line.tsx) | A list of your team with what each person handles and a button to call them. | `npx shadcn@latest add https://strikeui.com/r/contact-line.json` |
| [Homes for sale](blocks/home-rows.tsx) | Homes in large rows, with a photo, the price, the rooms and when it’s open. Each one is a single link. | `npx shadcn@latest add https://strikeui.com/r/home-rows.json` |
| [Preparation checklist](blocks/tick-list.tsx) | A checklist with a progress bar. It remembers what they’ve ticked when they come back. | `npx shadcn@latest add https://strikeui.com/r/tick-list.json` |
| [Next class](blocks/next-class.tsx) | The next class with who teaches it, when it starts and how many places are left, with a button to book. | `npx shadcn@latest add https://strikeui.com/r/next-class.json` |
| [Today’s menu](blocks/menu-today.tsx) | A daily menu with the day at the top and a price for each dish. Add “gone” to a dish to show it as sold out. | `npx shadcn@latest add https://strikeui.com/r/menu-today.json` |
| [Directions](blocks/find-us.tsx) | Directions by car, public transport or on foot, with a button to switch between them. | `npx shadcn@latest add https://strikeui.com/r/find-us.json` |
| [Opening hours](blocks/opening-hours.tsx) | Says if you’re open right now and shows the whole week as bars, with a marker for the current time. | `npx shadcn@latest add https://strikeui.com/r/opening-hours.json` |
| [Opening hours](blocks/hours-fold.tsx) | One line that says if you’re open and until when. Press it to see the full week with today in bold. | `npx shadcn@latest add https://strikeui.com/r/hours-fold.json` |
| [Busy times](blocks/busy-times.tsx) | Bars for each hour of the day, with the current hour marked. Press a day to see how busy it gets. | `npx shadcn@latest add https://strikeui.com/r/busy-times.json` |
| [Mobile call bar](blocks/call-bar.tsx) | A bar at the bottom of the screen on phones with Call and Book buttons. It appears when people start scrolling. | `npx shadcn@latest add https://strikeui.com/r/call-bar.json` |
| [Rotating headline](blocks/turning-headline.tsx) | A large headline where one word changes every few seconds. Each word can have its own photo. | `npx shadcn@latest add https://strikeui.com/r/turning-headline.json` |
| [Underlined headline](blocks/headline-mark.tsx) | A large headline with one word underlined or circled as if someone drew it with a pen. | `npx shadcn@latest add https://strikeui.com/r/headline-mark.json` |
| [Hero](blocks/hero-split.tsx) | A large headline with two buttons and two short facts, over your own photo or a wall in your colour with moving sunlight. | `npx shadcn@latest add https://strikeui.com/r/hero-split.json` |
| [Centred hero](blocks/hero-centre.tsx) | A centred headline with a line of text and two buttons, above a wide photo. | `npx shadcn@latest add https://strikeui.com/r/hero-centre.json` |
| [Text hero](blocks/hero-words.tsx) | A very large headline on a background in your colour, with no photo. | `npx shadcn@latest add https://strikeui.com/r/hero-words.json` |
| [Photo and text rows](blocks/photo-rows.tsx) | Large photos with a short text next to each, swapping sides on every row. | `npx shadcn@latest add https://strikeui.com/r/photo-rows.json` |
| [Prompt box](blocks/prompt-box.tsx) | A text box that grows as people type, with a send button and a few suggested prompts. | `npx shadcn@latest add https://strikeui.com/r/prompt-box.json` |
| [Quick buy card](blocks/product-quick.tsx) | One product with a photo, price, colours and a buy button on a card you can put anywhere. | `npx shadcn@latest add https://strikeui.com/r/product-quick.json` |
| [Simple product grid](blocks/product-plain.tsx) | Four products with a large photo, name and price. Each one links to its own page. | `npx shadcn@latest add https://strikeui.com/r/product-plain.json` |
| [Last viewed products](blocks/recently-seen.tsx) | The last products someone looked at, newest first. It remembers them in the browser as people move around the shop. | `npx shadcn@latest add https://strikeui.com/r/recently-seen.json` |
| [Collections](blocks/collection-tiles.tsx) | Two to six large photo tiles, each linking to a collection. | `npx shadcn@latest add https://strikeui.com/r/collection-tiles.json` |
| [Colour and size](blocks/option-picker.tsx) | Colour swatches and size buttons. Sold out sizes are crossed out and update with the colour. | `npx shadcn@latest add https://strikeui.com/r/option-picker.json` |
| [Colour and size](blocks/option-line.tsx) | Two dropdown menus, the price and an add to cart button in one line. | `npx shadcn@latest add https://strikeui.com/r/option-line.json` |
| [Flavour picker](blocks/flavour-pick.tsx) | A product card where the photo, the description and the price change with the version people choose. | `npx shadcn@latest add https://strikeui.com/r/flavour-pick.json` |
| [Quantity selector](blocks/quantity-step.tsx) | Plus and minus buttons with the total on the add to cart button. It stops at the stock you have. | `npx shadcn@latest add https://strikeui.com/r/quantity-step.json` |
| [Quantity selector](blocks/pack-size.tsx) | Buttons for the quantities people usually buy, plus Other for any number. | `npx shadcn@latest add https://strikeui.com/r/pack-size.json` |
| [Sticky buy bar](blocks/buy-bar.tsx) | A bar with the product name, price and button. It appears once the main buy button scrolls off screen. | `npx shadcn@latest add https://strikeui.com/r/buy-bar.json` |
| [Cart summary](blocks/bag-line.tsx) | Small photos of the items, how many there are and the total, with a checkout button. | `npx shadcn@latest add https://strikeui.com/r/bag-line.json` |
| [Order summary](blocks/order-total.tsx) | Adds up the items, shipping and tax, takes a discount code, and rolls to the new total. | `npx shadcn@latest add https://strikeui.com/r/order-total.json` |
| [Materials](blocks/made-of.tsx) | One bar split by material, with a line about each one. The parts slide into place when it’s seen. | `npx shadcn@latest add https://strikeui.com/r/made-of.json` |
| [What’s in the box](blocks/in-the-box.tsx) | Shows everything included with a product, with a photo, a name and a short description of each item. | `npx shadcn@latest add https://strikeui.com/r/in-the-box.json` |
| [Care instructions](blocks/care-list.tsx) | A care guide that lists what to do and how often, from daily to yearly. | `npx shadcn@latest add https://strikeui.com/r/care-list.json` |
| [Buy it again](blocks/buy-again.tsx) | Their last order, ready to go again. They can leave something out, and the total follows. | `npx shadcn@latest add https://strikeui.com/r/buy-again.json` |
| [Delivery estimate](blocks/arrives-by.tsx) | The delivery date for an order placed now, based on your cut-off time and shipping days, with a countdown to the cut-off. | `npx shadcn@latest add https://strikeui.com/r/arrives-by.json` |
| [Pre-order](blocks/pre-order.tsx) | A product that ships later, with the date, how many are taken and a button to order now. | `npx shadcn@latest add https://strikeui.com/r/pre-order.json` |
| [Price alert](blocks/price-watch.tsx) | People choose the price they’d pay and leave their email. You write to them when you get there. | `npx shadcn@latest add https://strikeui.com/r/price-watch.json` |
| [Price filter](blocks/price-bands.tsx) | Tick boxes for each price range with the number of products in it. | `npx shadcn@latest add https://strikeui.com/r/price-bands.json` |
| [Small product card](blocks/product-mini.tsx) | A small card with a photo, name, price and link. | `npx shadcn@latest add https://strikeui.com/r/product-mini.json` |
| [Inline product link](blocks/product-line.tsx) | A small product link for blog posts, with a photo, name, price and arrow. | `npx shadcn@latest add https://strikeui.com/r/product-line.json` |
| [Save button](blocks/save-heart.tsx) | A heart button that fills when pressed and stays filled when they come back. | `npx shadcn@latest add https://strikeui.com/r/save-heart.json` |
| [Stock level](blocks/stock-line.tsx) | How many are left in words, with a marker for each one. It changes colour when stock is low. | `npx shadcn@latest add https://strikeui.com/r/stock-line.json` |
| [Stock level](blocks/stock-count.tsx) | A mark for every item in the batch, filled in as they sell. | `npx shadcn@latest add https://strikeui.com/r/stock-count.json` |
| [Language menu](blocks/language-pick.tsx) | A button showing the current language that opens a menu of the others. | `npx shadcn@latest add https://strikeui.com/r/language-pick.json` |
| [Sale banner](blocks/sale-band.tsx) | A wide photo with your discount in very large type, the end date and a button. | `npx shadcn@latest add https://strikeui.com/r/sale-band.json` |
| [Text marquee](blocks/word-ribbon.tsx) | Large scrolling text with small photos between the words. It pauses on hover. | `npx shadcn@latest add https://strikeui.com/r/word-ribbon.json` |
| [Returns steps](blocks/return-steps.tsx) | Your returns process in three illustrated steps, the conditions underneath and a button to start. | `npx shadcn@latest add https://strikeui.com/r/return-steps.json` |
| [Coupon ticket](blocks/offer-reveal.tsx) | A ticket that tears open to show the code. Press the code to copy it. | `npx shadcn@latest add https://strikeui.com/r/offer-reveal.json` |
| [Corner pop-up](blocks/offer-corner.tsx) | A small card in the corner with a code to copy. People can keep reading the page behind it. | `npx shadcn@latest add https://strikeui.com/r/offer-corner.json` |
| [Feature cards](blocks/feature-cards.tsx) | Up to six short features, each with a 3D icon in your colour or your own image. | `npx shadcn@latest add https://strikeui.com/r/feature-cards.json` |
| [Blog posts](blocks/article-cards.tsx) | Your latest three posts with a photo, title and date. | `npx shadcn@latest add https://strikeui.com/r/article-cards.json` |
| [Blog post list](blocks/article-list.tsx) | Up to six post titles with dates, without photos. | `npx shadcn@latest add https://strikeui.com/r/article-list.json` |
| [Article header](blocks/article-top.tsx) | Headline, summary, author, reading time and a full-width photo for the top of an article. | `npx shadcn@latest add https://strikeui.com/r/article-top.json` |
| [Large testimonial](blocks/quote-one.tsx) | One customer quote in very large type with their name. | `npx shadcn@latest add https://strikeui.com/r/quote-one.json` |
| [In the press](blocks/press-line.tsx) | One line from each paper, in large type. Press a name and the quote changes to what they wrote. | `npx shadcn@latest add https://strikeui.com/r/press-line.json` |
| [Contact form](blocks/contact-form.tsx) | Name, contact details and message with clear error messages, next to your phone number. Sends to your email, phone or form service. | `npx shadcn@latest add https://strikeui.com/r/contact-form.json` |
| [Request a call back](blocks/contact-ring.tsx) | One field for a phone number and a Call me button. | `npx shadcn@latest add https://strikeui.com/r/contact-ring.json` |
| [Logo marquee](blocks/logo-row.tsx) | Up to six logos scrolling in one row. Hover or press the button to pause it. | `npx shadcn@latest add https://strikeui.com/r/logo-row.json` |
| [Logo grid](blocks/logo-grid.tsx) | Up to six logos in even rows. | `npx shadcn@latest add https://strikeui.com/r/logo-grid.json` |
| [Logo tiles](blocks/logo-tiles.tsx) | Up to eight logos on large white tiles, each with its name underneath. | `npx shadcn@latest add https://strikeui.com/r/logo-tiles.json` |
| [Guarantees](blocks/trust-strip.tsx) | Two to four guarantees with 3D icons, above the payment methods you accept. On Shopify it shows your store’s own payment methods. | `npx shadcn@latest add https://strikeui.com/r/trust-strip.json` |
| [Guarantee line](blocks/trust-line.tsx) | Two to four short guarantees and your payment logos in one line under the buy button. | `npx shadcn@latest add https://strikeui.com/r/trust-line.json` |
| [Licences and insurance](blocks/proof-papers.tsx) | Your licence, insurance and background checks, with the number of each and a link to verify it. | `npx shadcn@latest add https://strikeui.com/r/proof-papers.json` |
| [Stats](blocks/stat-band.tsx) | Two to four large numbers in a row that count up when they scroll into view. | `npx shadcn@latest add https://strikeui.com/r/stat-band.json` |
| [Stats list](blocks/stat-list.tsx) | Up to four numbers down the page with a label next to each. | `npx shadcn@latest add https://strikeui.com/r/stat-list.json` |
| [Awards](blocks/award-row.tsx) | Awards in large type with the year and who gave them. Lines draw in as the list comes into view. | `npx shadcn@latest add https://strikeui.com/r/award-row.json` |
| [FAQ](blocks/faq-list.tsx) | Questions that open one at a time. | `npx shadcn@latest add https://strikeui.com/r/faq-list.json` |
| [FAQ with contact](blocks/faq-split.tsx) | Questions on the right, with a heading and a contact link that stay in place on the left. | `npx shadcn@latest add https://strikeui.com/r/faq-split.json` |
| [FAQ, all open](blocks/faq-open.tsx) | Every question and answer visible in two columns. | `npx shadcn@latest add https://strikeui.com/r/faq-open.json` |
| [Quick answer](blocks/short-answer.tsx) | A question with a short answer and a few key facts, for the top of an article. Google and AI search can read it too. | `npx shadcn@latest add https://strikeui.com/r/short-answer.json` |
| [Help centre](blocks/help-topics.tsx) | Your help articles sorted by topic, with a field that finds the right one while people type. | `npx shadcn@latest add https://strikeui.com/r/help-topics.json` |
| [Before and after cards](blocks/versus-cards.tsx) | Two cards that show what it’s like now and what it’s like with you. | `npx shadcn@latest add https://strikeui.com/r/versus-cards.json` |
| [Call to action](blocks/call-to-action.tsx) | A large sentence and one or two buttons on a background in your colour. | `npx shadcn@latest add https://strikeui.com/r/call-to-action.json` |
| [Call to action bar](blocks/cta-line.tsx) | One sentence and one button in a slim bar. | `npx shadcn@latest add https://strikeui.com/r/cta-line.json` |
| [Email sign-up](blocks/email-signup.tsx) | An email field next to an illustrated envelope that seals when they sign up. | `npx shadcn@latest add https://strikeui.com/r/email-signup.json` |
| [Inline email sign-up](blocks/email-line.tsx) | A short sentence and an email field in one line. It shows the confirmation in the same spot. | `npx shadcn@latest add https://strikeui.com/r/email-line.json` |
| [Website header](blocks/site-header.tsx) | Your logo, up to five links and a button in a bar that stays at the top. The links open in a full-width menu on phones. | `npx shadcn@latest add https://strikeui.com/r/site-header.json` |
| [Floating header](blocks/header-pill.tsx) | A rounded glass bar that floats at the top of the page. | `npx shadcn@latest add https://strikeui.com/r/header-pill.json` |
| [Website footer](blocks/site-footer.tsx) | A closing headline with a button, then your links and contact details. The year updates by itself. | `npx shadcn@latest add https://strikeui.com/r/site-footer.json` |
| [One-line footer](blocks/footer-line.tsx) | Your name, up to four links and the copyright on one line. | `npx shadcn@latest add https://strikeui.com/r/footer-line.json` |
| [Announcement bar](blocks/news-bar.tsx) | A slim bar at the top of the page that rotates between messages. People can close it. | `npx shadcn@latest add https://strikeui.com/r/news-bar.json` |
| [Announcement pill](blocks/news-pill.tsx) | A small rounded link above your headline with a label, the news and an arrow. | `npx shadcn@latest add https://strikeui.com/r/news-pill.json` |
| [Holiday notice](blocks/away-note.tsx) | Says which days you’re closed and when you’re back. It shows itself before the holiday and goes away after it. | `npx shadcn@latest add https://strikeui.com/r/away-note.json` |
| [Login page](blocks/sign-in.tsx) | Email and password fields next to a large photo, with a show password button and a caps lock warning. | `npx shadcn@latest add https://strikeui.com/r/sign-in.json` |
| [Sign-up page](blocks/sign-up.tsx) | Name, email and password, with a line under the password that says when it’s long enough. | `npx shadcn@latest add https://strikeui.com/r/sign-up.json` |
| [Forgotten password](blocks/reset-link.tsx) | One field for an email address. After sending, it says where to look and lets people send it again. | `npx shadcn@latest add https://strikeui.com/r/reset-link.json` |
| [Link in bio page](blocks/link-list.tsx) | Your photo, name and up to six links for your Instagram, TikTok or X profile. | `npx shadcn@latest add https://strikeui.com/r/link-list.json` |
| [404 page](blocks/not-found.tsx) | A short message and three links for people who land on a page that doesn’t exist. | `npx shadcn@latest add https://strikeui.com/r/not-found.json` |
| [Coming soon page](blocks/coming-soon.tsx) | Your name, a headline, a countdown and an email field on a background in your colour. | `npx shadcn@latest add https://strikeui.com/r/coming-soon.json` |
| [Waitlist place](blocks/queue-place.tsx) | Someone’s place on a waitlist, with a link to share. Every friend who joins moves them up. | `npx shadcn@latest add https://strikeui.com/r/queue-place.json` |
| [Thank you page](blocks/thank-you.tsx) | A thank you message with the next three steps and when they’ll happen. | `npx shadcn@latest add https://strikeui.com/r/thank-you.json` |
| [Usage-based pricing](blocks/usage-price.tsx) | A slider for monthly usage with the total cost. Shows how the price per unit drops at each tier. | `npx shadcn@latest add https://strikeui.com/r/usage-price.json` |
| [Contact button](blocks/quick-contact.tsx) | A round button in the corner that opens to call, text, email and directions. | `npx shadcn@latest add https://strikeui.com/r/quick-contact.json` |
| [Donation form](blocks/give-picker.tsx) | Preset amounts or a custom one, once or monthly, with a line about what each amount pays for. | `npx shadcn@latest add https://strikeui.com/r/give-picker.json` |
| [Leave a tip](blocks/tip-row.tsx) | A photo, a name and three tip amounts to choose from. | `npx shadcn@latest add https://strikeui.com/r/tip-row.json` |
| [Tabs](blocks/simple-tabs.tsx) | Two to four tabs with a text panel. | `npx shadcn@latest add https://strikeui.com/r/simple-tabs.json` |
| [Copy field](blocks/copy-box.tsx) | A code, link or command with a copy button. | `npx shadcn@latest add https://strikeui.com/r/copy-box.json` |
| [Install commands](blocks/code-tabs.tsx) | The same command for npm, pnpm, yarn and others in tabs, with a copy button. It remembers which one they chose. | `npx shadcn@latest add https://strikeui.com/r/code-tabs.json` |
| [Code changes](blocks/code-change.tsx) | Added and removed lines in green and red, with line numbers and a count of each. Copy gives the new version. | `npx shadcn@latest add https://strikeui.com/r/code-change.json` |
| [Back to top button](blocks/back-to-top.tsx) | A round button in the corner with a ring that shows how far down the page people are. | `npx shadcn@latest add https://strikeui.com/r/back-to-top.json` |
| [Progress steps](blocks/step-line.tsx) | Steps along a line with completed ones ticked and the current one highlighted. | `npx shadcn@latest add https://strikeui.com/r/step-line.json` |
| [Progress bar](blocks/progress-line.tsx) | A progress bar with a number that counts up and a line that says what’s happening. | `npx shadcn@latest add https://strikeui.com/r/progress-line.json` |
| [Pagination](blocks/page-turner.tsx) | Page numbers with previous and next buttons. | `npx shadcn@latest add https://strikeui.com/r/page-turner.json` |
| [Load more button](blocks/load-more.tsx) | A Load more button with how many items have been shown so far. | `npx shadcn@latest add https://strikeui.com/r/load-more.json` |
| [Option cards](blocks/choice-cards.tsx) | Two to four cards with a title, text and a picture. The chosen card is highlighted. | `npx shadcn@latest add https://strikeui.com/r/choice-cards.json` |
| [Segmented control](blocks/choice-pills.tsx) | Two to five options in one rounded bar. | `npx shadcn@latest add https://strikeui.com/r/choice-pills.json` |
| [Gift tag](blocks/note-tag.tsx) | A This is a gift tick box that shows a tag with who it’s to and from. | `npx shadcn@latest add https://strikeui.com/r/note-tag.json` |
| [Gift wrapping](blocks/gift-wrap.tsx) | One row with a photo, a price and a tick. Press it and the wrapping is added, press again and it’s gone. | `npx shadcn@latest add https://strikeui.com/r/gift-wrap.json` |
| [Previous and next links](blocks/prev-next.tsx) | Two cards that link to the page before and the page after. | `npx shadcn@latest add https://strikeui.com/r/prev-next.json` |
| [Glossary](blocks/word-list.tsx) | A list of terms with short definitions and a search box. | `npx shadcn@latest add https://strikeui.com/r/word-list.json` |
| [Table of contents](blocks/contents-list.tsx) | Links to each section of the page. The current section is highlighted as people scroll. | `npx shadcn@latest add https://strikeui.com/r/contents-list.json` |
| [Letter from the founder](blocks/founder-note.tsx) | A letter on paper with your photo and signature. | `npx shadcn@latest add https://strikeui.com/r/founder-note.json` |
| [About section](blocks/about-photo.tsx) | A photo next to a heading, two paragraphs and up to three facts about you. | `npx shadcn@latest add https://strikeui.com/r/about-photo.json` |
| [Who it’s for](blocks/for-you.tsx) | Two cards: who your product suits, and who should look for something else. | `npx shadcn@latest add https://strikeui.com/r/for-you.json` |
| [Guarantee badge](blocks/promise-seal.tsx) | A round badge with your guarantee, next to what you promise and what happens if something goes wrong. | `npx shadcn@latest add https://strikeui.com/r/promise-seal.json` |
| [Breadcrumbs](blocks/bread-crumbs.tsx) | Links back to the home page and category. On phones it becomes a single back link. | `npx shadcn@latest add https://strikeui.com/r/bread-crumbs.json` |
| [Back link](blocks/crumb-back.tsx) | A back arrow with the name of the previous page and how many products are on it. | `npx shadcn@latest add https://strikeui.com/r/crumb-back.json` |
| [What’s new pop-up](blocks/new-dot.tsx) | A button with a dot on it that opens the latest update. The dot goes once they’ve seen it. | `npx shadcn@latest add https://strikeui.com/r/new-dot.json` |
| [Job listings](blocks/job-openings.tsx) | Open jobs with location and pay. Buttons filter them by team. | `npx shadcn@latest add https://strikeui.com/r/job-openings.json` |
| [Job cards](blocks/job-cards.tsx) | A card for each job with the pay in large type, and one for general applications. | `npx shadcn@latest add https://strikeui.com/r/job-cards.json` |
| [Cookie banner](blocks/cookie-notice.tsx) | A small card in the corner with Accept and Decline buttons. It remembers the answer. | `npx shadcn@latest add https://strikeui.com/r/cookie-notice.json` |
| [Cookie bar](blocks/cookie-line.tsx) | A slim bar at the bottom of the page with Accept and Decline buttons. | `npx shadcn@latest add https://strikeui.com/r/cookie-line.json` |
| [Button](blocks/button.tsx) | A button that shows when it’s working and when it’s done. It keeps its width, so nothing beside it moves. | `npx shadcn@latest add https://strikeui.com/r/button.json` |
| [Button pair](blocks/button-pair.tsx) | Two buttons that share a row. The one you press grows and the other makes room. | `npx shadcn@latest add https://strikeui.com/r/button-pair.json` |
| [Split button](blocks/split-button.tsx) | The usual action on the left, and an arrow that opens the others. Pick one and it becomes the button. | `npx shadcn@latest add https://strikeui.com/r/split-button.json` |
| [Copy button](blocks/copy-button.tsx) | Two sheets turn into a tick, but only once it’s really copied. | `npx shadcn@latest add https://strikeui.com/r/copy-button.json` |
| [Icon buttons](blocks/icon-buttons.tsx) | A row of icons with one name tag between them. It slides along as you move from icon to icon. | `npx shadcn@latest add https://strikeui.com/r/icon-buttons.json` |
| [Switch](blocks/switch.tsx) | The knob leans the way it will go, widens under your finger and slides across. | `npx shadcn@latest add https://strikeui.com/r/switch.json` |
| [Checkbox](blocks/checkbox.tsx) | The tick is drawn as you press. The box at the top picks everything, and shows a dash while only some are picked. | `npx shadcn@latest add https://strikeui.com/r/checkbox.json` |
| [Radio buttons](blocks/radio.tsx) | The dot grows out from the middle of the one you press as the other one goes. | `npx shadcn@latest add https://strikeui.com/r/radio.json` |
| [Segmented control](blocks/segments.tsx) | The pill slides to what you press. You can also drag it across. | `npx shadcn@latest add https://strikeui.com/r/segments.json` |
| [Slider](blocks/slider.tsx) | The number is on the handle, so it’s always under your eye. The bar gets thicker as you take hold, and leans when you reach the end. | `npx shadcn@latest add https://strikeui.com/r/slider.json` |
| [Number field](blocks/number-field.tsx) | Type it, press plus and minus, or drag the name sideways. Hold a button and it speeds up. At the end the number leans and goes no further. | `npx shadcn@latest add https://strikeui.com/r/number-field.json` |
| [Text field](blocks/text-field.tsx) | The name moves up out of the way as you type. It checks an email address or a phone number once you’re done, and shows a tick when it’s right. | `npx shadcn@latest add https://strikeui.com/r/text-field.json` |
| [Text area](blocks/long-field.tsx) | It grows with what you write, so nothing scrolls inside it. A small ring fills up, and counts down the last twenty letters. | `npx shadcn@latest add https://strikeui.com/r/long-field.json` |
| [Select](blocks/select.tsx) | A list that opens out of the box. One soft bar glides from line to line as you move, and a tick marks what’s chosen. | `npx shadcn@latest add https://strikeui.com/r/select.json` |
| [Popover](blocks/popover.tsx) | A small panel that opens out of its button, with a heading, a few words and one thing to do. | `npx shadcn@latest add https://strikeui.com/r/popover.json` |
| [Dialog](blocks/dialog.tsx) | The button itself grows into the dialog, and shrinks back into place when you close it. So it’s always clear where it came from. | `npx shadcn@latest add https://strikeui.com/r/dialog.json` |
| [Loading marks](blocks/loading-mark.tsx) | Ring, dots, bars, wave, pulse and orbit. They take the colour and size of the words around them. | `npx shadcn@latest add https://strikeui.com/r/loading-mark.json` |
| [Order status](blocks/parcel-line.tsx) | Four steps from ordered to delivered with the expected date. | `npx shadcn@latest add https://strikeui.com/r/parcel-line.json` |
| [Shipping cost table](blocks/ship-costs.tsx) | A table of shipping costs, delivery times and free shipping limits by region. It changes to cards on a phone. | `npx shadcn@latest add https://strikeui.com/r/ship-costs.json` |
| [Free shipping bar](blocks/shipping-goal.tsx) | How much more to spend for free shipping, with a van that moves along as the cart grows. | `npx shadcn@latest add https://strikeui.com/r/shipping-goal.json` |
| [Key metrics](blocks/kpi-tiles.tsx) | One large number with a daily chart behind it and three others in a list. Press one to swap it in. | `npx shadcn@latest add https://strikeui.com/r/kpi-tiles.json` |
| [Metrics row](blocks/kpi-row.tsx) | Up to four metrics in a row with the change and a small chart for each. | `npx shadcn@latest add https://strikeui.com/r/kpi-row.json` |
| [Ranked bar chart](blocks/chart-rank.tsx) | Names with a bar and a number, sorted from highest to lowest. | `npx shadcn@latest add https://strikeui.com/r/chart-rank.json` |
| [To-do list](blocks/task-list.tsx) | A to-do list. Ticked jobs move to the bottom, and you can type in a new one. | `npx shadcn@latest add https://strikeui.com/r/task-list.json` |
| [Simple table](blocks/table-small.tsx) | A small table with room to read. Numbers line up on the right, and the last row can be a total. | `npx shadcn@latest add https://strikeui.com/r/table-small.json` |
| [Transaction list](blocks/payments-list.tsx) | Payments in and out, sorted by day. Money in is green, and you can show just one or the other. | `npx shadcn@latest add https://strikeui.com/r/payments-list.json` |
| [Habit tracker](blocks/habit-grid.tsx) | A week of days for each habit. Press a day to tick it, and the count for the week goes up. | `npx shadcn@latest add https://strikeui.com/r/habit-grid.json` |
| [Goal tracker](blocks/goal-gauge.tsx) | A mark for each one toward your goal, with the number so far and how many are left. | `npx shadcn@latest add https://strikeui.com/r/goal-gauge.json` |
| [Leaderboard](blocks/leader-board.tsx) | A ranking with scores. When the scores change, people move up and down and the numbers roll. | `npx shadcn@latest add https://strikeui.com/r/leader-board.json` |
| [Usage meters](blocks/usage-meter.tsx) | A bar for each limit on the plan, with a warning when one is nearly full. | `npx shadcn@latest add https://strikeui.com/r/usage-meter.json` |
| [Trial reminder](blocks/trial-bar.tsx) | A small card for your sidebar with the days left in a free trial and a button to choose a plan. | `npx shadcn@latest add https://strikeui.com/r/trial-bar.json` |
| [Limit reached](blocks/limit-card.tsx) | Says which limit was reached and what the next plan gives, side by side, with a button to change. | `npx shadcn@latest add https://strikeui.com/r/limit-card.json` |
| [Onboarding checklist](blocks/setup-checklist.tsx) | Setup steps people tick off, with a progress bar. | `npx shadcn@latest add https://strikeui.com/r/setup-checklist.json` |
| [Settings](blocks/settings-list.tsx) | A list of settings with switches. Press anywhere on a row to change it. | `npx shadcn@latest add https://strikeui.com/r/settings-list.json` |
| [Setting cards](blocks/switch-cards.tsx) | A large card for each setting that fills with colour when it’s on. | `npx shadcn@latest add https://strikeui.com/r/switch-cards.json` |
| [Current status](blocks/status-now.tsx) | One overall status with a line for each service. Problems move to the top. | `npx shadcn@latest add https://strikeui.com/r/status-now.json` |
| [New password field](blocks/password-field.tsx) | A password field with a show button, a strength bar and tips for making it stronger. | `npx shadcn@latest add https://strikeui.com/r/password-field.json` |
| [Password checklist](blocks/password-check.tsx) | Lists your password rules and ticks each one off as people type. The button turns on when all three are met. | `npx shadcn@latest add https://strikeui.com/r/password-check.json` |
| [Invite link](blocks/invite-link.tsx) | A link to share with a role, a copy button and a switch to turn it off. | `npx shadcn@latest add https://strikeui.com/r/invite-link.json` |
| [Account menu](blocks/profile-menu.tsx) | A profile photo that opens a menu with account links and Log out. | `npx shadcn@latest add https://strikeui.com/r/profile-menu.json` |
| [Actions menu](blocks/more-menu.tsx) | Three dots that open a short menu of actions. The last one can be red, for deleting. | `npx shadcn@latest add https://strikeui.com/r/more-menu.json` |
| [Light, dark and auto](blocks/theme-switch.tsx) | Three buttons for light, dark and automatic. The page fades between them and remembers the choice. | `npx shadcn@latest add https://strikeui.com/r/theme-switch.json` |
| [Dark mode button](blocks/theme-button.tsx) | A sun that turns into a moon and switches the page to dark mode. | `npx shadcn@latest add https://strikeui.com/r/theme-button.json` |
| [Share buttons](blocks/share-row.tsx) | Buttons to copy the link, text it, email it or open the phone’s share menu. | `npx shadcn@latest add https://strikeui.com/r/share-row.json` |
| [Social links](blocks/social-row.tsx) | Logos for the social accounts you use, all in one colour. | `npx shadcn@latest add https://strikeui.com/r/social-row.json` |
| [Poll](blocks/quick-poll.tsx) | One question with a few answers. Results show after they vote. | `npx shadcn@latest add https://strikeui.com/r/quick-poll.json` |
| [Was this helpful?](blocks/helpful-ask.tsx) | Thumbs up and thumbs down. A thumbs down opens a field for what was missing. | `npx shadcn@latest add https://strikeui.com/r/helpful-ask.json` |
| [Mobile tab bar](blocks/tab-bar.tsx) | Up to five icons at the bottom of the screen on phones, with a badge for the cart. | `npx shadcn@latest add https://strikeui.com/r/tab-bar.json` |
| [Empty state](blocks/empty-state.tsx) | A message about what will show up here and a button to add the first one. | `npx shadcn@latest add https://strikeui.com/r/empty-state.json` |
| [No search results](blocks/empty-search.tsx) | What they searched for and a few other things to try. | `npx shadcn@latest add https://strikeui.com/r/empty-search.json` |
| [File list](blocks/file-rows.tsx) | A list of files with their type, size and a download button for each one. | `npx shadcn@latest add https://strikeui.com/r/file-rows.json` |
| [Confirm button](blocks/confirm-box.tsx) | A delete button that asks people to confirm and says what will be removed. | `npx shadcn@latest add https://strikeui.com/r/confirm-box.json` |
| [Undo message](blocks/undo-bar.tsx) | A small message with an Undo button and a countdown. | `npx shadcn@latest add https://strikeui.com/r/undo-bar.json` |
| [Side panel](blocks/side-sheet.tsx) | A button that opens a panel from the side, with a title, a list of details and a button at the bottom. | `npx shadcn@latest add https://strikeui.com/r/side-sheet.json` |
| [Feedback button](blocks/feedback-tab.tsx) | A small button that opens into a form. People say if it’s a problem, an idea or a question, and send it. | `npx shadcn@latest add https://strikeui.com/r/feedback-tab.json` |
| [AI mode picker](blocks/model-pick.tsx) | A small button that says which mode or model is on. It opens a short list with a line about each one. | `npx shadcn@latest add https://strikeui.com/r/model-pick.json` |
| [AI progress steps](blocks/working-on.tsx) | Each step of a longer job, ticked off as it’s done. The one it’s on has a ring that turns. | `npx shadcn@latest add https://strikeui.com/r/working-on.json` |
| [Approval card](blocks/ask-first.tsx) | What the AI wants to do, the details that matter, and two buttons. Nothing happens until somebody presses one. | `npx shadcn@latest add https://strikeui.com/r/ask-first.json` |
| [Activity log](blocks/log-lines.tsx) | A log with the time and the result of each line. Show everything, or only what went wrong. | `npx shadcn@latest add https://strikeui.com/r/log-lines.json` |
| [Loading placeholder](blocks/loading-card.tsx) | Soft shapes in the place of a list, a card or a page of text, with a slow light moving across them. | `npx shadcn@latest add https://strikeui.com/r/loading-card.json` |
| [Keyboard shortcuts](blocks/shortcut-list.tsx) | A list of shortcuts with drawn keys. Press them on your keyboard and the keys go down on the screen. | `npx shadcn@latest add https://strikeui.com/r/shortcut-list.json` |
| [Quick note](blocks/quick-note.tsx) | A note that saves as you type. It grows with the text and is still there next time. | `npx shadcn@latest add https://strikeui.com/r/quick-note.json` |
| [Text size](blocks/text-size.tsx) | Three letters in three sizes. Press one and the whole page follows, and stays that way next time. | `npx shadcn@latest add https://strikeui.com/r/text-size.json` |
| [Searchable dropdown](blocks/search-select.tsx) | A dropdown people can type in. It finds a match anywhere in the name and shows a line about each one. | `npx shadcn@latest add https://strikeui.com/r/search-select.json` |
| [Active filters](blocks/filter-chips.tsx) | Shows which filters are on. Press one to remove it, or clear them all, and the number of results updates. | `npx shadcn@latest add https://strikeui.com/r/filter-chips.json` |
| [Tag field](blocks/tag-input.tsx) | Type a word and press Enter to add it as a tag. It suggests tags you already use. | `npx shadcn@latest add https://strikeui.com/r/tag-input.json` |
| [Signed-in devices](blocks/device-list.tsx) | Shows where someone is signed in, and lets them sign out a device they don’t know. | `npx shadcn@latest add https://strikeui.com/r/device-list.json` |
| [Tooltip](blocks/info-tip.tsx) | Words with a dotted underline that show an explanation when you hover or press. | `npx shadcn@latest add https://strikeui.com/r/info-tip.json` |
| [Toast messages](blocks/toast-stack.tsx) | Small messages in the corner that disappear by themselves. They can include an Undo button. | `npx shadcn@latest add https://strikeui.com/r/toast-stack.json` |
| [Alert messages](blocks/alert-line.tsx) | Success, info, warning and error messages that stay in the page until they’re closed. | `npx shadcn@latest add https://strikeui.com/r/alert-line.json` |

</details>

<details>
<summary><b>Animated scenes</b>, 8</summary>

| Piece | What it does | Install |
| --- | --- | --- |
| [Card payment](scenes/checkout-tap.tsx) | An animated scene: a card taps a reader, the payment is approved and a receipt prints. | `npx shadcn@latest add https://strikeui.com/r/checkout-tap.json` |
| [Free shipping goal](scenes/cart-build.tsx) | An animated scene: three products are added to a shelf and the total goes up until it reaches free shipping. | `npx shadcn@latest add https://strikeui.com/r/cart-build.json` |
| [Revenue](scenes/revenue-stream.tsx) | An animated scene: payments come in from three sources and the total goes up. | `npx shadcn@latest add https://strikeui.com/r/revenue-stream.json` |
| [Growth chart](scenes/growth-bars.tsx) | An animated scene: seven bars rise one after another and the last one passes the goal. | `npx shadcn@latest add https://strikeui.com/r/growth-bars.json` |
| [Conversion funnel](scenes/funnel-flow.tsx) | An animated scene: visitors move through three stages, with the number and conversion rate for each. | `npx shadcn@latest add https://strikeui.com/r/funnel-flow.json` |
| [AI approval](scenes/approval-gate.tsx) | An animated scene: an AI agent stops at a gate until a person approves the work. | `npx shadcn@latest add https://strikeui.com/r/approval-gate.json` |
| [Online booking](scenes/booking-made.tsx) | An animated scene: a day is circled on a calendar and the booking is confirmed. | `npx shadcn@latest add https://strikeui.com/r/booking-made.json` |
| [Website launch](scenes/site-launch.tsx) | An animated scene: a web page is put together and the sign flips from Publish to Live. | `npx shadcn@latest add https://strikeui.com/r/site-launch.json` |

</details>

<details>
<summary><b>Components</b>, 19</summary>

| Piece | What it does | Install |
| --- | --- | --- |
| [Status Pill](components/status-pill.tsx) | A small label with an icon that shows the state of a run, agent or task. | `npx shadcn@latest add https://strikeui.com/r/status-pill.json` |
| [Run Thread](components/run-thread.tsx) | A list of steps joined by a line that fills in as each step finishes. Put tool calls, reasoning and approvals inside the steps. | `npx shadcn@latest add https://strikeui.com/r/run-thread.json` |
| [Tool Call](components/tool-call.tsx) | One tool call on a small card with its status, name, summary and time. Opens to show the arguments, result and error. Failed calls open by default. | `npx shadcn@latest add https://strikeui.com/r/tool-call.json` |
| [Reasoning](components/reasoning.tsx) | Collapsible model reasoning with a live label while it’s thinking and the duration when it’s done. | `npx shadcn@latest add https://strikeui.com/r/reasoning.json` |
| [Approval Prompt](components/approval-prompt.tsx) | A card that asks a person to approve an action, showing exactly what will run. It keeps a record of the answer. | `npx shadcn@latest add https://strikeui.com/r/approval-prompt.json` |
| [Context Meter](components/context-meter.tsx) | How full the model’s context window is, what’s using it and when it’s close to the limit. | `npx shadcn@latest add https://strikeui.com/r/context-meter.json` |
| [Streamed Answer](components/streamed-answer.tsx) | Text that streams in smoothly with a cursor. It announces full sentences to screen readers. | `npx shadcn@latest add https://strikeui.com/r/streamed-answer.json` |
| [Composer](components/composer.tsx) | A prompt field that grows as you type, sends on Enter and shows a stop button while the agent works. It has slots for your own controls. | `npx shadcn@latest add https://strikeui.com/r/composer.json` |
| [Message](components/message.tsx) | One message in a conversation. The user’s message is in a bubble on the right and the assistant’s reply is full width with its name. | `npx shadcn@latest add https://strikeui.com/r/message.json` |
| [Sources](components/sources.tsx) | A numbered list of sources with matching numbers in the text. | `npx shadcn@latest add https://strikeui.com/r/sources.json` |
| [Stat Card](components/stat-card.tsx) | One large number that rolls when it changes, with the change since the last period, a small trend line and an optional goal. | `npx shadcn@latest add https://strikeui.com/r/stat-card.json` |
| [Trend Chart](components/trend-chart.tsx) | A line chart you can drag across to read each day, with the previous period as a dotted line. | `npx shadcn@latest add https://strikeui.com/r/trend-chart.json` |
| [Bar List](components/bar-list.tsx) | A ranked list with a bar on each row for products, channels, pages or countries. Rows slide when the order changes. | `npx shadcn@latest add https://strikeui.com/r/bar-list.json` |
| [Product Card](components/product-card.tsx) | A product with a photo, colours, a save button, rating and price. The add button turns into a quantity selector with a running total. | `npx shadcn@latest add https://strikeui.com/r/product-card.json` |
| [Order Tracker](components/order-tracker.tsx) | Where an order is, with the delivery estimate, the latest update and the earlier ones. | `npx shadcn@latest add https://strikeui.com/r/order-tracker.json` |
| [Donut Breakdown](components/donut-breakdown.tsx) | A donut chart with the total in the middle and a legend. Slices resize when the numbers change. | `npx shadcn@latest add https://strikeui.com/r/donut-breakdown.json` |
| [Activity Feed](components/activity-feed.tsx) | A live list of sales, sign-ups, refunds or agent actions. New rows slide in at the top. | `npx shadcn@latest add https://strikeui.com/r/activity-feed.json` |
| [Segmented Control](components/segmented-control.tsx) | A control for choosing one of two to five options, with a marker that slides to the choice. | `npx shadcn@latest add https://strikeui.com/r/segmented-control.json` |
| [Shimmer Text](motion/shimmer-text.tsx) | A light that moves across a short label like Thinking or Searching while work is in progress. | `npx shadcn@latest add https://strikeui.com/r/shimmer-text.json` |

</details>

## StrikeUI Pro

The whole library is 516 pieces, with more icons, whole page templates and an editor. It’s one payment of US$99 and includes every update. [See what’s in it](https://strikeui.com/#pricing). The Pro files aren’t in this repo.

## Found a problem?

[Open an issue](../../issues) and say which piece, which browser, and what you expected. This repo is made from the main library, so we fix things there and they show up here with the next release.

## Licence

MIT, for everything in this repo. See [LICENSE](LICENSE).
