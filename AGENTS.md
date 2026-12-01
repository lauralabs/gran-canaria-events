<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

## Project conventions

- Project name: Gran Canaria Events.
- Public application name: Gran Plan.
- Write code, identifiers and commit messages in English.
- Write user-facing content in Spanish.
- Use TypeScript with strict type checking.
- Use CSS Modules for styling. Do not introduce Tailwind CSS.
- Prefer Server Components unless client-side functionality is required.
- Follow the architecture and requirements defined in `docs/`.
- Keep business logic separate from presentation and data access.
- Reuse existing components and utilities when appropriate.
- Avoid unnecessary dependencies and premature abstractions.
- Never expose credentials or server-side secrets.
- Validate external data before persistence.

## Quality checks

Before completing a change, run:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm format:check`

Run `pnpm build` when changes may affect the production build.

<!-- END:nextjs-agent-rules -->
