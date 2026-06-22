# Review Checklists

Use these checklists according to PR scope. High-risk PRs may need every section.

## General Backend

- The change is scoped to the stated problem.
- DTO validation covers new or changed request fields.
- Swagger/Scalar docs remain accurate for public endpoints.
- Unit or E2E tests cover the changed behavior.
- Errors use NestJS exceptions and avoid leaking implementation details.
- No secrets or `.env` values are committed, logged, or pasted into docs.

## Auth, RBAC, and Ownership

- Protected endpoints require JWT auth.
- Role requirements are explicit and tested.
- Resource ownership checks happen before reads, writes, deletes, and aggregate responses.
- Cross-user, cross-vendor, or cross-manager data access is impossible or intentionally documented.
- Login, refresh, and password flows use generic error messages.

## Database and Migrations

- Drizzle schema changes include generated migration files.
- Migrations are safe for existing data and reviewed for destructive operations.
- Multi-table writes use transactions when partial success would violate invariants.
- Queries filter and aggregate in PostgreSQL instead of in memory when result sets can grow.
- New indexes are considered for new high-cardinality filters or joins.

## API and Tests

- Existing API clients are not broken without an intentional versioning or migration note.
- E2E tests cover auth and validation for changed routes.
- Unit tests cover pure calculations and service decisions.
- Test data is deterministic and does not require production data.

## Operations

- Required environment variables are documented in README and `.env.example`.
- Docker and Railway behavior remains compatible with the deployment path.
- Health checks still pass without expensive work.
- Logs help diagnose failures without exposing sensitive data.
- CORS changes are explicit and production-safe.

## PR Hygiene

- The PR template risk section is filled out.
- CI passes.
- The reviewer can identify the blast radius from the description.
- Known follow-up work is documented when it is not included in the PR.
