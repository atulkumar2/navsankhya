# Navsankhya

Personal knowledge, writing, and experimentation website for **navsankhya.com**.

Static Astro site hosted on Vercel, with a Markdown resume, IT and non-IT blogs, external profile links, and a contact form.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4321/`. Use `npm run check`, `npm test`, and `npm run build` for verification; `npm run preview` serves the production build.

The initial implementation uses Astro 5 for compatibility with the installed Node 20 runtime. `unifont` is pinned to 0.7.3 within Astro's supported range to avoid a newer transitive dependency requiring Node 22. Revisit this pin and upgrade the runtime/framework before public launch.

## Edit content

- Resume: `src/content/pages/resume.md`. Phone, email, client names, and business metrics from the source resume are omitted. The original PDF is not copied into this repository or served for download.
- Profiles: `src/content/links.json`.
- Articles: add Markdown to `src/content/articles/it/` or `src/content/articles/non-it/`. Use the draft templates and set `draft: false` when ready. Future dates stay unpublished until a subsequent build on or after that date in Asia/Kolkata.
- Articles generate section listings, detail pages, homepage entries, RSS, and sitemap through the same publication filter.
- The resume's Print resume button uses a print stylesheet; the browser can save a PDF.

The configured canonical origin is `https://www.navsankhya.com`. Every `npm run build` runs focused SEO checks against all generated HTML pages, the sitemap, and robots.txt. Preview builds with `VERCEL_ENV=preview` have noindex metadata and disallow crawling.

The repository does not configure domain redirects. In Vercel **Project Settings > Domains**, edit `navsankhya.com` and review **Redirect to Another Domain**: target `www.navsankhya.com` with **308 Permanent Redirect**. The `www.navsankhya.com` domain should serve the production deployment without redirecting back to the apex.

Posts include `BlogPosting` JSON-LD, author information, publication/update dates, and article sharing metadata. The homepage includes `WebSite` JSON-LD. Social previews use the article cover when supplied, otherwise `public/images/social-default.png`; the generic card is omitted from article structured data. Article sitemap `lastmod` dates use `updatedAt` or `publishedAt`, never the build date. Build checks also validate unique titles/descriptions, structured data consistency, sharing images, and local page/image links.

## Contact form setup

1. Create a form in the [Web3Forms dashboard](https://app.web3forms.com/) and verify the recipient email if prompted. Copy the form's access key. Web3Forms uses the key to route submissions to your inbox. The key is public in the static build. Keep the recipient address in the dashboard.
2. In the form's spam protection settings, select and enable **hCaptcha** so Web3Forms enforces verification at its endpoint. The page uses Web3Forms' shared free-plan hCaptcha site key, so no separate hCaptcha account or secret is required. Keep hCaptcha enabled because the form's browser validation can be bypassed. [Web3Forms hCaptcha setup](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha)
3. For local development, copy `.env.example` to `.env.local`, set `PUBLIC_WEB3FORMS_ACCESS_KEY`, and restart `npm run dev`. Open `http://127.0.0.1:4321/contact/`. A build with a blank key displays an unavailable message.
4. In Vercel, open **Project Settings → Environment Variables**. Add `PUBLIC_WEB3FORMS_ACCESS_KEY` for Production and for any Preview environments that should accept messages. Use a separate Web3Forms test form and inbox for Preview if you want to verify delivery there. Rebuild or redeploy the desired environment after setting or changing the variable because Astro reads it at build time.

Run `npm run check`, `npm test`, and `npm run build` before deployment. To test submission without email delivery, intercept the Web3Forms POST and return a mock response. Use `{"success":true}` with HTTP 200 for success, an error response for API failure, and a blocked request for network failure. Stub hCaptcha or intercept its SDK for automated tests. Verify that failures preserve the fields and successful responses clear them.

After deploying a configured Vercel Preview, manually send one clearly labeled test message to the test inbox. Confirm the page stays on `/contact/`, the inbox receives the message with the `[Navsankhya]` subject prefix, and Reply addresses the visitor. Confirm an invalid or missing CAPTCHA is rejected. Promote through the normal Vercel workflow after preview verification.

The browser loads the hCaptcha SDK and submits directly to Web3Forms. The free plan includes hCaptcha and currently allows 250 submissions per month. Domain restrictions, additional CAPTCHA options such as Turnstile, and higher quotas require a paid plan. Review the provider's retention settings for your form. [Web3Forms pricing](https://web3forms.com/pricing)

## Blog comments

Published posts use Giscus with the **Announcements** category in `atulkumar2/navsankhya`. The public repository and category IDs are built in, so Vercel needs no additional environment variables. Commenting and reacting use a GitHub account.

To use a different discussion repository or category, enable GitHub Discussions, install the [Giscus GitHub App](https://github.com/apps/giscus), and copy the repository and category names and IDs from the [Giscus configurator](https://giscus.app/) into the four `PUBLIC_GISCUS_*` variables shown in `.env.example`. Set them in `.env.local` or Vercel’s **Project Settings → Environment Variables**, then restart Astro or redeploy. For previews, use a separate discussion repository or set `PUBLIC_GISCUS_REPO=` to hide the widget.

Strict pathname matching gives each article its own thread. Changing the slug or moving a post to another section changes its discussion mapping.

## Specification index

- [Product specification](docs/product-spec.md): purpose, scope, routes, and acceptance criteria.
- [Content specification](docs/content-spec.md): Markdown structure, metadata, templates, and editorial rules.
- [Design specification](docs/design-spec.md): layout, navigation, reading experience, and accessibility.
- [Technical specification](docs/technical-spec.md): proposed architecture, localhost workflow, and future Vercel deployment.
- [Implementation roadmap](docs/roadmap.md): ordered tasks and decisions still needed.
- [Privacy safeguards](docs/privacy.md): commit checks, restricted files, and publication review.

## Starting assumptions

- One author maintains content in Git using Markdown.
- The first version is a public, primarily static site without accounts or a database.
- Work starts locally; deployment and domain configuration happen in a later phase.
- Astro with TypeScript is the implemented stack, with a committed npm lockfile.
- Resume details, biography, external profiles, and articles must come from the owner; do not invent them.

The specifications are the baseline for implementation. Update them when product or architecture decisions change.
