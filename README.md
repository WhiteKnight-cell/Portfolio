# My-Portfolio

## Personalize
- **Text:** in `index.html`, search for `[` and replace every placeholder (including the page title).
- **Pages:** edit `about.html`, `skills.html`, `projects.html`, `education.html`, `certificates.html`, and `contact.html`. Shared navigation and styling are in the existing files.
- **Skills:** add more `<li>` items inside each `<ul class="tags">`.
- **Photo:** save it as `assets/images/profile.jpg`, then follow the `PHOTO` comment in `index.html`.
- **Projects:** edit `PROJECTS` in `js/script.js`. Put screenshots in `assets/projects/` (16:10 works best). To write each one separately, use:
  `const PROJECTS = [ {title:"...", description:"...", tech:["..."], role:"...", image:"", github:"", demo:""}, ];`
- **Certificates:** put images in `assets/images/`, follow the `IMAGE` comment, and copy an `<article>` to add more.
- **Links:** fill in `LINKS` in `js/script.js`.
- **Contact form:** create a form at formspree.io and paste its URL into `FORM_ENDPOINT`. Until then, nothing is sent.

## Run locally
1. Unzip, then in VS Code choose File > Open Folder > `My-Portfolio`.
2. Install the "Live Server" extension, right-click `index.html`, and choose Open with Live Server. Double-clicking the file also works.

## Test checklist
- Every nav link and footer link opens the correct page; the highlight follows the current page.
- Menu opens and closes on a narrow window (browser DevTools, device toolbar, 360px).
- Theme button switches and is remembered after reload.
- "View details" opens and closes; Back to top appears after scrolling.
- Form rejects empty fields and reports whether it sent.
- No sideways scrolling; keyboard Tab reaches every control.

## Upload to GitHub
Create an empty repository on github.com, then in the VS Code terminal:

    git init
    git add .
    git commit -m "Add portfolio"
    git branch -M main
    git remote add origin https://github.com/USERNAME/My-Portfolio.git
    git push -u origin main

## Deploy
- **GitHub Pages:** repository Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
- **Netlify:** Add new project > Import from Git > pick the repository. No build command; publish directory is the root.

## Update after deploying
    git add .
    git commit -m "Update content"
    git push
Both hosts redeploy automatically when connected to the repository.
