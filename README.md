# North Shore Homeworks demo site

This folder is a complete sample website for a fictional roofing, plumbing, and HVAC company. It uses plain HTML, CSS, and a little JavaScript. There is no build step.

The business name, phone number, and street address are made up. Photos come from Unsplash.

## Files

- `index.html` — page content
- `style.css` — colors, layout, and mobile styles
- `script.js` — mobile menu, form errors, and estimate thank-you message
- `images/favicon.svg` — browser tab icon
- `README.md` — this file

All paths are relative, so this folder can be copied to the root of its own repository.

## Open it locally

Open `index.html` in a browser, or from this folder run:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## JavaScript notes

Smooth scrolling and hover effects are done in CSS. JavaScript opens the phone menu, keeps keyboard focus inside the open menu, closes the menu with Escape, checks the estimate form, and shows either clear error messages or a thank-you message. The form does not send a real request. The emergency number is a normal `tel:` link.

## Accessibility audit

This site was checked against WCAG 2.2 Level AAA.

- axe-core with WCAG 2 A, AA, and AAA tags: 0 violations on desktop and mobile
- Pa11y with the WCAG2AAA standard: no issues found
- Keyboard pass: skip link moves focus to the main content; the mobile menu opens, traps Tab, and closes with Escape; an empty form shows an error summary and field-level suggestions
- Manual checks: 7:1 text contrast, solid hero overlay, 44px targets, visible focus styles, labeled fields, 1.5 line height, and reduced-motion support

Re-run the same checks after you change colors, copy, or scripts.

## Put this site on GitHub Pages by itself

1. Create a new GitHub repository.
2. Copy **the contents of this folder** into the root of that repository. `index.html` should sit at the top level, not inside another folder.
3. Push to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Set **Source** to **Deploy from a branch**, then choose `main` and `/ (root)`.
6. After GitHub finishes publishing, the site will be at:

```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

The footer link back to the portfolio is a placeholder: `https://samual-moore-portfolio.example`. Replace it with the real portfolio URL when you have one.
