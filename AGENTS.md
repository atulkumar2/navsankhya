# Repository Guidelines

## Project Structure

Navsankhya is a static Astro 5 site deployed on Vercel. Routes live in `src/pages/`, with shared layouts in `src/layouts/`, reusable components in `src/components/`, and CSS in `src/styles/`. Content schemas live in `src/content.config.ts`. Put IT and Non-IT posts in `src/content/articles/it/` and `src/content/articles/non-it/`. Store article images in `public/images/articles/<slug>/`, tests in `tests/`, and project specifications in `docs/`.

## Build, Test, and Development

Use Node.js 20.19 or newer. Run these commands from the repository root.

- `npm ci` installs dependencies from the lockfile.
- `npm run dev` starts Astro at `http://127.0.0.1:4321/`.
- `npm run check` runs Astro and TypeScript diagnostics.
- `npm test` runs the publication tests.
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves the generated build locally.

## Coding and Content Conventions

Use two-space indentation for new code and follow nearby Astro, TypeScript, and CSS conventions. Use PascalCase for Astro components and lowercase kebab-case for article filenames, such as `ssl-tls-and-https.md`. Start from the draft template in the relevant section. Keep published paths stable because Giscus matches discussions by pathname.

## Testing

Use Node’s built-in `node:test` and `node:assert/strict` in `*.test.mjs` files. Add publication cases to `tests/publication.test.mjs` so `npm test` runs them. For publication changes, cover draft handling, the Asia/Kolkata date boundary, and route generation. Preview affected pages after building.

## Commits and Pull Requests

Use short, descriptive commit subjects such as “Add Giscus comments to blog posts.” Explain the change and list verification commands in the pull request. Link related issues when available and include screenshots for visible layout changes.

## Privacy and Configuration

Enable the versioned hook with `git config --local core.hooksPath .githooks`. Run `python scripts/check_privacy.py --all` before publishing. Keep local settings in `.env.local`, document public variables in `.env.example`, and review drafts and assets for private information before committing.
