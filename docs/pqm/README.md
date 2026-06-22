# PQM Starter Kit v1

PQM is the quality operating system for the Performaz Backend. It records the standards, gates, review expectations, and baseline audit used to keep backend changes production-ready.

## Scope

This PQM pack applies to the NestJS API in this repository:

- NestJS 11 and TypeScript.
- Drizzle ORM and PostgreSQL.
- JWT authentication with Passport guards.
- Swagger/Scalar API docs.
- Docker and Railway deployment.

This is a backend service quality system. It does not define frontend, UI, or FRM-specific rules.

## Authoritative Gates

CI is authoritative. A pull request is not ready to merge until the PQM workflow passes:

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm lint:ci
pnpm build
pnpm test:e2e
```

Local hooks provide feedback before CI, but CI remains the source of truth.

## Documents

- [Architecture Standard](./architecture-standard.md)
- [Code Quality Standard](./code-quality-standard.md)
- [Review Checklists](./review-checklists.md)
- [PR Risk Model](./pr-risk-model.md)
- [Assessment Rubric](./assessment-rubric.md)
- [Adoption Checklist](./adoption-checklist.md)
- [Audit Template](./audits/template.md)
- [Baseline Audit: 2026-06-22](./audits/performaz-api-2026-06-22.md)
- [ADR 0001](../adr/0001-pqm-adoption-and-quality-gates.md)

## Change Expectations

Every meaningful backend change should:

1. Keep API behavior explicit through DTOs, validation, Swagger metadata, and tests.
2. Preserve tenant, role, and ownership boundaries.
3. Use Drizzle migrations for schema changes.
4. Avoid secret exposure in code, docs, logs, and tests.
5. Add or update unit and E2E coverage proportional to risk.
6. Document deployment or operational changes.
