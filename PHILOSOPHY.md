# Filosofia da getfluxo.io

## Fluxo existe para infraestrutura financeira útil

Fluxo by getfluxo.io é uma plataforma Banking as a Service (BaaS) construída em Moçambique. A tecnologia deve permitir que instituições lancem e operem produtos financeiros sob a sua própria marca, mantendo responsabilidade institucional e relações com os seus clientes.

## Princípios

### Moçambique primeiro

Começamos por necessidades, moeda, conectividade, instituições e integrações do ecossistema moçambicano. Expansão não deve diluir a qualidade da solução local.

### Correção financeira antes de volume de funcionalidades

Ledger equilibrado, dinheiro decimal, idempotência, reconciliação e trilhos de auditoria são requisitos de base, não melhorias opcionais.

### Configuração antes de forks por instituição

Produtos, regras, taxas, workflows e canais devem evoluir por contratos configuráveis. Customização não deve fragmentar a fonte da verdade.

### Autonomia institucional

Fluxo fornece infraestrutura; cada instituição mantém a sua marca, operação, autorizações regulatórias e relação com clientes, conforme contratos aplicáveis.

### Limites explícitos

Módulos comunicam por APIs, comandos e eventos versionados. Um módulo não deve alterar diretamente dados pertencentes a outro domínio.

### Segurança e privacidade por desenho

Tenant isolation, menor privilégio, minimização de dados, secrets management e auditabilidade devem existir desde a definição de uma capacidade.

### Simplicidade operacional

Preferimos soluções compreensíveis, observáveis e recuperáveis. Padrões complexos só são adotados quando resolvem um risco ou necessidade demonstrável.

### Evolução baseada em evidências

RFCs devem expor problema, alternativas, trade-offs, migração e critérios de sucesso. Tendências não substituem contexto.

### Discussão aberta, informação protegida

Ideias e decisões podem ser públicas. Código proprietário, vulnerabilidades, dados pessoais, credenciais e informação institucional confidencial permanecem protegidos.

## O que evitamos

- promessas sem implementação ou evidência;
- complexidade arquitetural sem benefício verificável;
- consistência eventual em invariantes financeiras críticas;
- acoplamento por acesso direto a dados de outro contexto;
- segurança dependente apenas de processos manuais;
- crescimento que comprometa foco, correção ou sustentabilidade.
