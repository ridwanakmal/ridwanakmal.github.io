# Ridwan Akmal — Academic Portfolio Starter

A lightweight, dependency-free HTML/CSS/JavaScript portfolio starter. Font Awesome is loaded from a CDN for icons.

## Files

- `index.html` — page structure and editable content placeholders.
- `css/style.css` — layout, typography, responsive behavior, neutral color palette, and dark mode tokens.
- `js/script.js` — theme persistence, experience modal interactions, and dynamic footer year.

## Run locally

Open `index.html` in a browser. For a local server, run this from the project folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Content editing guide

Search for `EDIT HERE`, `EDIT`, `PROJECT`, `EXPERIENCE`, `EDUCATION`, or `AWARD` comments in `index.html`.

1. **Profile:** Replace the photo, role, affiliation, email, social profile URLs, and CV filename.
2. **About Me:** Put your background and (if you wish) research interests in this introduction. There is no separate Current Focus section.
3. **Projects:** Duplicate `.project-item` for additional work. Keep one primary link per project and label it according to the destination, such as `Code`, `PDF`, `Paper`, or `Demo`.
4. **Experience:** Click the role title to open the full description. For another role, duplicate the timeline item and modal, then make the `data-modal` value match the modal's `id`.
5. **Education:** Replace the degree/program, dates, thesis, and advisor placeholders.
6. **Awards:** Link each award title directly to its shareable certificate URL (for example, a Google Drive link).

## Before publishing

1. Put your profile image named `wisuda-edited.png` beside `index.html`, or update the image `src`.
2. Put your CV PDF named `ridwan-akmal-cv.pdf` beside `index.html`, or update the CV link.
3. Replace all placeholder `href="#"` values with real URLs.
4. Remove placeholder entries that you do not plan to use.

## Color palette

Light mode uses white, gray, and charcoal. Dark mode uses deep charcoal with soft gray text. Both palettes are defined as CSS custom properties near the top of `css/style.css`.
