# Auditoria de prontidão comercial e valuation — Lima Virtual Tecnologia

**Data de referência:** 19/12/2026  
**Repositório institucional:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch auditada:** `portfoliolimavirtual`  
**Branch deste relatório:** `audit/prontidao-comercial-2026-12-19`  
**Classificação:** auditoria documental, técnica e de evidências; não é certificação independente, parecer jurídico ou laudo contábil.

## 1. Parecer executivo

**Resultado global: PRONTIDÃO COMERCIAL CONDICIONADA — NÃO LIBERAR TODO O PORTFÓLIO COMO OPERAÇÃO COMERCIAL PLENAMENTE HOMOLOGADA.**

A Lima Virtual dispõe de ativos reais de software, formação, código, conteúdo, infraestrutura e documentação. Há evidências de publicação, QA automatizado e integrações funcionais em componentes centrais. Contudo, a prontidão é heterogênea: alguns produtos estão em operação assistida ou piloto; outros têm gates críticos pendentes; vários ativos relacionados ainda não foram reavaliados nesta rodada.

A decisão recomendada é liberar comercialmente somente produtos que tenham, individualmente, titularidade/direito de distribuição, oferta e preço definidos, documentos finais, pagamento e ativação testados, segurança proporcional ao uso, suporte e evidência de produção. Não usar a aprovação de um produto para declarar o ecossistema inteiro pronto.

## 2. Valuation — estimativa indicativa

### 2.1 Faixas de referência

| Cenário | Faixa indicativa | Referência central |
|---|---:|---:|
| Portfólio ativo no estado documental examinado | R$ 180 mil – R$ 400 mil | R$ 290 mil |
| Portfólio após fechamento dos gates e pronto para iniciar operação comercial | R$ 280 mil – R$ 520 mil | R$ 400 mil |

A segunda faixa é condicional. Pressupõe conclusão da prontidão, comprovação de direitos de exploração/transferência, documentação comercial final, operação estável e validação dos fluxos críticos. Não representa preço garantido, proposta de aquisição nem valor contábil.

### 2.2 Método e limitações

Não foram disponibilizadas nesta auditoria demonstrações financeiras reconciliadas, ARR, receita líquida recorrente, EBITDA/SDE normalizado, churn, retenção, CAC/LTV, carteira contratada e margem por produto suficientes para um valuation financeiro de empresa em operação. Portanto, a faixa é uma avaliação indicativa de ativos tecnológicos/didáticos e potencial de operação, com desconto por riscos de execução, dependência do fundador, integração heterogênea e titularidade mista ainda a formalizar.

O estudo FZF Capital (julho/2025) apresenta, como referência de empresas de mercado, múltiplo médio EV/Receita de 1,7x para Software B2B e 1,5x para Educação. Esses múltiplos não devem ser aplicados diretamente ao portfólio sem receita recorrente comprovada. A Baker Tilly (maio/2026) recomenda triangulação entre fluxo de caixa descontado, comparáveis e transações precedentes, ajustando tamanho, liquidez, crescimento e risco.

Referências:
- FZF Capital, *Panorama FZF: Múltiplos e Transações de Tecnologia no Brasil*, julho/2025: https://www.moneyreport.com.br/wp-content/uploads/2025/08/Panorama_FZF_Multiplos_e_Transacoes_de_Tecnologia_no_Brasil_Julho.01.pdf
- Baker Tilly, *Quanto vale minha empresa?*, 14/05/2026: https://corporatefinance.bakertilly.com.br/insights/quanto-vale-minha-empresa

### 2.3 Premissas de valor

Sustentam a faixa: diversidade de ativos, código e conteúdo existentes, infraestrutura já construída, possibilidade de licenciamento e distribuição, catálogo educacional, documentação, automações e potencial de venda cruzada.

Reduzem a faixa: direitos de propriedade intelectual e distribuição ainda não comprovados ativo por ativo; ausência de indicadores comerciais consolidados; produtos com homologação incompleta; ausência de prova de operação centralizada; dependência de serviços externos e de trabalho do fundador; documentos legais ainda em minuta.

**Não atribuir prêmio de SaaS/ARR sem contratos ativos e receita recorrente reconciliada.** Não somar duas vezes Write and Back, que está integrado ao ambiente educacional.

## 3. Perímetro e inventário integral solicitado

Todos os ativos abaixo permanecem no inventário desta avaliação. A inclusão no inventário não significa que todos estejam prontos para venda ou que os direitos estejam transferidos à mesma pessoa jurídica.

### Núcleo com evidência técnica/documental recente

| Ativo | Evidência consultada | Situação comercial |
|---|---|---|
| Portal Lima Virtual Tecnologia | Portal institucional; smoke test #69 SUCCESS no commit `b99bd9f701218079aa4ce2fc68b3dfc4d6223883` | Condicionado à validação externa do domínio, oferta e documentos |
| Lima Virtual Cursos / LMS | Supabase ACTIVE_HEALTHY; conteúdo privado, avaliações e progresso server-side; laudo de 19/12 | Operação assistida; E2E comercial pendente |
| Programação Assistida por IA 100h | Curso publicado no catálogo; portal informa inscrições em homologação | Não liberar matrícula automática até webhook e E2E |
| Inteligência Artificial Estendida 80h | Ambiente próprio; checkout Kiwify identificado; Edge Function `iae-kiwify-webhook` ativa v17 | Regressão real de compra, licença e certificado pendente |
| Desenvolvimento Web com IA 100h | Curso/currículo publicado; piloto e revisão independente pendentes | Preparação/piloto, não venda irrestrita |
| IA Aplicada aos Negócios 40h | Curso/currículo publicado; piloto pendente | Preparação/piloto |
| SWIRI Academy 20h | Curso `draft`; ambiente independente em implantação | Não liberar matrícula ou certificado |
| Write and Back | Integrado como recurso didático; versão 5.2.0 no LMS e repositório autônomo com README 5.0.3 | Tratar como ativo integrado; unificar fonte de versão; não contar duas vezes |
| Alcance Studio Intelligence | Frontend 5.4.3; QA #103 e empacotamento aprovados em relatório anterior; empacotamento #65 SUCCESS | Condicionado à persistência do Render e teste real de OAuth/webhook/conversão |
| SecPulse Studio | Release 4.5.5 integrada; QA #50460850309 SUCCESS; GitHub Pages deploy #50460843740 SUCCESS | Prontidão condicional; browser E2E, multi-conta e segurança dinâmica pendentes |
| SWIRI — plataforma | README identifica 3.10.1 candidata; documentação 3.11 também candidata | Piloto controlado; não declarar release comercial final |

### Ativos relacionados que permanecem no inventário, mas sem revalidação integral nesta rodada

- TwoSix English.
- San Financer.
- Dataservice.
- AVI + EDI.
- TI Suporte Avançado.
- Imob Velocity.

Para estes ativos, não atribuir status de comercialmente pronto sem conferir repositório canônico, versão, titularidade, domínio, backend, licenças, testes e documentação atualizados.

### Ativo independente

- NAVI — projeto separado, não consolidado ao portal, LMS ou valuation principal desta rodada. Deve ser avaliado separadamente, sem presumir integração ou transferência de direitos.

## 4. Resultados por gate comercial

### Gate A — Titularidade e direitos de exploração: PENDENTE

A titularidade foi descrita como mista e a distribuição como negociável. Isso exige uma matriz por produto com: autor/titular, repositório, colaboradores, contratos de cessão/licença, componentes de terceiros, licença de código aberto, marca, domínio, materiais didáticos e direitos de distribuição/transferência.

Não apresentar o portfólio inteiro como propriedade exclusiva de uma única entidade até que os direitos estejam formalmente demonstrados. A autorização de distribuição não equivale necessariamente à cessão de titularidade.

### Gate B — Oferta, preço e documentação legal: PENDENTE

Os documentos encontrados em `cursos/termos.html`, `cursos/privacidade.html` e `cursos/contrato.html` declaram expressamente que são pré-comerciais/minutas. Há campos não preenchidos para identificação do fornecedor, documento, endereço, condições comerciais, retenção e responsabilidades.

Antes de cobrar, cada oferta deve apresentar fornecedor identificado, preço, escopo, prazo/validade, requisitos, suporte, disponibilidade, cancelamento, reembolso, renovação, limites, política de privacidade e canal de atendimento. A documentação precisa refletir o produto real e o fluxo real de dados.

### Gate C — Pagamento, licenciamento e provisionamento: PENDENTE

O LMS possui checkout para cursos específicos, mas o laudo de 19/12 não encontrou webhook LVC genérico homologado para Programação Assistida por IA, Desenvolvimento Web com IA e IA Aplicada aos Negócios. A IA Estendida possui webhook próprio, mas ainda requer compra real de homologação.

Até comprovação de eventos aprovados, duplicados, cancelados, reembolsados e chargeback, manter conciliação/ativação manual, com informação clara ao comprador. Não prometer liberação automática.

### Gate D — Autenticação, autorização e dados: PARCIAL

Há PKCE, Supabase Auth, RLS e rotinas server-side documentadas no LMS. Ainda faltam testes reais de OAuth, confirmação e recuperação de conta, logout, autorização negativa e persistência cross-device.

SecPulse mantém limites documentados de workspaces/roles locais e sincronização manual; não anunciar RBAC empresarial server-side ou isolamento multiusuário pleno sem validação adicional.

SWIRI exige testes de isolamento entre workspaces com JWTs reais e telemetria real.

### Gate E — Qualidade, segurança e continuidade: PARCIAL

Evidências positivas:
- Portal institucional smoke test #50458954002 SUCCESS.
- SecPulse static QA #50460850309 SUCCESS.
- SecPulse GitHub Pages deploy #50460843740 SUCCESS.
- Alcance QA e empacotamento com execuções SUCCESS documentadas.
- SWIRI possui workflows de contrato, SBOM e scanner Trivy documentados.

Pendências:
- Testes de navegador em dispositivos reais e acessibilidade assistiva.
- Pentest independente nos serviços expostos.
- Backup/restauração demonstrados em ambiente isolado, com RPO/RTO.
- Testes de carga, limites, falhas e recuperação.
- Persistência do SQLite/Render do Alcance confirmada por disco persistente ou banco gerenciado.
- Testes de isolamento multi-conta/workspace.

### Gate F — Suporte e operação: PENDENTE

Definir canal monitorado, horário, prazo de resposta, severidades, processo de incidentes, manutenção, atualização, onboarding, política de backup, responsáveis e limites de suporte. Não anunciar SLA sem capacidade operacional demonstrada.

### Gate G — Governança e proteção de dados: PARCIAL/PENDENTE

Consolidar inventário de dados por produto, finalidade, base legal, retenção, exclusão, suboperadores, regiões, transferência internacional, gestão de incidentes e atendimento aos titulares.

O ambiente Kids Creator requer avaliação específica de proteção de crianças e adolescentes, melhor interesse, supervisão de responsáveis, minimização e requisitos legais aplicáveis. Não incluir sua oferta comercial sem revisão dedicada.

## 5. Divergências e riscos que precisam ser resolvidos

1. **Portal canônico:** o repositório institucional aponta `tecnologia.limavirtual.com.br`; o repositório antigo `lima-virtual-cursos` mantém CNAME para `portal.limavirtual.com.br`. O domínio antigo foi indicado para descontinuação. Confirmar o destino, HTTPS/TLS, rotas e autenticação antes de remover ou alterar DNS.
2. **Versões:** SWIRI 3.10.1 é candidata no README; documentos 3.11 também são candidatos. Não anunciar 3.11 como release final.
3. **Write and Back:** 5.2.0 integrado ao LMS versus README 5.0.3 no repositório autônomo. Definir fonte oficial e evitar oferta duplicada.
4. **Alcance:** aplicação 5.4.3; documentos antigos ainda citam 5.1.6/5.4.0. Unificar documentação e confirmar persistência de produção.
5. **SecPulse:** versão 4.5.5 e CI/deploy aprovados; ainda falta homologação de produção e teste funcional independente.
6. **LMS:** documentos jurídicos existentes são minutas; webhook LVC genérico e compra ponta a ponta não comprovados.
7. **Integração global:** o ecossistema possui integração institucional e algumas integrações funcionais internas, não SSO, billing ou dados centralizados em todos os produtos.

Os domínios personalizados consultados não puderam ser abertos pelo verificador web nesta execução. Isso não comprova indisponibilidade, mas impede atestar resposta externa, TLS e conteúdo efetivamente servido.

## 6. Plano de liberação comercial

### Fase 1 — bloqueadores para qualquer venda
- [ ] Matriz de titularidade, cessão e distribuição assinada por ativo.
- [ ] Fornecedor legal identificado e documentos finais publicados.
- [ ] Oferta e preço completos por produto.
- [ ] Política de suporte, cancelamento, reembolso e privacidade.
- [ ] Domínio canônico, HTTPS/TLS e links verificados externamente.

### Fase 2 — liberação produto a produto
- [ ] LMS: cadastro/OAuth, matrícula, pagamento, progresso, certificado e revogação testados.
- [ ] IA Estendida: compra real, webhook, licença, validade, logout e certificado.
- [ ] Alcance: deploy Render, disco persistente, OAuth, tracking e webhook de conversão.
- [ ] SecPulse: teste funcional em produção, multi-conta, backup/restore e limites de segurança.
- [ ] SWIRI: sessões reais, telemetria Windows/Linux, isolamento, pentest e recuperação.
- [ ] SWIRI Academy: backend independente, conteúdo, avaliação, progresso e certificado.
- [ ] Produtos relacionados: auditoria individual antes de incluí-los na oferta ativa.

### Fase 3 — início e acompanhamento
- [ ] Piloto controlado por produto, com critérios de sucesso e suporte.
- [ ] Conciliação diária de vendas, ativações, cancelamentos e reembolsos.
- [ ] Indicadores mensais: receita líquida, MRR/ARR, margem bruta, churn, retenção, CAC, LTV, conversão e incidentes.
- [ ] Revisão de prontidão após evidências do piloto.

## 7. Decisão comercial recomendada

**Não liberar um pacote único com promessa de que todos os produtos estão plenamente homologados.**

É possível preparar o início comercial de forma escalonada:
- Produtos com oferta, direitos, documentos e testes reais concluídos podem ser liberados individualmente.
- Produtos em piloto devem ser vendidos, se aplicável, com escopo e limitações explicitamente informados e sem prometer automação não testada.
- Produtos sem documentação, titularidade ou homologação permanecem fora da venda até fechamento dos respectivos gates.

## 8. Conclusão

A Lima Virtual possui um portfólio tecnológico e educacional substancial, com evolução real de código, backend, automação e documentação. O valor estratégico do conjunto é superior ao de protótipos isolados, mas o prêmio de prontidão comercial depende de resolver direitos, contratos, pagamento, persistência, suporte e evidências de produção.

**Parecer final:** prontidão comercial global ainda condicionada. A empresa pode avançar para lançamento escalonado, mas não deve se apresentar como operação integralmente homologada até que os gates acima sejam comprovados.

**Atualização deste documento:** qualquer item só deve ser marcado como concluído após evidência reproduzível, data, ambiente, versão e responsável.
