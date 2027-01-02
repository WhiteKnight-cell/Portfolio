# My-Portfolio

A responsive, multi-page personal portfolio for Ryan Bill M. Donayre, built with HTML, CSS, and vanilla JavaScript.

## Pages and assets

- `home.html` — introduction and primary calls to action.
- `about.html`, `skills.html`, `projects.html`, `education.html`, `certificates.html`, `contact.html` — portfolio details.
- `css/style.css` — shared responsive layout, colors, typography, and motion.
- `js/script.js` — navigation, theme preference, project rendering, credential filters, and contact form behavior.
- `assets/images/profile.png` and `assets/projects/` — profile and project imagery.

Open `home.html` directly in a browser, or open `index.html` to continue to the home page. No build step or framework is required.

## Personalize

- Review the education dates and institution names in `education.html`.
- Verify the listed certifications and awards in `certificates.html`; add dates, issuers, and credential links if available.
- Update `LINKS` and the `PROJECTS` array at the top of `js/script.js`. A project can include a `demo` URL; leave it empty when no live demo is available.
- Add or replace screenshots in `assets/projects/`. Project images are displayed at a 16:10 aspect ratio.
- The contact form opens the visitor's email app using the existing email address. To submit through Formspree instead, set `FORM_ENDPOINT` in `js/script.js`.
- Replace `assets/images/profile.png` with an optimized portrait if a smaller image is available.

## Check locally

Use VS Code's Live Server extension, or run:

    python -m http.server 8000

Then open `http://localhost:8000/home.html`. Test the mobile menu, theme toggle, project links, credential filters, and contact form at desktop and mobile widths.

## Deploy

- **GitHub Pages:** Repository Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
- **Netlify:** Import the repository and use the root directory as the publish directory; no build command is needed.
