# CutMyWeight

Brand: CutMyWeight. Domain: https://cutmyweight.com (domain connection is pending).

A responsive information landing page about weight management and everyday wellbeing.

## Preview

Open index.html in a browser for the designed landing page. Open wireframe.html for the annotated desktop/mobile wireframe and proposed sitemap. No install or build step is required.

## Features

- Green visual identity, responsive hero, and original vector illustrations.
- Three topic previews in accessible native modal dialogs.
- Collapsible mobile navigation and expandable FAQs.
- Separate grayscale wireframe with desktop/mobile controls and a future sitemap.

## Files

- index.html: landing page.
- styles.css: responsive landing-page styling.
- app.js: navigation and topic preview interactions.
- assets/wellbeing-bowl.svg: original hero illustration.
- wireframe.html: self-contained layout and sitemap review.

Google Fonts is optional; system fonts are used if unavailable. No analytics, signup requests, or personal-data storage are included.

## Next phase

Full articles, dedicated topic pages, and email signup are future work. Topic previews clearly describe forthcoming content. Signup has been deferred and the old form removed. Before adding signup, select an email service and implement consent, privacy information, and unsubscribe handling.

## Cloudflare deployment

The source repository is shamikaweerasinghe-gsm/weightloss-website.

- Project name: cutmyweight.
- Build command: node build.mjs.
- Deploy command: npx wrangler deploy.
- Published assets: dist/ (landing page, CSS, JavaScript, and hero illustration).

The wireframe and project documentation are kept in the repository, outside the
published assets. Connect cutmyweight.com in Cloudflare's Worker custom-domain
settings after the first successful deployment.
