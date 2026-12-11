# AGENTS.md: electric moped website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an electric moped maker or dealer selling three models, with buy or monthly plans, kerbside service and a test ride form. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - details: `.de__strips` `.de__cap` `.de__stage`
  - routes: `.ro__map` `.ro__route` `.ro__rider` `.ro__dot` `.ro__stop` `.ro__stage`
  - reviews: `.rv__grid`
  - footer: `.ft__mark` `.c`
- The interactive parts and the hooks they use: `components/ui/NavBar.tsx` (`#nav`, `#menu`, `.nav__menu`, `.nav__close`; the `is-hidden` class hides the bar on scroll down), `components/ui/ContactForm.tsx` (`.ct__form`, `.ct__done`, `.ct__error`), `components/ui/PausedSection.tsx` (the `data-paused` mark the opening CSS reads).
- `style={{ '--len': '14' }}` = characters in that display line, spaces included: `Hear the city,` is 14, `not the engine.` is 15, `Arco.` is 5. Change N whenever you change the words.
- The models motion is written in CSS for exactly three models (the rows `#mo-uno`, `#mo-nero`, `#mo-argento` and three thumbnails), and the routes motion pairs five stops with five day dots; the map labels are placed by percentage to match the SVG circles, so move a stop and its label together.
- The battery, the street map, the charge bar and the logo mark are CSS or SVG, not images: recolour them through the colour variables in the tokens, which keep the single red accent.
- Colours and fonts are variables in the tokens (`styles/`): `--color-1` #e9eaec (page ground, nav bar, phone menu), `--color-2` #d4d6d8 (grey panels, photo placeholders, map lines), `--color-3` #ffffff (cards, the Ride monthly plan, question rows, second-style buttons), `--color-4` #121316 (text, main buttons, battery section ground, route line), `--color-5` #555960 (secondary text), `--color-6` #cc2c24 (the only accent: button discs, charge segments, rider, stars, markers, the wordmark full stop), `--color-7` #a2a6ad (text on the dark battery section), `--color-8` #24262b (battery cell and rules on the dark section), `--color-9` #b9bdc3 (hairlines and field borders). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a ride (nav), Book a test ride (phone menu, opening, Own it plan, footer) and Start monthly (Ride monthly plan): now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- Ride an Uno, Ride a Nero and Ride an Argento (`components/sections/Models.tsx`): now `#contact`, the form's Model select is not preselected; a booking page per model, or preselect the model in the form.
- Call us (nav), the phone link in the phone menu, the Still unsure? caption in the questions, the Call pill in the contact section and the footer phone link: now a `tel:` link to the placeholder number; the real number in `tel:` form (+44...) and visible form.
- The Write pill in the contact section and the footer email: now `mailto:` to a placeholder address; the real sales or booking email.
- The test ride form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `model`, `day`) sends nothing: `submit()` only checks name, phone and email. Post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Arco (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (15, Unsplash: opening 1, models 3, workshop 1, details 3, service 2, faq 1, reviews 4, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: Uno £2,490 (or £69 a month), Nero £2,890 (£79 a month), Argento £2,690 (£74 a month), "Own it" £2,490 once, "Ride monthly" £69 a month, "spread it over twelve months at no interest".
- Specs: top speed 45 km/h; range 80, 90 and 70 km; weight 78, 82 and 74 kg; two seats; "a car licence is all you need"; a nine kilo battery with a handle; a charge in three and a half hours.
- Licence rules: a full car licence lets you ride any Arco, a CBT certificate from sixteen, the shop booking the course (faq).
- Winter range: "about a fifth of their range" lost in the cold, sixty kilometres on a frosty week, a spare battery that doubles the range.
- Charging times (19:00, 20:45, 22:30) and the week of rides (14, 9, 12, 19 and 8 km, sixty-two in all).
- Manufacturing: "two thousand" parts in a petrol moped against "two hundred and forty", the works at Harbourside, the test loop of the docks.
- Plan terms: a two-year warranty, a free first service, a helmet and a disc lock in the box, insurance, servicing and tyres included, a yearly swap, a replacement within a day, hand back with a month's notice.
- Service promises: a technician rides to your kerb, forty minutes, brakes, tyres, lights and software, example slots such as Tue 18:30, the report by email.
- Security and weather claims: a tracker and an alarm in the app, sealed motor and battery, "a Bristol downpour is no trouble".
- Reviews: 4.8 out of 5, "more than twelve thousand reviews", the six named riders with districts and quotes; the portraits are stock photos of real people.
- Details: a lamp that sees sixty metres, twelve-inch wheels, heated grips, a USB-C port in the Nero glovebox, a top box and pillion seat on the Uno.
- Test ride offer: thirty minutes on a quiet loop of the harbour, no deposit, helmets provided, a text within the hour.
- Place and company: Bristol, the shop address, phone, email, "Arco Electric Ltd, registered in England" and the copyright year.

## Known limits
- Without JavaScript the phone menu button cannot open the overlay; the footer repeats the section links, so phones can still reach them. The contact form cannot show its thank-you line.
- The nav links on desktop leave out Plans and Questions; they are in the phone overlay and the footer.
- Four sticky sections (models, details, routes, service) hold the screen for about two screens of scrolling each; there are no rules for short landscape screens.
- Counts are fixed in the CSS: three models, ten battery segments, three charging times, three close-ups, five days on the map and four service steps; another count needs new CSS rules.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout; only the opening load-in and the phone photo drift still play. With reduced motion on, nothing moves on its own; the top bar still hides on scroll down.
- The same moped photo is used for the opening, the thumbnail stack and the Uno row, so changing the first model means changing three images.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Arco left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #e9eaec, `surface-panel` #d4d6d8, `surface-card` or `on-dark` #ffffff, `primary` or `on-surface` or `night` #121316, `secondary` or `caption` #555960, `tertiary` or `accent-red` #cc2c24, `caption-dark` #a2a6ad, `night-cell` #24262b, `hairline` #b9bdc3. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Models.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__icon`, `.m-btn-2__label`, `.m-btn-2__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
