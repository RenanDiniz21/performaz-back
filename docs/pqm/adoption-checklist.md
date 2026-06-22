# Adoption Checklist

## Starter Kit v1

- [x] Create PQM documentation under `docs/pqm/`.
- [x] Create ADR directory and adoption ADR.
- [x] Create GitHub PR template.
- [x] Create GitHub Actions PQM workflow.
- [x] Create Lefthook local hook configuration.
- [x] Create `.env.example` from README-required variables only.
- [x] Record baseline audit for 2026-06-22.

## Repository Alignment

- [ ] Confirm CI passes on the default branch.
- [x] Add a non-mutating `pnpm lint:ci` gate for CI.
- [x] Remediate baseline Biome `lint:ci` findings before making the PQM workflow required.
- [ ] Install or document Lefthook for contributors if it is not already part of the developer workflow.
- [ ] Review `.env.example` whenever README required variables change.

## Security and Operations Follow-Up

- [ ] Replace broad production CORS with explicit allowed origins.
- [ ] Harden RBAC and ownership checks before real customer data.
- [ ] Add structured logging and error monitoring beyond Railway logs.
- [ ] Define production incident and rollback expectations.

## Code Quality Follow-Up

- [ ] Clean visible mojibake in source, logs, Docker comments, and docs.
- [ ] Reduce explicit `any` in services.
- [ ] Move in-memory filtering into database queries where result sets can grow.
- [ ] Evaluate raising TypeScript strictness, including `noImplicitAny`.
