# LinkedIn inbox feed

The homepage requests the feed once per load. When the endpoint is missing or unavailable, the inbox shows the snapshot in src/config/linkedInPosts.ts.

Deploy worker.mjs as a Cloudflare Worker using the included wrangler.toml. Set these Worker variables:

- PORTFOLIO_ORIGIN: the exact portfolio origin, without a trailing slash or path.
- LINKEDIN_AUTHOR_URN: the authenticated member's urn:li:person: identifier.
- LINKEDIN_VERSION: a supported LinkedIn Marketing API version in YYYYMM format.
- LINKEDIN_ACCESS_TOKEN: a Worker secret containing a user token approved for r_member_social. Renew or replace it before it expires.

Set VITE_LINKEDIN_FEED_URL to the full Worker URL ending in /posts when building the portfolio. For local testing, use .env.local and configure the Worker for your local origin. For GitHub Pages, supply the URL as a build environment variable. Never put the token in Vite configuration or source control.

The Worker requests newly created posts first and only returns public, published posts from the configured author. Configure rate limiting on the public Worker route as needed.
