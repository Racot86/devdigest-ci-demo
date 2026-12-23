# devdigest-ci-demo

Tiny Node.js (ESM, no dependencies) HTTP service.

## Layout
- `src/server.js`: routes. `src/config.js`: environment configuration.
- `test/`: `node:test` tests.
- `.devdigest/` and `.github/workflows/devdigest-review.yml`: generated CI reviewer, do not edit.

## Commands
- `npm start`: run the service (`PORT`, default 3000).
- `npm test`: run the tests.

## Rules
- Secrets come from environment variables only.
- No new runtime dependencies without asking.
- Every new route gets a test.

## Spec-driven work
- Specs go to `specs/`, plans to `docs/plans/`.
