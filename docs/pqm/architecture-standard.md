# Architecture Standard

## Service Shape

Performaz Backend is a modular NestJS REST API. Modules own their controllers, services, DTOs, and related domain behavior. Shared infrastructure belongs in explicit common or infrastructure modules, such as database, auth, guards, filters, and decorators.

## API Contracts

- Public API routes live under the global `/api` prefix.
- Swagger/Scalar docs at `/docs` must reflect exposed endpoints.
- DTOs should validate request bodies with `class-validator` and should avoid accepting undeclared fields.
- Controller methods should return stable response shapes. Breaking response changes require review as high-risk PRs.
- E2E tests should cover auth boundaries and important API contracts, especially for endpoints used by production clients.

## Authentication, RBAC, and Ownership

- JWT authentication is required for protected business endpoints.
- Role checks must be explicit through guards or service-level authorization.
- Ownership checks must happen before returning or mutating customer, vendor, order, route, goal, quest, notification, or dashboard data.
- New endpoints must document which role can call them and which resource ownership rule applies.
- Missing ownership enforcement is a production blocker for sensitive or customer-specific data.

## Database and Drizzle

- PostgreSQL schema changes must be represented by Drizzle schema updates and generated migrations.
- Migrations are committed to `drizzle/` and must be reviewed with the application code that depends on them.
- Avoid manual SQL in application services unless it is justified by query shape or performance and covered by tests.
- Prefer filtering, ordering, pagination, and aggregation in SQL instead of loading broad datasets and filtering in memory.
- New queries should consider indexes, result size, and access patterns.

## Transactions

- Multi-write workflows that must succeed or fail together should use a database transaction.
- Transaction boundaries should stay close to the service method that owns the business invariant.
- External side effects should not be performed inside a transaction unless retry and consistency behavior is explicit.
- Reviews should flag partial-write risk when a service updates multiple tables without a transaction.

## Environment and Secrets

- Required runtime variables are documented in `.env.example` and README.
- Secrets must be injected by the runtime environment, such as Railway variables, not committed.
- `.env` must never be read for documentation or copied into examples.
- Logs, errors, tests, and docs must not expose JWT secrets, database URLs, passwords, refresh tokens, or access tokens.

## Errors and Logging

- API errors should use NestJS exceptions and the global exception filter.
- Client-facing messages should be stable and should not leak implementation details.
- Security-sensitive failures should be generic, especially login and token errors.
- Operational logs should help diagnose production issues without exposing secrets or personal data.
- Mojibake or corrupted text in logs, messages, and docs should be treated as quality debt.

## CORS

- Development can use permissive CORS.
- Production must use an explicit allowed-origin policy before real customer data is handled.
- Broad `enableCors()` is a known current gap and should remain visible in audits until hardened.

## Deployment

- Railway with Docker is the active deployment path.
- Docker builds must use pnpm and the committed lockfile.
- Runtime startup must run required migrations intentionally and expose the health endpoint.
- Health checks should remain cheap and safe to call frequently.

## Observability

- Railway logs are the current baseline.
- Production readiness requires structured logging, error reporting, and alerting for deploy failures, health failures, auth anomalies, and database failures.
