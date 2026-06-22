# Summary

## What changed?

- 

## Why?

- 

# PQM Risk

Risk level:

- [ ] Low
- [ ] Medium
- [ ] High

Risk areas:

- [ ] Auth, RBAC, ownership, JWT, passwords, or refresh tokens
- [ ] Database schema, migrations, transactions, or data access
- [ ] API contract, DTOs, Swagger/Scalar docs, or client-visible behavior
- [ ] Deployment, Docker, Railway, environment variables, or startup
- [ ] CORS, secrets, logging, monitoring, or security posture
- [ ] Tests/docs only

# Verification

- [ ] `pnpm test`
- [ ] `pnpm lint:ci`
- [ ] `pnpm build`
- [ ] `pnpm test:e2e`

Notes:

- 

# Review Checklist

- [ ] DTO validation and API docs are updated when public contracts changed.
- [ ] Auth, role, and ownership rules are explicit and tested when data access changed.
- [ ] Drizzle migrations are included for schema changes.
- [ ] Multi-write workflows use transactions when partial success would violate invariants.
- [ ] No `.env` values, secrets, tokens, or credentials are exposed.
- [ ] Operational or deployment changes are documented.
- [ ] Known follow-up work is listed below.

# Follow-Up

- 
