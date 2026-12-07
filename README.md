# Vishu Pal – Portfolio (no install, no build)

## Open it
- Double-click `index.html`, or use VS Code Live Server. No npm needed.

## Edit content
Open `js/data.js` – all text, links, skills, experience, education and projects are there. Save and refresh.
- Photo: replace `images/profile.jpg`
- Resume: replace `resume.pdf`
- Project screenshots: already added in `images/`; to change, put image in `images/`, change `image:` in that project
- Live demo links: fill `live:` (empty shows "Demo coming soon")
- Add a project: copy one `{ ... }` block inside `projects`
- Colors: top of `css/style.css` (`--primary`, `--secondary`)

## Deploy – Vercel
1. Push this folder to GitHub. 2. vercel.com → Add New → Project → import repo.
3. Framework: "Other", leave build command & output directory empty → Deploy.

## Deploy – GitHub Pages
Push to a repo → Settings → Pages → Branch: main, folder: / (root) → Save.
Your site: https://vishupal201.github.io/<repo-name>/
