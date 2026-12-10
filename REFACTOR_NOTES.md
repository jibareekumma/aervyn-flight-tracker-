# Aervyn frontend refactor notes

## Scope
This pass is frontend-only. No backend, API server, database schema, payment flow, or booking service was created.

## Changes
- Recovered the original `src/App.jsx` and `src/main.jsx` from the archive's own Git history because they were deleted from the uploaded working tree while still referenced by `index.html`.
- Established the Midnight Aviation palette as shared CSS custom properties and SCSS design tokens.
- Standardized the font stack on Fira Sans and removed references to font files that were not included in the archive.
- Updated document metadata, theme color, and font loading.
- Made the Supabase browser client conditional on frontend environment configuration and kept it as a single shared instance.
- Improved auth session restoration and missing-configuration handling.
- Added protected routing for account-only pages.
- Improved favourites/profile local-storage parsing and retained migration compatibility with the previous `jetpulse_*` keys.
- Added validation for profile image type and file size.
- Connected login social buttons to Supabase OAuth providers and implemented password-reset requests.
- Removed lint issues and a redundant state/effect in the car details view.
- Added `.env.example` and updated README instructions to reflect the actual frontend scope.

## Validation
- `node node_modules/eslint/bin/eslint.js .` — passed.
- `node node_modules/vite/bin/vite.js build` — passed.
- Final build output: ~353 KB JavaScript (~93 KB gzip), ~123 KB CSS (~17.5 KB gzip).

## Important limitations
- The archive contains sample/presentation booking content and local JSON data; this pass does not make those live services.
- Social OAuth still requires the relevant providers and redirect URLs to be enabled in the Supabase project.
- No real flight, hotel, car, payment, or booking integrations were added.
- This is a foundation and technical-stability pass, not a claim that every page has received its final page-specific visual redesign. Continue with a page-by-page UI/UX pass and manual browser testing at desktop, tablet, and mobile sizes.
