# CutMyWeight

Brand: CutMyWeight. Live domain: https://cutmyweight.com (www is also connected).

A responsive information landing page about weight management and everyday wellbeing.

## Preview

Open index.html in a browser for the designed landing page. Open wireframe.html for the annotated desktop/mobile wireframe and proposed sitemap. Viewing these files needs no installation.

## Development tools

Install Node.js LTS (including npm) and Git. The project requires Node.js 22.12.0
or newer. Wrangler and esbuild are pinned as development dependencies. The build
bundles the phone validator and serves flag assets locally; no external phone
lookup service is used.

From this project folder:

```text
npm ci
npm run check
npm run build
npm run dev
```

On PowerShell installations where script execution is disabled, use `npm.cmd`
instead of `npm`. No PowerShell policy change is needed.

`npm run dev` starts a local preview using Cloudflare's development runtime.
`npm run deploy` builds and deploys the website; it requires an authenticated
Cloudflare CLI session. GitHub deployments use Cloudflare's existing Git
integration and do not require storing credentials in this repository.

## Features

- Purple and lavender visual identity, responsive hero, and original vector illustrations.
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

Full articles, dedicated topic pages, and live registration storage are future work.
Topic previews clearly describe forthcoming content.

## Signup window

The header Sign up button and closing Join CutMyWeight button open a responsive
signup dialog with first name, last name, country, mobile number, email, birthdate,
sex, and a required Terms & Conditions agreement. Country choices use ISO country
codes with browser-native English display names. Mobile numbers have a separate,
searchable calling-code dropdown with locally served SVG flags. Changing the
country selects its calling code; users can choose a different phone country.
National numbers are validated and normalized with libphonenumber-js, including
local trunk prefixes. Future birthdates and invalid emails are rejected.

The build bundles the signup module with esbuild and copies country-flag-icons SVGs for
supported calling countries into dist/assets/flags. `npm test` verifies number
normalization, shared calling codes, and invalid-number rejection.

The form is explicitly a preview: it does not create accounts, save information,
send requests, or use browser storage. The Terms & Conditions and Privacy Policy
buttons explain that final policies are pending. Before accepting registrations,
publish those policies and connect an appropriate backend. Email verification and
login credentials are not part of this form preview.

## Cloudflare deployment

The source repository is shamikaweerasinghe-gsm/weightloss-website.

- Project name: cutmyweight.
- Build command: node build.mjs.
- Deploy command: npx wrangler deploy.
- Published assets: dist/ (landing page, CSS, JavaScript, and hero illustration).

The wireframe and project documentation are kept in the repository, outside the
published assets. Both cutmyweight.com and www.cutmyweight.com are connected in
Cloudflare's Worker custom-domain settings.

## Search indexing

- Canonical homepage: https://cutmyweight.com/.
- Sitemap: https://cutmyweight.com/sitemap.xml (currently one public page).
- Crawler instructions: https://cutmyweight.com/robots.txt.
- The homepage includes search and social metadata, a favicon, and WebSite/WebPage
  JSON-LD. Content and assets are served without requiring JavaScript to read them.
- Add only real, published, canonical pages to sitemap.xml. Do not include section
  fragments, topic preview dialogs, the wireframe, or pages that do not exist.
- Update lastmod only after a meaningful change to the page.
- Google Search Console ownership verification and sitemap submission are account
  operations; these files alone do not prove submission or guarantee indexing.

Google Search Console domain ownership was verified on December 4, 2026. The
sitemap was submitted successfully with one discovered page, and homepage
indexing was requested. Keep the Google verification TXT record in Cloudflare
DNS. Google's crawl and indexing schedule is independent of website deployment.

## Hero stock photograph

Photo by Anastasia Shuraeva on Pexels, downloaded December 8, 2026.
Source: https://www.pexels.com/photo/man-and-woman-cooking-together-in-the-kitchen-5495059/
License: https://www.pexels.com/license/ (free website/commercial use; no implied endorsement).
Locally served asset: assets/couple-cooking.jpg. Subjects are stock models, not customer testimonials.

## AI hero poster and planned welcome video

The current hero uses assets/ai-couple.jpg, generated with the built-in image generation tool. It depicts fictional hosts, not customer testimonials. It replaces the stock photo in the deployed build. The original stock source remains documented above for history. creative/welcome-video-script.txt records the welcome narration and production brief. The completed 15-second HeyGen welcome clip is served locally with native playback controls, English WebVTT captions, and an accessible transcript. Free-plan HeyGen watermark is retained. Caption phrase timing is approximate, not word-aligned. Autoplay is muted, runs once when visible, and is disabled for reduced-motion preference.
