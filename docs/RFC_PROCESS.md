# Processo de RFC

RFCs registam propostas que alteram arquitetura, contratos, produto, segurança, compatibilidade ou governança da getfluxo.io.

## Quando usar

Use uma RFC quando a decisão:

- afetar mais de um repositório ou bounded context;
- introduzir um contrato público ou evento de domínio;
- exigir migração ou alterar compatibilidade;
- for difícil ou cara de reverter;
- alterar política, segurança ou responsabilidade;
- criar compromisso público relevante.

Não use RFC para correções locais, manutenção rotineira ou mudanças editoriais sem efeito normativo.

## Identificação

O título segue:

```text
[RFC-NNNN] Título objetivo da proposta
```

O número é atribuído sequencialmente por um maintainer. Discussões existentes podem receber número retrospetivamente quando se tornarem decisões formais.

## Conteúdo mínimo

- estado e owner;
- resumo;
- problema e contexto;
- objetivos e não objetivos;
- proposta;
- interfaces ou contratos afetados;
- segurança, privacidade e tenant isolation;
- impacto financeiro e operacional;
- alternativas e trade-offs;
- migração, rollback e compatibilidade;
- observabilidade;
- plano de testes;
- questões em aberto.

Use [RFC_TEMPLATE.md](RFC_TEMPLATE.md).

## Ciclo

1. **Draft:** autor recolhe contexto e valida escopo.
2. **Under Review:** maintainer confirma que está pronta e anuncia prazo.
3. **Review:** participantes comentam com argumentos e evidências.
4. **Decision:** `EstandarMustaq` publica resultado e fundamentação.
5. **Implementation:** alterações referenciam a RFC.
6. **Validation:** resultados, desvios e follow-ups são registados.

## Períodos mínimos

- Técnica ou produto: 7 dias corridos.
- Governança, segurança ou compatibilidade pública: 14 dias corridos.

Mudanças substanciais durante review podem reiniciar o prazo. Silêncio não equivale a consenso.

## Critérios de decisão

- correção e segurança;
- alinhamento com a filosofia;
- impacto em instituições e tenants;
- complexidade operacional;
- capacidade de teste, observação e rollback;
- compatibilidade e custo de migração;
- alternativas mais simples.

## Resultado

A decisão deve indicar um dos estados: `Accepted`, `Rejected`, `Deferred` ou `Superseded`. Votação e reações informam a decisão, mas não são vinculativas.

Quando uma RFC aceite produzir uma decisão técnica duradoura, crie um ADR usando [ADR_TEMPLATE.md](ADR_TEMPLATE.md) no repositório responsável.
