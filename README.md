# satria-portfolio

Personal portfolio site with a GitHub-inspired interface, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Velite.

## Requirements

- Node.js >= 20.9 (22 LTS recommended)
- pnpm

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command             | Description                     |
| ------------------- | ------------------------------- |
| `pnpm dev`          | Start the development server    |
| `pnpm build`        | Production build                |
| `pnpm start`        | Serve the production build      |
| `pnpm lint`         | Run ESLint                      |
| `pnpm typecheck`    | Run TypeScript checks           |
| `pnpm test`         | Run Vitest unit tests           |
| `pnpm test:e2e`     | Run Playwright end-to-end tests |
| `pnpm format`       | Format files with Prettier      |
| `pnpm format:check` | Check formatting with Prettier  |

## Project mockups

Project images are optional. Put the image in `public/projects/`, then add a `cover` path to the project frontmatter:

```yaml
cover: /projects/tanera.webp
```

When `cover` is omitted, repository rows render exactly as before without an image.

## Documentation

- [`PRD.md`](./PRD.md) — product requirements and implementation phases
- [`AGENTS.md`](./AGENTS.md) — working conventions for coding agents
