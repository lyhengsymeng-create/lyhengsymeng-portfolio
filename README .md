# Lyheng Symeng — Portfolio

Static portfolio built with HTML5, CSS3 and vanilla JavaScript (no frameworks, no build step). Light "Portfolio X"-inspired editorial style, English / Khmer.

## Structure
```
index.html          page markup (English text; Khmer lives in js/script.js)
css/styles.css      design tokens + layout
js/script.js        translations, language switch, mobile menu, active nav, project dialogs
assets/images/      SVG placeholders (replace with real images, keep the same file names or update index.html)
assets/icons/       favicon
```

## Run locally
Open `index.html` in a browser, or serve the folder: `python -m http.server 8000` then visit http://localhost:8000

## Replace placeholders
- `assets/images/profile-placeholder.svg` — profile photo (4:5)
- `assets/images/banking-backend-placeholder.svg`, `inventory-management-placeholder.svg` — real project screenshots
- `assets/images/certificate-placeholder.svg` — the real certificate image (do not add a date or number that is not on the certificate)

## Deploy to Vercel (static site)
1. Push the project to GitHub.
2. In Vercel: Add New Project, import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Deploy.

## Git (run only after you approve the result)
```
git status
git add .
git commit -m "feat: new light editorial portfolio"
git push origin main
```
