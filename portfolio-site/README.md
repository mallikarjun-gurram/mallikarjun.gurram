# Gurram Mallikarjun — Academic Portfolio

A clean, responsive academic portfolio website for **Gurram Mallikarjun**,
Ph.D. Research Scholar in Nematology at ICAR–IARI, New Delhi.

Built with **plain HTML, CSS, and JavaScript** — no frameworks, no build
step. Drops straight onto GitHub Pages.

---

## 🗂  File Structure

```
portfolio-site/
├── index.html         ← all content & sections
├── style.css          ← all styling
├── script.js          ← interactivity (nav, filter, lightbox, scroll-spy)
└── assets/
    ├── cv.pdf         ← your downloadable CV (replace this!)
    └── images/
        ├── profile.jpg     ← your portrait (hero section)
        ├── gallery1.jpg    ← research gallery #1
        ├── gallery2.jpg
        ├── gallery3.jpg
        ├── gallery4.jpg
        ├── gallery5.jpg
        └── gallery6.jpg
```

If any image is missing, the site automatically renders a labelled
placeholder so nothing ever looks broken.

---

## ✏️  What You Need to Replace

| File / Place                            | Purpose                                                    |
|-----------------------------------------|------------------------------------------------------------|
| `assets/cv.pdf`                         | Your downloadable CV (links from hero & CV section)        |
| `assets/images/profile.jpg`             | Hero portrait                                              |
| `assets/images/gallery1.jpg` … `6.jpg`  | Research gallery photos                                    |
| `index.html` — Contact section          | LinkedIn, Google Scholar & ResearchGate URLs (`href="#"`)  |

To add **more publications**, copy any `<li class="pub-item">…</li>`
block inside the `<ol class="pub-list">` and edit. Keep the
`data-type` attribute (`journal`, `chapter`, `preprint`, `popular`,
`abstract`) so the filter buttons keep working.

---

## 🚀  Deploy to GitHub Pages — 4 Steps

### 1. Create the repository
- Go to https://github.com/new
- Name it (e.g.) `mallikarjun-portfolio` or, for a personal site URL,
  `<your-username>.github.io`
- Make it **Public**, then **Create repository**

### 2. Upload the files
**Option A — via web UI (easiest):**
- Click **Add file → Upload files**
- Drag the entire contents of `portfolio-site/` (the `index.html`,
  `style.css`, `script.js`, and the `assets/` folder)
- Commit changes

**Option B — via Git:**
```bash
cd portfolio-site
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

### 3. Enable GitHub Pages
- In the repo, open **Settings → Pages**
- Under **Source**, choose **Deploy from a branch**
- **Branch**: `main`, **Folder**: `/ (root)`
- Click **Save**

### 4. Visit your live site
After ~30–60 seconds, the page is live at:

- `https://<your-username>.github.io/<repo>/`
- *(or just `https://<your-username>.github.io/` if you used the
  `<username>.github.io` repo name)*

---

## 🎨  Design Notes

- **Aesthetic**: refined botanical — deep moss green + warm cream paper
  + terracotta accents. Inspired by academic field journals and herbarium
  plates.
- **Typography**: Cormorant Garamond (display serif) paired with Inter
  (body) and JetBrains Mono (accents/labels).
- **Responsive**: works on mobile, tablet, and desktop — tested down to
  ~360px width.
- **Performance**: zero dependencies, no JS frameworks, no images larger
  than what you upload. Loads fast on GitHub Pages.

---

## 🛠  Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge — last 2 versions).
Uses `IntersectionObserver`, CSS Grid, `backdrop-filter`, and CSS
custom properties. No polyfills required for current evergreen
browsers.

---

© Gurram Mallikarjun. Built with care.
