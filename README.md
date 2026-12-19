# Navuluri Karthik Reddy — Interactive Portfolio

An anime-inspired interactive scroll portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Free Hosting with GitHub Pages

1. Create a new **public** repository on GitHub (for example, `portfolio` or `karthik-portfolio`).
2. Push this folder from `E:\Reference`:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio deploy"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
   git push -u origin main
   ```
3. On GitHub, open your repo → **Settings** → **Pages** → under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to turn green. Your live recruiter link will be:
   `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/`

*(Tip: If you name your repository `<YOUR-USERNAME>.github.io`, your link becomes the super clean `https://<YOUR-USERNAME>.github.io/`.)*

## How to Update Your Resume Anytime (No Coding Needed)

Your **Resume** button automatically checks for **`public/resume.pdf`**:
- **If `public/resume.pdf` exists** → clicking **Resume** shows your exact PDF inside the viewer with **Open PDF** and **Download PDF** buttons.
- **If `public/resume.pdf` is not uploaded yet** → clicking **Resume** shows your built-in formatted resume with a **Print / Save PDF** button.

### Updating Your PDF Directly on GitHub:
1. Open your GitHub repository in a browser.
2. Click into the **`public`** folder.
3. Click **Add file → Upload files**, drop your latest PDF renamed to **`resume.pdf`**, and click **Commit changes**.
4. GitHub Actions automatically rebuilds and publishes your updated resume live in ~45 seconds!

## Local Development

All caches, logs, and temp files are configured to stay inside `E:\Reference\.cache\`.

```powershell
npm run dev     # Start local preview on http://localhost:3000
npm run build   # Build production bundle to dist/
```
