# Code Quality Standard

## TypeScript

- Keep TypeScript strictness moving upward. `noImplicitAny` is currently disabled and explicit `any` exists; new code should avoid adding more `any` without justification.
- Prefer narrow types, DTO classes, inferred Drizzle types, and named interfaces over loose objects.
- Do not suppress type errors unless the reason is documented near the suppression.

## NestJS Conventions

- Controllers handle HTTP concerns, validation, route metadata, guards, and status codes.
- Services own business logic, database access, and transaction boundaries.
- DTOs define inbound contract validation and Swagger examples where useful.
- Guards and decorators should be reused for auth and role concerns rather than duplicating checks in controllers.

## Drizzle and Data Access

- Keep schema definitions as the source of truth for table shape.
- Generate and commit migrations for schema changes.
- Push filters, joins, sorting, limits, and aggregates into database queries.
- Avoid in-memory filtering of large result sets.
- Add tests for non-trivial query behavior and business calculations.

## Tests

- Unit tests should cover pure calculations, service decisions, authorization edge cases, and error paths.
- E2E tests should cover API contracts, auth failures, validation failures, and critical happy paths.
- Database-dependent tests should use isolated test data and avoid relying on production-like state.
- If a PR changes auth, database writes, migrations, or deployment behavior, test coverage must increase accordingly.

## Linting and Formatting

- Biome is the formatter and linter.
- `pnpm lint` runs `biome check --write .` and may mutate files.
- `pnpm lint:ci` runs `biome check .` and is the non-mutating CI gate.
- Large formatting-only changes should be separate from business changes when possible.

## Text Encoding

- Source, docs, logs, and error messages should be valid UTF-8.
- Existing mojibake is known debt. New or touched text should not introduce more corrupted characters.
- If a touched file contains corrupted visible text, fix only the relevant lines unless the PR is dedicated to encoding cleanup.

## Security Hygiene

- Never commit `.env` or real secrets.
- Avoid logging credentials, JWTs, refresh tokens, database URLs, request authorization headers, or password reset material.
- Passwords and tokens must be hashed or signed with reviewed primitives.
- Auth changes require focused review and tests.

## Performance Hygiene

- Avoid unbounded selects on endpoints used by real users.
- Prefer pagination for list endpoints.
- Avoid repeated per-row database calls when a set-based query is possible.
- Review dashboard and analytics endpoints for aggregation cost.

## Documentation

- README explains setup, production deployment, required environment variables, database commands, and verification.
- PQM docs explain standards and gate expectations.
- ADRs record durable decisions that future maintainers should not have to rediscover.
