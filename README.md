# Free HTML electric moped website template with scroll animations and no libraries

Electric moped website template: a free single HTML page for a maker or dealer selling three models, outright or monthly, with kerbside servicing and a test ride booking form. Pale grey panels, white pill cards and one red accent frame four pinned scroll sections on CSS alone, no JavaScript library. Claude Code, Cursor or Codex can read the bundled AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/electric-moped-website-template/)** · **[Use this template](https://github.com/new?template_name=electric-moped-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/electric-moped-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/arco/)**

<a href="https://8bsite.github.io/electric-moped-website-template/"><img src="previews/desktop.png" alt="Electric moped website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/electric-moped-website-template/"><img src="previews/phone.png" alt="Electric moped website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/electric-moped-website-template/"><img src="previews/scroll.gif" alt="Electric moped website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/electric-moped-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/electric-moped-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/electric-moped-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/electric-moped-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my brand: name, models with specs, range and prices, buy and monthly plan terms, warranty, servicing, licence rules, shop address, how people book a test ride>. Replace the models, plans, map rides and reviews first. Keep three models, five stops, the gate script in the head, the data-8b-section, data-8b-motion and data-8b-items attributes and the classes AGENTS.md lists; set each --len to its line's character count. Add no animation library. Never invent prices, specs, reviews or contacts; ask me.
```

Replace the three models first: names, badges, descriptions, four specs each, prices and monthly prices, then the photos. Next come the two plans, the five rides on the map and the service steps. The models section is built for three models and the map pairs five stops with five day dots. Ask the owner for range, weight, warranty and licence rules. Vibe coding in Claude Code or Cursor fits, as every fact is plain text, and a side-by-side in the guide to [vibe coding templates](https://8b.com/templates/vibe-coding/) shows which agents and builders edit it in place.

No agent? Click **[Use this template](https://github.com/new?template_name=electric-moped-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: four section links, the Arco logo, a Call us button and a Book a ride button; hides on scroll down; phone menu overlay.
- **Hear the city, not the engine.**: first screen: a two-line headline, a test ride button with a price line, three fact pills, and a red moped photo behind them. On load the headline, button, fact pills and photo slide or settle in with CSS keyframes; on phones the photo also drifts sideways in a loop.
- **Three Arcos. One charger.**: three models on a pinned switcher: each photo grows from a stack of thumbnails at the right edge, with name, badge, text, four specs and a price tab (demo: Uno, Nero, Argento). Pinned for about two screens: each next photo grows from the thumbnail stack to full size while the previous one steps back and darkens, and the text swaps.
- **Lift it out. Charge it anywhere.**: dark section: a removable battery lifts out and fills ten segments while three evening times tick off. As the battery passes through the screen it rises, ten segments turn red one by one, three rules draw and the last heading line turns red.
- **Built in Bristol from fewer parts.**: split section: heading, paragraph and two columns beside a workshop photo with a notch caption. The heading rises, the two columns slide in from the left and the photo opens from a round notch at one corner.
- **Three things you touch every day.**: three close-ups on a pinned stage that trade width: the focused strip opens wide, the others close to slivers (demo: lamp, wheel, grips). Pinned: the three close-ups trade width as you scroll (height on phones), so the focused strip opens wide and only its caption shows.
- **A week on one charge.**: pinned map: a street map where a red rider drives a drawn route through five stops while a charge bar empties (demo: a week of errands in Bristol). Pinned: the route draws itself on the map behind a red rider, each stop and day dot lights as it passes and the charge bar shrinks.
- **Buy it, or ride it monthly.**: two plans side by side on a split panel with an "or" disc: own it or ride monthly. The heading rises and each plan's list slides in from the left.
- **Service comes to your kerb.**: four service steps on one horizontal track: two text cards with chips and two photo cards (demo: kerbside servicing). Pinned: the four-step track slides sideways while the photos inside the cards shift a little faster than the cards that hold them.
- **Before you ride.**: heading and a photo with a phone caption beside five questions as native details elements (demo: licence, winter range, flats, rain, theft). The heading rises and the photo opens from a round notch; the five questions are native details elements.
- **Riders rate it 4.8 out of 5.**: six review cards with stars, a quote and a rider, dealt out from a pile in the middle of the grid. The six cards start as one tilted pile mid-grid and fan out across the grid one after another, each landing a beat after the last.
- **Ride one this week.**: test ride form over a photo, with three pills for the shop address, phone and email. The photo opens from a round notch and the three contact pills slide in from the left.
- **Footer**: footer: brand line, three link columns, a large Arco wordmark and a base line with the company line and the Design: 8B credit. The letters of the big wordmark spread from the middle to their places as the footer comes up.

## Design

![#e9eaec](https://img.shields.io/badge/-%23e9eaec-e9eaec?style=flat-square) page ground, the nav bar and the phone menu overlay  
![#d4d6d8](https://img.shields.io/badge/-%23d4d6d8-d4d6d8?style=flat-square) grey panels and photo placeholders, the Own it plan, model badges, river and street lines on the map  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) pill cards, the Ride monthly plan, question rows, the street map ground, the second-style buttons  
![#121316](https://img.shields.io/badge/-%23121316-121316?style=flat-square) text, the main buttons, the battery section ground, the route line, map labels  
![#555960](https://img.shields.io/badge/-%23555960-555960?style=flat-square) secondary text: leads, descriptions, captions, field labels  
![#cc2c24](https://img.shields.io/badge/-%23cc2c24-cc2c24?style=flat-square) the only accent: button icon discs, charge segments, route rider, review stars, list markers, the wordmark full stop  
![#a2a6ad](https://img.shields.io/badge/-%23a2a6ad-a2a6ad?style=flat-square) paragraph text and the slot label on the dark battery section  
![#24262b](https://img.shields.io/badge/-%2324262b-24262b?style=flat-square) battery cell, handle and slot, and the time rules on the dark section  
![#b9bdc3](https://img.shields.io/badge/-%23b9bdc3-b9bdc3?style=flat-square) hairlines between specs, plan items and footer, and form field borders

**Host Grotesk**: the only typeface: tight medium-weight headings and model names, semibold logo and thumbnail names, regular body text, loaded from Google Fonts as one variable font (Google Fonts). Rounded light grey panels sit on a pale ground, with white pill cards and photo corners cut by a notch. Section heads split into a big heading and a short lead. Models, plan panels and service steps each repeat as a set. The battery, the street map with its river, lanes and route, the charge bar and the logo mark are drawn in CSS and SVG, not images. A huge wordmark closes the footer.

## Questions

**Does the test ride form send bookings?**  
No. On submit the script validates name, phone and email, thanks the visitor and locks the button, yet no booking leaves the page. Hook the form up to Formspree or Netlify Forms following AGENTS.md. Also rewrite the thank-you, which promises a text within the hour, and remember the Ride an Uno buttons leave the Model field unselected.

**What does the page show in older browsers or with reduced motion?**  
The finished layout with ordinary scrolling. Without CSS scroll-driven animations in the browser (older browsers), or whenever the visitor's system asks for less motion, nothing pins: the models, close-ups and service steps stack, the battery shows full and the map shows the whole route. Older browsers still play the load-in; the header hides on scroll and the hover fills work.

**The demo is British. Can a dealer in another country use it?**  
Yes, after a text pass. The demo is a Bristol brand: prices in pounds, a CBT certificate, a car licence rule, a UK phone format and a company line registered in England. Licence and insurance rules differ by country, so the owner supplies them; the agent must not guess them.A nextjs folder in the repository turns it into a [Next.js landing page design](https://8b.com/templates/nextjs-landing-page/), one React component per section.

## Is it the right base?

Pick this for one product family in a few models, with scroll motion that explains the battery, range and service. Here the motion is plain CSS, with no animation library and nothing fetched from a CDN: roughly 30 KB of gzipped code in a single file, where the GSAP variant needs 86 KB plus five more requests. For a single gadget or app, a [one-product launch page](https://8b.com/templates/hushkey/) fits better. The weak spot is length: four pinned sections each hold the screen for about two screens.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/electric-moped-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 120 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, MotionPathPlugin, Lenis 1.3.27 from jsDelivr, 104 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
