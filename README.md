# Free HTML genealogy website template with scroll animations and no libraries

Genealogy website template: free HTML in one file, made for a family history research service whose clients leave with a bound folder. It has a worked family tree, three fixed-price packages, four researchers and an enquiry form, laid out as pale paper sheets with coloured index tabs on a black desk. Scrolling is animated in CSS, with no JavaScript library.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/genealogy-website-template/)** · **[Use this template](https://github.com/new?template_name=genealogy-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/genealogy-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/kinfold/)**

<a href="https://8bsite.github.io/genealogy-website-template/"><img src="previews/desktop.png" alt="Genealogy website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/genealogy-website-template/"><img src="previews/phone.png" alt="Genealogy website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/genealogy-website-template/"><img src="previews/scroll.gif" alt="Genealogy website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/genealogy-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/genealogy-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/genealogy-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/genealogy-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my research service: firm name and town, how a case runs and how long it takes, what the client receives in the folder, one sample case, researchers and specialties, fixed packages with prices, reading room address and hours, enquiry email and phone>. Replace demo text and photos first. Motion is CSS scroll-driven animation plus the inline kit: keep the gate script, ids, data-8b attributes, listed classes, fifteen chart entries and four researchers; add no library. Never invent fees.
```

When you vibe code this genealogy website template in Claude Code or Cursor, start by giving the agent what only your firm knows: the town, the method and timeline, what goes in the folder, one real or anonymised case, the researchers, the fees, reading room hours and the enquiry address. It swaps the demo wording first and the photos next, and those photos include stock portraits of real people. Position decides the pedigree chart: entry one is the client, then two parents per entry.

No agent? Click **[Use this template](https://github.com/new?template_name=genealogy-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: six fixed index tabs in four paper colours: Cover, Archive, Case, People, Fees, Write; down the right edge on wide screens, along the top on phones. The current tab sticks out further and a hovered tab slides out of the sheet edge, both by CSS and both still running with reduced motion.
- **One photo. Four spellings.**: the first sheet: heading "One photo. Four spellings.", intro, two links, four spellings of a surname with their sources, two stamped photos and a ghost word. Mouse wheel movement is eased on every sheet of the desk. When the page opens, the heading rises, then the intro, buttons and four spelling rows slide up one after another while the two stamped photos settle.
- **Every hand is readable**: a ledger photo beside five kinds of entries; with scroll motion on, a moving magnifier reads them off it. With your scroll, a paper-edged window with an enlarged copy of the ledger travels down the dimmed photo while the five list titles are underlined one by one.
- **How a case runs**: how a case runs: four step slips, joined by a thread that draws itself while scroll motion is on. An ink thread draws itself from slip to slip as you scroll, each tilted slip straightens onto its place when the thread reaches it, and a highlighter tint sweeps in behind each step label.
- **Inside every folder**: what is in the client folder: four tabs (Tree, Records, Maps, Story), each with a photo, text and two points. The tabs switch the four panels, with arrow keys, Home and End supported, and each photo drops into place the first time it comes into view.
- **The Marr folder**: a worked example: a family tree of twelve named people and three open question marks, growing back four generations. The pedigree chart stays pinned while you scroll roughly a screen and a half, starts zoomed on the client and pulls back while each generation's lines draw, dots appear and names wipe in.
- **Who does the reading**: four researchers as stamp portraits with a name and a specialty. The four portraits start joined in a perforated block and tear apart into their places with your scroll, four in a row on wide screens and two by two on phones, while the names wipe in.
- **Letters back**: five client letters on slips that roll slowly sideways while scroll motion is on, a grid otherwise. The five letter slips drift left in a slow 70 second loop while the row is on screen, pausing on hover and focus; without scroll motion they wrap into a grid.
- **Bring the shoebox**: the reading room: heading, how to bring the family papers, a visit card with address and hours, and a room photo. As you scroll the room photo grows from a small tilted stamp to the full desk width while its image settles from a close crop.
- **Questions**: six questions and answers in native &lt;details&gt; elements. The pressed word Asked deepens as the sheet crosses the screen, and a colour bar sweeps behind a question on hover.
- **Fees**: three fixed-price packages; with scroll motion on, a price slip turns over to the one being read. A price slip sticks to the screen and flips over to show the name and price of the package being read.
- **Open a case**: enquiry sheet: reply time, heading, email with copy button, phone, address and a short form. The reply-time slip drops into place when it first appears, and the pressed word Write deepens as the sheet crosses the screen.
- **Footer**: footer: name and note, two link columns, a huge pressed word and the copyright line with the Design: 8B credit. A raking light crosses the pressed word Yours from left to right while its shadow edges swing and deepen.

## Design

![#0d0d0d](https://img.shields.io/badge/-%230d0d0d-0d0d0d?style=flat-square) the black desk behind the sheets, with a faint grain, and the stamp mask colour  
![#e6ebed](https://img.shields.io/badge/-%23e6ebed-e6ebed?style=flat-square) pale paper sheets, pale index tabs, text on the dark desk and button labels  
![#d4dce5](https://img.shields.io/badge/-%23d4dce5-d4dce5?style=flat-square) blue paper sheets and tabs, and the fill of the button hover panel  
![#cbcfc6](https://img.shields.io/badge/-%23cbcfc6-cbcfc6?style=flat-square) sage paper sheets and tabs, the ink bars under the archive items and the link hover highlight  
![#c5b9c4](https://img.shields.io/badge/-%23c5b9c4-c5b9c4?style=flat-square) mauve paper sheets and tabs, and the highlight behind a question on hover  
![#1b1b1b](https://img.shields.io/badge/-%231b1b1b-1b1b1b?style=flat-square) text on the paper, buttons, rules, chart dots and lines, the thread and dark step badges  
![#474747](https://img.shields.io/badge/-%23474747-474747?style=flat-square) small grey text on paper: chart details and open entries, photo captions, the towns under the letters and form placeholders  
![#f6f8f9](https://img.shields.io/badge/-%23f6f8f9-f6f8f9?style=flat-square) the paper slips (method steps, visit card, reply note, fee slip), the Story folder panel and tab, the reading window outline and the light edge of the pressed words

**Reddit Sans**: all running text, in weights 400 to 800: tight uppercase 800 headings, 700 buttons, links and step titles, 600 labels, and regular body text. **Playwrite US Trad**: the handwriting: photo captions, the open chart entries, letter signatures and the huge pressed words, including Yours in the footer, at one weight (Google Fonts). Paper sheets stand in one column, 820px wide at most, left of centre on the black desk with room on the right for the index tabs; on phones the sheets fill the width and the tabs run along the top. Each sheet pairs a large uppercase heading with a lead and one device: a list of spellings, slips, folder tabs, a pedigree grid, stamped portraits or fees. Four paper tints alternate; the archives and letters sections sit on the desk.

## Questions

**Which parts of the page should stay, and how does an older browser display it?**  
Do not touch the gate script, ids, data-8b attributes, listed classes, four portraits or fifteen chart entries. older browsers, and anyone with reduced motion, gets no CSS scroll-driven animation and no smooth wheel: the family tree shows complete, the fee slip never turns and the letters wrap into a grid. Hovers still work. The nextjs folder keeps these scenes as CSS too, so it works as one of the [Next.js animation examples](https://8b.com/templates/animated-nextjs/) with no animation package.

**Does the enquiry form send anything?**  
No. Not yet. As delivered, the enquiry form checks the fields, prints a thank-you line and empties itself, yet no enquiry leaves the page. To change that, route submissions through Formspree or Netlify Forms, or take out the form and its script. With JavaScript off no thank-you line shows, and the email copy button needs JavaScript and an https page.

**Is there a way to have a research firm site like this without touching code?**  
Yes, by another path. Yes, with [8B's AI website builder](https://8b.com/). It turns one sentence about your genealogy practice into a fresh site design instead of this template. It works inside Claude and ChatGPT. Designing or restyling costs nothing; full HTML export, publishing with hosting and SSL, and AI edits in chat sit on Pro: $9 a month, billed yearly.

## Is it the right base?

It suits a small research service that sells fixed packages and runs a reading room. A practice that bills by the hour and wants a firmer tone suits the [law firm](https://8b.com/templates/fellgate/) template better. Moving the paper takes no animation library: about 28 KB of gzipped code, whereas the GSAP edition weighs 73 KB and adds three more requests. Navigation is the weak spot: six index tabs are all that stays fixed, with no wordmark or menu, and their vertical labels look small on wide screens.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/genealogy-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 121 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 105 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
