# Governança da getfluxo.io

## 1. Objetivo

Este documento define como decisões transversais são propostas, avaliadas, aprovadas, implementadas e revistas na getfluxo.io.

A governança deve preservar correção financeira, segurança, isolamento por tenant, sustentabilidade operacional, foco em Moçambique e evolução coerente da plataforma BaaS.

## 2. Âmbito

Exigem governança organizacional:

- alterações à filosofia, segurança, conduta ou contribuições;
- contratos públicos entre módulos;
- decisões arquiteturais difíceis de reverter;
- mudanças de compatibilidade ou migração;
- novos bounded contexts ou transferência de ownership de dados;
- políticas que afetam vários repositórios;
- compromissos públicos de produto ou operação.

Correções locais e reversíveis permanecem sob responsabilidade dos maintainers do módulo, desde que não alterem contratos ou políticas organizacionais.

## 3. Papéis

### Owner e decisor final

`EstandarMustaq`, fundador, principal autor e arquiteto:

- mantém a direção estratégica e a decisão final;
- nomeia ou remove maintainers;
- aceita, rejeita, adia ou substitui RFCs;
- decide em impasses e situações urgentes;
- protege a coerência entre produto, arquitetura e operação.

### Maintainers

Maintainers possuem responsabilidade explícita sobre um ou mais domínios. Devem:

- fazer triagem de propostas e discussões;
- avaliar impacto, risco, segurança e compatibilidade;
- solicitar evidências ou protótipos quando necessário;
- implementar ou acompanhar decisões aceites;
- moderar segundo o Código de Conduta;
- declarar conflitos de interesse.

### Participantes e contribuidores

Qualquer participante pode:

- abrir uma Discussion;
- comentar RFCs e apresentar alternativas;
- contribuir com documentação mediante revisão;
- reportar problemas pelos canais apropriados.

Contribuições de código exigem autorização prévia e acordo escrito. Participação pública não concede acesso ao código proprietário nem autoridade de decisão.

## 4. Princípios de decisão

Decisões devem priorizar, nesta ordem:

1. segurança e integridade financeira;
2. conformidade legal e proteção de dados;
3. isolamento institucional e auditabilidade;
4. necessidades reais de instituições em Moçambique;
5. simplicidade operacional e capacidade de recuperação;
6. compatibilidade e evolução sustentável;
7. velocidade de entrega.

Popularidade, votação ou preferência estética não substituem evidências e responsabilidade técnica.

## 5. Processo normal

1. A proposta é publicada em `Ideas` usando o template de RFC.
2. Um maintainer verifica escopo, duplicação, segurança e informação confidencial.
3. A RFC recebe estado `Draft` ou `Under Review`.
4. Participantes apresentam perguntas, alternativas e evidências.
5. O período mínimo de comentários é cumprido.
6. O owner publica a decisão e respetiva fundamentação.
7. A implementação referencia a RFC e produz ADRs quando necessário.
8. Resultados e desvios relevantes são registados na Discussion.

## 6. Estados de uma RFC

- **Draft:** proposta ainda em elaboração.
- **Under Review:** pronta para avaliação e prazo de comentários ativo.
- **Accepted:** aprovada para implementação.
- **Rejected:** não será adotada, com fundamentação.
- **Deferred:** válida, mas adiada por dependências ou prioridade.
- **Superseded:** substituída por decisão posterior.

## 7. Prazos

- RFC técnica ou de produto: mínimo de 7 dias corridos.
- Governança, segurança ou compatibilidade pública: mínimo de 14 dias corridos.
- Mudança editorial sem efeito normativo: revisão de um maintainer.

O prazo começa quando a proposta recebe estado `Under Review`. Alterações substanciais reiniciam o período quando reduzirem o tempo disponível para avaliar novos riscos.

## 8. Decisões urgentes

Incidentes, vulnerabilidades ativas, perda de dados ou risco financeiro podem exigir decisão privada e imediata. Nesses casos:

- partilha pública é limitada ao que for seguro;
- a decisão é registada retrospetivamente em até sete dias após contenção;
- informação sensível permanece em canais privados;
- medidas temporárias recebem owner e prazo de revisão.

## 9. Conflitos de interesse

Participantes devem declarar interesses pessoais, comerciais ou institucionais que possam influenciar uma decisão. O owner pode limitar participação decisória ou solicitar revisão independente.

## 10. Alteração desta governança

Mudanças a este documento exigem RFC pública, mínimo de 14 dias de comentários e aprovação explícita de `EstandarMustaq`.
