// @ts-check
import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages as a user site, so it serves from the root path and
// there is no base path to account for.
//
// `site` feeds `canonical` and the absolute og:image URL, so it must match the
// custom domain set in the repo's Pages settings. There is no public/CNAME:
// GitHub ignores that file when deploying from an Actions workflow.
export default defineConfig({
  site: 'https://untaughrod.com',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  // three.js is the bulk of the JS payload, but Hero.astro imports it
  // dynamically, so it already lands in its own lazily-fetched chunk without
  // any manual chunking config.
});
