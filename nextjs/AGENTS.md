# AGENTS.md: genealogy website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`), for a genealogy or family history research service that hands clients a bound folder. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/sections.js`, `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration, in that order).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `lib/motion/sections.js` holds the letters script: it clones the five letter slips into a second copy for the sideways roll, and it must run before the kit numbers the items. Keep `.letters__track` and `data-8b-motion="roll"`.
- Selectors the scene scripts use: `.archives__frame` `.archives__ledger` `.archives__name` (reading window), `.method__slips` (thread), `.fees__body` `.fees__item` `.fees__name` `.fees__amount` (fee slip).
- The pedigree chart is read by index: the first entry is the client, then two parents for each entry in order (entries 2n+1 and 2n+2), and the generation of a line comes from its position. `components/ui/ChartLines.tsx` draws the connecting lines from that order, and the generations scene times each generation from the entry's `--i` (1 + 2 + 4 + 8 entries). Keep fifteen entries in `components/sections/Case.tsx`, or rework the generations in both. `ChartLines` must stay the first child of the `.case__chart` list.
- The four portraits start the people scene joined in one block: the start offsets are inline variables on each `li` of `.people__grid`, set for four columns on wide screens and two on phones. Keep four portraits in this order, or the block does not close.
- The method thread is an SVG path drawn from the positions of the four slips, and each slip straightens on a range timed from its `--i`; the fee slip is built from each `.fees__item`'s `.fees__name` and `.fees__amount`, so keep those classes.
- The folder tabs and panels (`components/ui/FolderSet.tsx`) keep their `id`, `aria-controls` and `aria-labelledby` pairs; the index tabs (`components/sections/Tabs.tsx`) match their `href` to section ids.
- The huge words pressed into the sheets ("Origins", "Method", "Folder", "Lineage", "People", "Visit", "Asked", "Prices", "Write" and "Yours") are text with CSS depth: change them in the JSX and keep them short.
- The tab colours are four paper variables in `styles/tokens.css`; the tabs, the sheets, the badges and the letter slips follow them. Colours and fonts are variables there too; body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Open a case button on the first screen: now `#contact` (the enquiry form); owner's target: the enquiry or booking page, or keep `#contact` once the form is connected.
- See what's in a folder link on the first screen: now `#folder`; owner's target: keep as is.
- Book a visit link in the reading room section: now `#contact`; owner's target: a visit booking page or an appointment form.
- Email address and copy button in `components/ui/ContactTable.tsx`: a mailto link to hello@kinfold.example, and `EMAIL` at the top of the file is what the button copies; owner's target: the enquiry address (change both).
- Phone link in the same file: tel:+441904000000; owner's target: the office phone number.
- The form (fields `scope`, `name`, `email`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` of `components/ui/ContactTable.tsx`, or delete the form.
- The name Kinfold (any letter case); the favicon `app/icon.svg`; title, description and Open Graph tags in `app/layout.tsx`.
- Photos (12, Unsplash: opening 2, archives 1, folder 4 in `components/ui/FolderSet.tsx`, people 4, room 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Service claims: tracing a family through parish registers, census returns and passenger lists, a bound folder, about eight weeks for most families, nothing on the chart until two independent records agree (opening, method, meta description).
- Archive coverage: the 1700s in England and Wales, patchier Ireland and Scotland before about 1820, the National Archives at Kew, county record offices, paid indexes, record agents in Nigeria, Jamaica, Poland, Italy and India (method, questions).
- Fees: £480 about three weeks, £1,250 about eight weeks, from £2,900 four to six months, a third when the case opens and the rest when the folder is ready, a refund if a line runs out early (fees, questions).
- Folder contents: a fold-out chart, an index of names, copies with transcriptions, source notes, marked period plans, a 20 to 40 page written story, a digital copy (`FolderSet.tsx`).
- The worked case: Ruth Marr, a grandmother's photograph, nine weeks, eleven ancestors across four generations, the names, dates and places of fifteen chart entries (case, opening).
- Researchers: four names with specialties and "sixty years in record offices between them, from Truro to Inverness"; the portraits are stock photos of real people (people).
- Client letters: five quotes with names and towns (letters); replace with real letters and ask permission.
- Reading room: "1 Example Lane, York YO1 0AA", Tuesday to Saturday 10 till 4, by appointment, scanning while you wait (room, contact).
- Reply promise: a reply within two working days (contact).
- DNA policy: no kits sold, results from the big testing companies read alongside the paper trail (questions).
- Contact placeholders: hello@kinfold.example, 01904 000 000, and the example name and email address in the form placeholders (contact).
- Company line "Kinfold Research Ltd, York" and "Member of the Register of Qualified Genealogists" (footer): the second names a real register, so state only a membership the owner holds.

## Known limits
- The folder panels, the copy button and the family tree lines need JavaScript: the server markup already hides three of the four folder panels, the copy button does nothing and the tree has no connecting lines until the page has loaded. The form sends nothing until you connect a service.
- The email copy button needs the clipboard API, which is available only on secure (https) pages.
- With scroll motion on, the family tree stage sticks through a 250vh track, which can feel long on short screens.
- The scenes are written for fixed counts: fifteen chart entries, four method slips and four portraits (`data-8b-fixed` on each list).
- Without CSS scroll-driven animations (Firefox today) or with reduced motion, the entrances, the scroll scenes and the smooth wheel are off: the tree stands finished in normal flow with its lines, there is no ledger magnifier or method thread, the fees are a plain list without the turning slip and the letters wrap into a grid. Hovers still run.
- The index tabs are the only fixed navigation (the footer repeats eight section links): there is no wordmark or menu, and the tab labels are small (11px, vertical on wide screens).

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kinfold left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `desk` #0d0d0d, `surface` #e6ebed, `paper-blue` #d4dce5, `paper-sage` #cbcfc6, `tertiary` or `paper-mauve` #c5b9c4, `primary` or `on-surface` #1b1b1b, `secondary` #474747, `slip` #f6f8f9. Fonts: `font-reddit-sans`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3`, `.m-badge-4`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
