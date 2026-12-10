# A little list

## Stack

- Locked stack: React (Vite) · Web (stack_id `react-vite`).
- target: web; frontend: react_vite; backend: none; database: none; auth: none.
- Decide only inside this stack. Changing it needs a stack change the user approved.

## Commands

The check commands come from the stack catalog; `.sai/app.json` lists the services.

## Conventions

- The delivered page is `index.html`; keep its styles, design tokens, and behavior inline so it has no runtime asset dependencies.
- Run locally with `pnpm exec vite --host 0.0.0.0`.

## Decisions

- Task records are browser-local; see `.sai/coding/build-todo/decisions.md` for storage and title configuration.

