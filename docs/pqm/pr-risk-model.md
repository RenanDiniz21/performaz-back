# PR Risk Model

Classify every PR before review. The risk level determines review depth, test expectations, and merge confidence.

## Low Risk

Examples:

- Documentation-only changes.
- Tests for existing behavior.
- Small refactors with no behavior change.
- Non-production config cleanup.

Expected gates:

- `pnpm test`
- `pnpm lint:ci`
- `pnpm build`
- CI passing

## Medium Risk

Examples:

- New endpoint with limited data access.
- DTO or validation changes.
- Non-destructive database migration.
- Service behavior changes with contained blast radius.

Expected gates:

- Unit tests for changed service behavior.
- E2E test for changed API contract when externally visible.
- `pnpm test`
- `pnpm lint:ci`
- `pnpm build`
- `pnpm test:e2e`
- CI passing

## High Risk

Examples:

- Auth, JWT, password, refresh token, RBAC, or ownership changes.
- Database migrations that rewrite, delete, or backfill data.
- Deployment, Docker, Railway, or startup behavior changes.
- CORS, secrets, logging, or monitoring changes.
- Dashboard or reporting changes that may expose cross-tenant data.

Expected gates:

- Focused reviewer with domain context.
- Unit and E2E coverage for success, failure, and authorization cases.
- Migration review and rollback notes when relevant.
- Manual verification notes for deployment or operational behavior.
- CI passing before merge.

## Production Blockers

A PR must not merge when it:

- Exposes secrets or real `.env` values.
- Weakens auth without an explicit accepted decision.
- Allows cross-user or cross-tenant access to sensitive data.
- Has failing CI.
- Adds a destructive migration without review notes.
- Changes deployment behavior without verification.
