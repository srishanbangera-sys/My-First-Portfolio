# Srishan Bangera’s portfolio

A Next.js, React, and TypeScript portfolio with Tailwind CSS. The site uses self-hosted Barlow Condensed and DM Sans, optimized WebP images, and CSS animations that respect reduced-motion preferences.

## Run locally

Use Node.js 22 and npm.

```sh
git switch portfolio-redesign
npm ci --legacy-peer-deps
npm run dev
```

Open http://localhost:3000. To test the optimized Next.js application, run `npm run build` and then `npm start`.

## Deploy to GitHub Pages

The repository’s Pages address is https://srishanbangera-sys.github.io/My-First-Portfolio/. Its previous source setting served the root of `main`, which contains the application source. GitHub Pages needs the generated static site.

1. When ready to release, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
2. Merge the approved redesign into `main`. The included workflow builds and publishes the static export at the existing Pages URL.
3. Check **Actions → Build and deploy portfolio → deploy** for the deployment result. A pull request builds the export for review. Publication runs on `main`.

To reproduce the Pages build locally on macOS or Linux, run the following command. The exported HTML and assets are in `out/`; the deployed site expects them under `/My-First-Portfolio/`.

```sh
PAGES_BUILD=true NEXT_PUBLIC_BASE_PATH=/My-First-Portfolio npm run build
```

## Content and assets

The attached résumé supplies the site’s biography, skills, projects, training, education, achievements, and contact information. Project and skill data live in `lib/portfolio.ts`. The downloadable PDF retains its existing public filename. The portrait uses an editorial background adaptation of the supplied image. Project images are concept illustrations. The contact form keeps the original Formspree endpoint.

Font licenses are included in `app/fonts/`.
