# MAVULA Governance

Governance, security policy, contribution process and cross-repository
decision records for MAVULA.

MAVULA builds infrastructure for the next generation of finance. This
repository defines how the organization evaluates architectural decisions,
accepts contributions, handles security reports and protects the MAVULA brand.

## Documents

- [Governance](GOVERNANCE.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Support](SUPPORT.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Philosophy](PHILOSOPHY.md)
- [RFC process](docs/RFC_PROCESS.md)
- [RFC template](docs/RFC_TEMPLATE.md)
- [ADR template](docs/ADR_TEMPLATE.md)

## Repositories

MAVULA uses technical repository names for implementation modules:

| Repository | Purpose |
| --- | --- |
| [`finance-platform`](https://github.com/mavulahq/finance-platform) | Main engineering workspace and cross-module contracts. |
| [`ledger-core`](https://github.com/mavulahq/ledger-core) | Financial source of truth for products, accounts, ledger and lending. |
| [`workbench`](https://github.com/mavulahq/workbench) | Durable worker runtime, queues, schedules, status and metrics. |
| [`settlements`](https://github.com/mavulahq/settlements) | Payment process state, webhook dedupe and reconciliation foundation. |
| [`operations`](https://github.com/mavulahq/operations) | Docker, Kubernetes, Terraform, monitoring and deployment tooling. |
| [`governance`](https://github.com/mavulahq/governance) | Organization policy, RFCs, security and contribution process. |

## Licensing And Brand

MAVULA follows an open core model. Runtime financial modules use
`AGPL-3.0-only`; operational tooling may use `Apache-2.0`; enterprise modules,
managed services, proprietary integrations and compliance packs may be licensed
separately.

Open source licenses do not grant rights to the MAVULA name, logo, domains or
product marks.

## Community And Security

- Discussions: <https://github.com/orgs/mavulahq/discussions>
- Security: security@mavula.io
- Legal and trademark: legal@mavula.io

Copyright (c) 2025-2026 MAVULA.
