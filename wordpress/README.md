Sunrise Studio — Static site

This repository contains a small static site (HTML/CSS/JS) suitable for hosting on GitHub Pages, Netlify, Vercel, or any static host.

Quick local test

1. Start a simple HTTP server (Python required):

```powershell
cd 'c:\Users\evang\wordpress'
python -m http.server 8000
Start-Process http://localhost:8000
```

2. Open the site and check pages: `index.html`, `about.html`, `services.html`, `gallery.html`, `contact.html`.

Deploy options

A) GitHub Pages (recommended for single-branch static site)

1. Create a new GitHub repository (on github.com).
2. In your project folder run (PowerShell):

```powershell
cd 'c:\Users\evang\wordpress'
git init
git add .
git commit -m "Initial site"
# replace <your-remote-url> with the repo URL from GitHub
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```

3. This repo includes a GitHub Actions workflow that will publish the repository root to GitHub Pages on pushes to `main` (see `.github/workflows/gh-pages.yml`).

B) Netlify (drag & drop or connect repo)

- Quick: open app.netlify.com → Sites → "New site from Git" → connect your GitHub repo and publish. Set the build command to blank and publish directory to `/` (root) because this is a plain static site.

- Or use drag-and-drop: zip the site files and drop them into Netlify's drag-and-drop UI.

C) Vercel

- Import the repo in vercel.com, select "Deploy". It's a static site; no build step is required.

Notes

- The GitHub Actions workflow in `.github/workflows/gh-pages.yml` uses the repository's `GITHUB_TOKEN` to publish to GitHub Pages automatically after pushes to `main`.
- If you prefer a different branch or workflow, edit the workflow file accordingly.

If you'd like, I can:
- Create a remote repo and configure the push (I can't push for you, but I can prepare commands). 
- Remove the duplicate `styles.css/styles.css` file.
- Add a simple CI check to run a headless browser smoke test.

Tell me which hosting option you prefer and I will provide step-by-step commands (or make further project changes).
