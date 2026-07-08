# Governança da MAVULA

Este documento define como decisões transversais são propostas, avaliadas,
aprovadas, implementadas e revistas na MAVULA.

## Modelo

A MAVULA usa governança owner-led com participação pública proporcional ao
impacto da mudança.

EstandarMustaq, fundador, autor principal e arquiteto, mantém a decisão final
após consulta técnica e revisão de impacto.

## Decisões que exigem RFC

- Fronteiras entre módulos.
- Contratos públicos, eventos de domínio e schemas versionados.
- Mudanças de licenciamento, marca, governança ou contribuição.
- Mudanças que afetam ledger, pagamentos, liquidação, reconciliação ou
  invariantes financeiras.
- Mudanças de infraestrutura com impacto em segurança, disponibilidade ou dados.

## Repositórios

- `finance-platform`: workspace principal.
- `ledger-core`: fonte de verdade financeira.
- `workbench`: runtime de jobs e status operacional.
- `settlements`: processos de pagamento e reconciliação.
- `operations`: Docker, Kubernetes, Terraform e tooling operacional.
- `governance`: políticas, RFCs, segurança e contribuições.

## Revisão

Pull requests devem ser focados, testados e revisados por maintainer. Mudanças
transversais devem referenciar uma Discussion ou RFC.

Código, marca e licenças não são aprovados por consenso informal. A decisão
final permanece com o maintainer responsável.
