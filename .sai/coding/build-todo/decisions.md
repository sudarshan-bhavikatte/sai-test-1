# Decisions

- The user chose to retry verification after the earlier check issue; continue with the existing implementation and rerun the final verification rather than rebuilding it.

- The Vite service serves a single self-contained `index.html`; task UI, style tokens, and behavior are inline. Existing scaffold files remain for the locked stack and its checks but are not runtime assets for this page.
- Tasks are stored as an array of `{ id, text, done }` records in browser localStorage. Storage exceptions and invalid records are handled gracefully; task text is rendered as text, not HTML.
- There is no supported secure deployment-time mechanism configured to inject APP_TITLE into this static artifact. The public, non-secret fallback is `A little list`, used consistently for the document title and heading. APP_TITLE configuration remains required; do not expose it via VITE_ variables or commit it to the repository. Any future injection must be handled securely by the deployment and the resulting title is necessarily public.
