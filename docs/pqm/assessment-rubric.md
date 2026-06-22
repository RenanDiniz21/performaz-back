# Assessment Rubric

Score each area from 0 to 5.

| Score | Meaning |
| --- | --- |
| 0 | Missing or unmanaged |
| 1 | Ad hoc, risky, mostly manual |
| 2 | Basic practice exists but has important gaps |
| 3 | Usable baseline with known improvement areas |
| 4 | Strong, repeatable, reviewed |
| 5 | Excellent, automated, measured, and continuously improved |

## Categories

1. Architecture and module boundaries.
2. API contract clarity.
3. Auth, RBAC, and ownership enforcement.
4. Database migrations and data access maturity.
5. Transactions and consistency.
6. Test coverage and test reliability.
7. CI and local quality gates.
8. Secrets and environment management.
9. Deployment and operational readiness.
10. Observability and incident diagnosis.
11. Code quality and type safety.
12. Documentation and ADR hygiene.

## Interpretation

- 0-20: Fragile baseline. Do not scale production usage without remediation.
- 21-35: Starter maturity. Suitable for controlled iteration with active risk tracking.
- 36-50: Solid operational baseline. Remaining work should be prioritized by risk.
- 51-60: Mature quality system. Maintain with periodic audits.

## Audit Cadence

- Run a baseline audit when PQM is adopted.
- Re-audit after high-risk auth, database, or deployment changes.
- Re-audit before onboarding real customer data or expanding production usage.
- Re-audit at least quarterly while the product is actively changing.
