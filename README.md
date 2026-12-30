# Personal website

A mobile-first, static Astro site: black background, white Helvetica
(with system sans-serif fallbacks), with About, 2026, Projects and individual Markdown-generated project pages.
Small client-side scripts enable the carousel and optional project video; no UI library or external font requests.

## Run locally (macOS)

Open Terminal in this folder. Check your Node version:

    node -v
    npm -v

This starter targets Astro 6 and Node 22.12 or later within the 22.x line
(Node 24 is also supported by the project, but is not recommended on
macOS Monterey). If you already have nvm, run `nvm install 22` and
`nvm use 22`. On macOS 12, confirm that your chosen Node binary actually
runs; Monterey is no longer actively supported by current macOS releases.

    npm ci
    npm run dev

Open http://localhost:4321/ in your browser. To stop the dev server,
press Control-C. Test the production build with:

    npm run build
    npm test
    npm run preview

The lockfile is the reproducible source for dependency installation. Use
`npm ci` on a clean checkout. The reviewed build uses Astro 6.4.8; do not
change the major version in package.json without regenerating the lockfile
and testing the project.

## Edit the content

- `src/pages/index.astro`: About (the homepage)
- `src/pages/2026.astro`: 2026
- `src/pages/projects.astro`: Projects
- `src/layouts/BaseLayout.astro`: shared site name, navigation and document structure
- `src/styles/global.css`: shared typography, spacing and colors

Replace "Your Name" and the sample paragraphs before publishing.
To add a page, duplicate a page file, change its title/content and add
its link to the navigation in BaseLayout. Filename determines the URL.

## Publish on GitHub Pages

1. Create a new empty public GitHub repository named USERNAME.github.io
   (replace USERNAME with your GitHub account name). This avoids a
   repository-path prefix, both before and after the domain is connected.
   Do not use this name if you already have a site you want to keep.
2. Check the site URL in astro.config.mjs; the supplied project already has a GitHub Pages origin configured.
3. Set up Git and push, replacing USERNAME:

       git init
       git add .
       git commit -m "Initial personal website"
       git branch -M main
       git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
       git push -u origin main

   Commit package.json and package-lock.json together; use npm install when intentionally changing dependencies.
4. In the GitHub repository, open Settings → Pages and select GitHub
   Actions as the publishing source. The workflow is already included.
   If necessary, manually run it from Actions → Deploy to GitHub Pages.
5. Check the Actions tab. When the deployment succeeds, open the URL
   in Settings → Pages.

## Connect your domain

Use your actual domain and GitHub username in place of examples.

1. In GitHub account Settings → Pages, verify ownership of the custom
   domain by following GitHub's DNS TXT verification instructions.
2. In repository Settings → Pages, enter the domain under Custom
   domain and save it.
3. At your domain's DNS provider, set the relevant records. For an
   apex/root domain (example.com), configure four A records at @:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
   For www, use a CNAME at www pointing to USERNAME.github.io.
   Preserve unrelated MX, TXT and other records. Review any existing
   site-related conflicting records before replacing them.
4. Update the site value in astro.config.mjs to https://example.com
   (or https://www.example.com if using www as the primary domain).
   No base prefix is needed and the Actions workflow does not require
   a CNAME file in the Astro project.
5. Commit and push that config change. When DNS completes and GitHub
   provides a certificate, enable Enforce HTTPS in Settings → Pages.

Each future push to main rebuilds and publishes the site.

Official references:
- https://docs.astro.build/en/guides/deploy/github/
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Projects and featured carousel

The source of truth for projects is `src/content/projects/*.md`. Astro reads
these files at build time; adding or editing a Markdown file updates the
Projects page, that project's detail page, and the About carousel (if featured).

Suggested file format:

    ---
    title: "My project"
    description: "A short preview for the project card."
    year: 2026
    featured: true
    featuredOrder: 1
    cover: "/images/my-project.webp"
    coverAlt: "Describe the photograph."
    mediaPosition: "center"
    ---

    The longer project text goes here, in Markdown.

Only title and description are required. featured defaults to false. A lower
featuredOrder position comes first in the About carousel; unranked featured
projects follow. The order number is never shown. The filename determines the
project URL, so keep filenames stable after publishing.

**Media:** the shared landscape ratio is 3:2 (e.g. 1200×800 pixels for a
photograph or 1500×1000 for larger source material). Store media in
`public/images/` or `public/videos/`; reference files using root-relative
URLs. If cover is omitted, the temporary sample image is used. Set
mediaPosition to a CSS object-position value to adjust cropping when needed.

To use silent looping video, include a still cover and add for example
`video: "/videos/my-project.mp4"`. Video is lazy-started when visible,
respects reduced-motion preferences, and has a play/pause button. Still
images are used as fallback.

The main site width is 1280px, while reading text is constrained to 62ch.
Change `--content-width` and `--media-ratio` in global.css to adjust shared
layout decisions.

The five example Markdown files are placeholders. Replace them with actual projects
when ready. Your site name, introduction, contact details and final domain should
be reviewed before production launch.

The carousel loops in both directions. Its repeat slides are generated from the
same Markdown entries; the indicators and full archive represent unique projects.
Without JavaScript, the original finite scrollable list remains available.
