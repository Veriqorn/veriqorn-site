# Veriqorn Site

Standalone public marketing site and documentation portal for Veriqorn.

## Stack
- Bun
- React + Vite
- TanStack Router
- Tailwind CSS

## Run Locally
```bash
bun install
bun run dev
```

## Build
```bash
bun run build
bun run preview
```

## Repository Layout
- `src/` - application routes and UI
- `public/` - static assets such as `robots.txt` and `sitemap.xml`
- `docs/guides/` - public markdown guides bundled into the site build

## Environment Variable
Set the public site URL for canonical and Open Graph links:

```bash
VITE_SITE_URL=https://your-domain.example
```

If not set, the site falls back to `https://veriqorn.vercel.app`.

Set `VITE_PLATFORM_VERSION` during a site deployment to override the built-in
platform version. For automated public release metadata, see
[`docs/public-release-manifest.md`](docs/public-release-manifest.md).

Set `VITE_CONTACT_EMAIL` to change the address behind the contact buttons of the
pricing page.

## Deployment
Recommended targets: Vercel or Cloudflare Pages.

Suggested settings:
- Build command: `bun install && bun run build`
- Output directory: `dist`
- Root directory: repository root

After deployment, keep `public/sitemap.xml` and `public/robots.txt` aligned with the public domain.

## Related Repositories
- Product source code: `https://github.com/Veriqorn/veriqorn`
- Deployment and installation assets: `https://github.com/Veriqorn/veriqorn/tree/main/deploy`

## License
Apache-2.0

## Dependency verification

Use Bun 1.4.4 and Node.js 26 LTS (26.13.0 is pinned in .node-version).
Install with bun install --frozen-lockfile and run bun run audit.
See [the dependency audit](docs/dependency-audit-2026-11-08.md) for validation
results and compatibility notes.
