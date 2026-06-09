# Jefferson Sevillano — Portfolio

A fast, zero-build static portfolio for a **Web Developer · Automation Builder · Video Editor**.
No frameworks, no build step — just `index.html`, `styles.css`, and `script.js`. Deploys to Vercel/Netlify/GitHub Pages instantly.

## Preview locally

Open `index.html` directly in a browser, or serve it:

```bash
npx serve .
# or
python -m http.server 5173
```

## Customize (the 6 things to edit)

1. **Your projects** — edit the `<article class="project">` blocks in `index.html`
   (between the `EDIT THESE` comments). Set `data-cat` to `web`, `automation`, or `video`,
   change the `data-emoji` thumbnail, the title/description, and the links.
2. **Social links** — replace the `#` hrefs in the Contact section (GitHub / LinkedIn / YouTube).
3. **Stats** — the three numbers in the hero (`.hero-stats`).
4. **About copy** — the `#about` section.
5. **Email** — already set to `jeffersonsevillano2004@gmail.com` in the contact form + footer.
6. **Colors** — tweak the CSS variables at the top of `styles.css` (`--brand`, `--brand-2`, `--accent`).

### Real contact-form submissions (optional)
The form works as a `mailto:` link out of the box. To collect submissions to a dashboard:
1. Create a free form at <https://formspree.io>.
2. Replace the form's `action="mailto:..."` in `index.html` with your Formspree endpoint
   (e.g. `action="https://formspree.io/f/abcd1234"`).
`script.js` auto-detects the Formspree URL and submits via fetch with an inline success state.

## Deploy

### Vercel (recommended — static, zero config)
```bash
vercel          # preview deploy
vercel --prod   # production
```

### GitHub Pages
Push to a repo, then enable Pages → Deploy from branch → `main` / root.

### Netlify
Drag the folder into the Netlify dashboard, or `netlify deploy --prod`.

---
Built as a SUMAIT AI Agents template.
