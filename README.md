# Dolton Reel — Personal Portfolio

A responsive, three-page portfolio built with semantic HTML, shared CSS, and vanilla JavaScript.

## Pages and files

- `index.html` — Home page and introduction.
- `projects.html` — Projects and practice work.
- `about.html` — About section, skills, and accessible contact form.
- `styles.css` — Shared layout, responsive styling, and color palette.
- `script.js` — Mobile navigation interaction and contact-form validation.

## Accessibility work and WAVE fix notes

The following changes were made across the pages to address common WAVE findings and improve keyboard and screen-reader use. Run WAVE on the published pages and record any additional findings specific to the live scan before submitting.

- Added a descriptive document title and `lang="en"` to each page so browsers and assistive technology can identify each page's purpose and language.
- Added a keyboard-visible skip link to each page so visitors can bypass repeated navigation and move directly to the main content.
- Added a named navigation landmark and `aria-current="page"` to identify the primary navigation and current page.
- Kept one descriptive `h1` on each page and arranged section headings in a logical hierarchy to make page structure easier to navigate.
- Added visible `:focus-visible` outlines to links, buttons, and form controls so keyboard focus is easy to see.
- Used descriptive link text and avoided placeholder links that do not lead to real content.
- Marked decorative initials and project-number artwork as hidden from assistive technology because they do not add meaningful content.
- Added explicit labels, `fieldset`, and `legend` elements to the contact form so every control has an accessible name and related controls are grouped.
- Added required-field guidance, inline error text, `aria-invalid`, and an announced error summary so invalid entries are identified in text rather than color alone.
- Added a live status message to communicate when the entered values pass front-end validation.
- Added responsive layouts and flexible sizing so the pages remain usable on narrow screens and zoomed displays.
- Added a labeled mobile menu button with `aria-expanded` and `aria-controls` so the navigation can be opened and closed without reloading the page.

### WAVE scan record

WAVE is an external browser-based checker, and a live WAVE scan has not been run from this workspace. After publishing the site with GitHub Pages, open each page in WAVE and record the scan date and any remaining items below. Do not mark the scan as passed until you have checked the live pages.

| Page | WAVE scan date | Remaining errors/alerts | Fixes made after scan |
|---|---|---|---|
| Home (`index.html`) | To be completed | To be completed | To be completed |
| Projects (`projects.html`) | To be completed | To be completed | To be completed |
| About/Contact (`about.html`) | To be completed | To be completed | To be completed |

## WCAG AA color contrast checks

Contrast ratios were calculated using the WCAG relative-luminance formula for the exact foreground/background colors used in the stylesheet. WCAG AA requires at least **4.5:1 for normal text** and **3:1 for large text**.

| Foreground text | Background | Contrast ratio | Normal-text AA |
|---|---|---:|---|
| Navy `#1E293B` | Off-white `#F8FAFC` | 13.98:1 | Pass |
| Slate `#475569` | Off-white `#F8FAFC` | 7.24:1 | Pass |
| Navy `#1E293B` | Light slate `#CBD5E1` | 9.85:1 | Pass |
| White `#FFFFFF` | Navy `#1E293B` | 14.63:1 | Pass |
| White `#FFFFFF` | Purple `#6D28D9` | 7.10:1 | Pass |
| White `#FFFFFF` | Dark purple `#5B21B6` | 8.98:1 | Pass |
| Dark purple `#5B21B6` | Off-white `#F8FAFC` | 8.59:1 | Pass |
| Error red `#B42318` | White `#FFFFFF` | 6.57:1 | Pass |
| Success green `#166534` | White `#FFFFFF` | 7.13:1 | Pass |
| Pale lavender `#E9D5FF` | Navy `#1E293B` | 10.75:1 | Pass |
| White `#FFFFFF` | Slate `#475569` | 7.58:1 | Pass |
| White `#FFFFFF` | Project slate `#334155` | 10.35:1 | Pass |

Check these combinations again in the WebAIM Contrast Checker as part of the final submission process. Focus indicators and non-text borders should also remain visually distinguishable.

## Gestalt principles used

- **Proximity:** Project titles, descriptions, and technology labels are grouped inside each project card, while contact labels, inputs, and hints are grouped within their form fields.
- **Similarity:** All project cards use the same spacing, heading treatment, border, and content order, helping visitors recognize them as related items.
- **Common region:** The contact form sits inside one bordered panel, visually separating it from the biography section.

## JavaScript interaction and validation

- **DOM interaction:** `script.js` uses `document.querySelector()` and `addEventListener()` to toggle the mobile navigation menu. The menu visibly opens and closes without a page reload, and its expanded state is exposed with `aria-expanded`.
- **Required-field validation:** The contact form checks that name, email, and message fields are completed and that the email has a valid format.
- **Accessible error feedback:** Invalid fields receive inline messages and `aria-invalid="true"`; an error summary links to each field that needs attention.
- **Error clearing:** When a user corrects a field, its inline error clears and the error summary updates to remove corrected items.
- **No alert dialogs:** Validation feedback is written into the page DOM and announced through accessible status/error regions.

## Color palette and typography

- Navy `#1E293B` — main text, hero, header, and footer.
- Slate `#475569` — secondary text and form borders.
- Light slate `#CBD5E1` — decorative panels and subtle borders.
- Off-white `#F8FAFC` — page background.
- Purple `#6D28D9` — primary buttons and active navigation.
- Dark purple `#5B21B6` — hover states and text links.
- Poppins-style headings and Inter-style body text, with Arial/sans-serif fallbacks.

## Test before submitting

- [ ] Open all three pages on desktop and mobile widths.
- [ ] Use the keyboard only to move through the navigation, links, and form controls.
- [ ] On a narrow screen, open and close the mobile menu and confirm the page does not reload.
- [ ] Submit the empty contact form and confirm each required field shows an inline error.
- [ ] Enter valid values and confirm the inline errors and error-summary items clear.
- [ ] Run WAVE on all three published pages and update the scan record above with actual results.
- [ ] Recheck the color pairs with WebAIM Contrast Checker.

## GitHub Pages publishing

1. Create a new GitHub repository for this portfolio.
2. Upload all six project files (`index.html`, `projects.html`, `about.html`, `styles.css`, `script.js`, and `README.md`) to the repository's root folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish and open the URL shown in Settings → Pages. The home page should load from `index.html`.
6. Run the WAVE and WebAIM checks on the published site, update the scan record, and submit the live URL.

## Contact form limitation

The contact form currently validates entries in the browser only. It does not email, store, or transmit messages. A form service or server endpoint must be connected if the site needs to receive real messages; do not present the current demo as a working email service.
