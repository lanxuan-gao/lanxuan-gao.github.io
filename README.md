# Lanxuan Gao Academic Website — Refined UI Variant

This is the separate visual-redesign version. The original `grad-website`
folder remains unchanged.

## Files
- `index.html` – homepage
- `research.html` – research themes
- `publications.html` – journal papers and presentations
- `cv.html` – CV page
- `contact.html` – contact + links
- `extra.html` – hidden draft page (not published; listed in .gitignore)
- `*-ja.html` – Japanese versions of each page
- `assets/style.css` – shared styling
- `assets/Lanxuan_Gao_CV.pdf` – downloadable CV

## Quick preview
From this folder:

```bash
python3 -m http.server 8000
```

Then open: <http://localhost:8000>

## Maintenance
Keep the English and Japanese page pairs synchronized when updating education,
research, publications, or contact information. Recompile the CV source (kept outside
this folder) before replacing `assets/Lanxuan_Gao_CV.pdf`.
