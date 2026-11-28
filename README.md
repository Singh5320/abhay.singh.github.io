# abhay.singh.github.io
I'm Abhay Singh, an engineer who loves figuring out why products work and why they don't. This is where I put my product case studies and data projects: churn models, marketing funnels, AI tools and more. Each one shows the problem, how I thought about it, and what actually changed.

## Portfolio foundation

A provisional React, Vite, TypeScript, and Tailwind CSS foundation for developing a personal portfolio one component at a time.

All six pages contain explicitly labeled placeholders. There are no invented projects, employers, metrics, biography, contact details, or articles. Visual tokens are starting values, not an approved visual design. No 3D/helmet implementation or 3D dependencies are included.

## Local development

Use Node.js 24 (see `.nvmrc`) and pnpm 11.25.0 (pinned in `package.json`). If pnpm is not installed, install that version using your preferred package manager, for example `npm install --global pnpm@11.25.0`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm test       # Navigation, direct hash links, skip link, and missing-route recovery
pnpm typecheck # Strict TypeScript checks
pnpm build     # Typecheck and production bundle in dist/
pnpm preview   # Serve the production bundle locally
```

Commit `pnpm-lock.yaml` when changing dependencies. `dist/` and `node_modules/` are generated and ignored.

## Architecture

```text
src/
  app/                 Route composition and integration tests
  components/
    layout/            Site shell, navigation, placeholder page composition
    ui/                Reusable presentational primitives
  config/              Navigation labels and paths
  pages/               One independently editable module per page
  styles/              Semantic design tokens and shared base styles
  test/                Test environment setup
.github/workflows/     Validation and GitHub Pages deployment
docs/                  Design-system decisions and review notes
```

Routes: `/#/`, `/#/case-studies`, `/#/products`, `/#/experience`, `/#/writing`, and `/#/about`. Unknown routes provide a return-home link. Under a GitHub project site, the same routes start with `/REPOSITORY/#/`.

`HashRouter` avoids server rewrite requirements on GitHub Pages, so shared links and page refreshes work. Vite's relative `base: './'` supports project sites, user/organization sites, and custom domains without hard-coding a repository name. The tradeoff is hash URLs; revisit routing/prerendering when search indexing and final public URLs become part of the scope. New assets should be imported from source or resolved using `import.meta.env.BASE_URL`, not hard-coded to `/assets/`.

## GitHub Pages

This repository is a project site: its expected default Pages URL is `https://singh5320.github.io/abhay.singh.github.io/`. The repository name alone does not make it a user-root site. Relative asset paths handle this automatically.

1. In the target repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
2. Open a pull request with the foundation changes. The workflow installs locked dependencies, runs tests, and builds on branch pushes and pull requests.
3. Merge into the repository's default branch. A successful build uploads `dist/` and deploys it with the official Pages actions. The default branch name is read from the event rather than assumed to be `main`.
4. The workflow may also be run manually on the default branch. Feature branches and pull requests only validate; they do not deploy.

The deploy job uses the `github-pages` environment and scoped `pages: write` / `id-token: write` permissions. Check that environment's branch rules allow the default branch. No personal access token or hosting secret is required. A repository owner must enable Pages; this source package alone cannot change account settings. If using a custom domain, configure it in Pages settings and follow GitHub's domain verification instructions.

## Component-by-component development

- Begin in the relevant `src/pages/` module. Keep new content based on supplied facts.
- Promote repeated UI into `components/ui/`, and layout behavior into `components/layout/`.
- Refine shared colors, spacing, widths, and radii in `src/styles/tokens.css`.
- Update `src/config/navigation.ts` and `src/app/App.tsx` together when adding a page.
- Keep keyboard navigation, visible focus, readable text, and reduced-motion support in each iteration.
- Scope future interactive introduction work separately. Introduce an isolated feature module and any 3D dependencies only when requested.

See [design-system notes](docs/design-system.md) and [review notes](docs/review.md).

## References

- [Sam Dickie newsletter](https://www.samdickie.me/newsletter/): primary UI/UX direction; compact navigation, contained surfaces, readable content hierarchy. This scaffold does not copy its personal content or finalize its visual treatment.
- [Lando Norris](https://landonorris.com/): future interactive introduction reference only.
- [Vite static deployment](https://vite.dev/guide/static-deploy.html), [Tailwind's Vite integration](https://tailwindcss.com/docs/installation/using-vite), and [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
