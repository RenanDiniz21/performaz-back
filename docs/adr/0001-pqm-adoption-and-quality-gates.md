# ADR 0001: PQM Adoption and Quality Gates

Date: 2026-06-22

## Status

Accepted

## Context

Performaz Backend is a NestJS API deployed through Docker/Railway and backed by PostgreSQL through Drizzle ORM. The repository already has pnpm, tests, migrations, README deployment guidance, and health/API docs endpoints.

Before this decision, the repository did not have a formal PQM documentation set, ADR directory, GitHub Actions PQM workflow, pull request template, Lefthook configuration, or `.env.example`.

## Decision

Adopt PQM Starter Kit v1 for this backend repository.

CI is the authoritative quality gate and runs:

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm lint:ci
pnpm build
pnpm test:e2e
```

Local Lefthook hooks provide early feedback:

- `pre-commit`: `pnpm lint`
- `pre-push`: `pnpm test` and `pnpm build`

Backend standards are documented under `docs/pqm/`, including architecture, code quality, review checklists, PR risk model, assessment rubric, adoption checklist, and audits.

## Consequences

Positive:

- Pull requests have consistent review expectations.
- CI becomes the shared definition of ready-to-merge.
- Security, database, deployment, and testing risks are visible in one place.
- New contributors can find environment and quality expectations without reading `.env`.

Tradeoffs:

- CI time increases because unit tests, lint, build, and E2E all run.
- CI uses `pnpm lint:ci` as the non-mutating Biome gate. Local `pnpm lint` remains the write/fix command.
- PQM adoption documents gaps but does not itself fix CORS, RBAC ownership, observability, type strictness, or query maturity.

## Follow-Up

- Validate the workflow on GitHub and make it required before merge.
- Keep CI and branch protection pointed at `pnpm lint:ci`.
- Harden production CORS and ownership checks.
- Add observability beyond Railway logs.
