# Auditoria integral de prontidão e avaliação de ativos — Lima Virtual Tecnologia

**Data de referência:** 18/12/2026  
**Escopo:** portfólio ativo da Lima Virtual Tecnologia e ativos relacionados expressamente separados.  
**Repositório institucional:** https://github.com/onsitelimavirtual/Lima-virtual-tecnologia  
**Branch:** `portfoliolimavirtual`

## 1. Parecer executivo

A Lima Virtual possui um conjunto relevante de ativos de software, educação digital, automação e documentação. A estrutura já supera a condição de simples protótipos isolados: há aplicações independentes, LMS com backend privado e avaliação server-side em parte das formações, módulos com QA automatizado e integração interna de sessão no Alcance Studio.

Entretanto, **a estrutura ainda não está integralmente pronta para ser apresentada como uma plataforma empresarial única, com autenticação, dados, operação e faturamento unificados**. A integração hoje é heterogênea: algumas partes compartilham componentes e sessão; outras são produtos independentes, com backend e controles próprios; outras aparecem somente como links ou páginas no portal.

**Conclusão de prontidão:** portfólio tecnológico avançado, com prontidão comercial condicionada por produto. Não declarar homologação global nem operação SaaS integrada antes de resolver os bloqueios deste relatório.

## 2. Perímetro correto do portfólio

A avaliação considera o portfólio ativo pretendido, respeitando as decisões de escopo:
- Lima Virtual Tecnologia e seu portal institucional.
- Lima Virtual Cursos/LMS e as formações publicadas ou em implantação.
- Write and Back como recurso didático integrado às formações, não como produto independente.
- Alcance Studio Intelligence.
- SecPulse Studio.
- SWIRI Academy, exclusivamente como formação de 20 horas; a plataforma SWIRI não integra a oferta principal.
- NAVI é projeto independente e relacionado ao ecossistema, mas não é consolidado como ativo operacional da Lima Virtual Tecnologia nesta avaliação.

**Fora da oferta e fora da avaliação comercial consolidada desta etapa:** Dataservice, San Financer, TwoSix English, AVI + EDI e plataforma SWIRI. Seus repositórios/arquivos podem permanecer preservados, mas não são apresentados como produtos ativos nem somados ao valuation. Não se atribui valor independente ao Write and Back, para evitar dupla contagem.

## 3. Inventário técnico e evidências

### 3.1 Portal institucional e LMS

**Repositório:** https://github.com/onsitelimavirtual/Lima-virtual-tecnologia  
**Branch:** `portfoliolimavirtual`

Evidências:
- PR #3 integrou a apresentação institucional do SecPulse, mantendo o produto tecnicamente independente.
- PR #7 integrou conteúdos privados, RPCs autenticadas, avaliações, progresso e fluxo administrativo de certificados para as formações descritas no relatório de implantação.
- PR #9 incorporou baseline pedagógica 2.0, mapas mentais e flashcards; SWIRI Academy foi marcada como draft e seus módulos foram despublicados do LMS compartilhado.
- CI #59 foi registrado na matriz como aprovado em 13 rotas e três larguras; o presente trabalho não repetiu essa execução.

**Achado de integração:** o `index.html` institucional exibe o SecPulse e o catálogo educacional, mas não apresenta o Alcance Studio como item do portfólio. O Alcance permanece em repositório e URL próprios; portanto, sua ligação com o portal principal ainda não está concluída nem há SSO central demonstrado.\n\n**Situação:** estrutura institucional e educacional substancialmente implementada. A liberação comercial ainda depende de testes reais de autenticação, piloto, revisão pedagógica, certificação e integração comercial.

### 3.2 Duplicidade de portal de cursos — achado de prioridade alta

Foi localizado outro repositório:
https://github.com/onsitelimavirtual/lima-virtual-cursos

Esse repositório possui CNAME configurado para `portal.limavirtual.com.br`, enquanto o repositório institucional atual também contém páginas e runtimes de cursos dentro de `cursos/`.

O portal separado contém catálogo e código de cursos com histórico funcional anterior; seu catálogo ainda apresenta Write and Back Lab como card separado. Já o repositório institucional atual contém a edição educacional Write and Back 5.2.0 dentro da área de cursos.

**Risco:** divergência de versões, conteúdo, autenticação, termos, certificados e links entre dois portais que podem ser percebidos como o mesmo serviço.

**Ação de prontidão:** definir um único portal canônico, documentar a origem oficial de cada runtime e alinhar DNS/CNAME, links, autenticação e certificados. Não alterar DNS nem retirar o portal antigo antes de validar o destino e preservar os caminhos existentes.

### 3.3 Write and Back — integração didática

No repositório institucional, o arquivo `cursos/write-and-back-educacional.html` identifica a versão 5.2.0 e descreve a edição educacional vinculada ao curso Programação Assistida por IA.

O repositório separado `onsitelimavirtual/Write-and-Back` contém README da versão 5.0.3. A existência desse repositório não o transforma em produto comercial autônomo.

**Situação:** a edição 5.2.0 está incorporada ao ambiente de formação. É necessário manter uma única fonte de verdade e impedir que uma versão antiga seja oferecida como produto separado.

### 3.4 Alcance Studio Intelligence 5.4.3

**Repositório:** https://github.com/Lima-Virtual-Pro/Alcance-Studio-Inteligence

A documentação descreve:
- aplicação principal e módulo de inteligência/campanhas;
- API Python/FastAPI no Render para análise de URL/ZIP, tracking, métricas e webhooks;
- autenticação Supabase;
- integração de sessão entre aplicativo principal e módulo Intelligence.

**Evidência recente:** commit `f4b31972f38287aa36f84d77497b4cd022b4313a` adicionou testes de regressão para compartilhamento de sessão e preservação da conta autenticada quando workspace ou integrações falham. No GitHub Actions, o workflow **QA Alcance Studio 5.4.3 #103** concluiu com sucesso e o workflow de empacotamento **#63** também concluiu com sucesso. Os jobs executaram testes estáticos Node e geração/upload do ZIP.

**Limites documentados no README:**
- a API não usa modelo generativo externo; resultados precisam de revisão humana;
- o tracking usa SQLite no disco do serviço; em plano sem disco persistente, eventos podem se perder em reinicializações;
- configuração do Blueprint, variáveis de ambiente, segredo de webhook e persistência do Render precisam ser confirmados no painel;
- documentos legais são minutas sujeitas a revisão.

**Situação:** melhor evidência recente de QA entre os produtos examinados; ainda não é prova de teste comercial ponta a ponta, persistência durável, OAuth em contas reais ou operação de webhook em produção.

### 3.5 SecPulse Studio 4.5.2

**Repositório:** https://github.com/Lima-Virtual-Pro/sec-pulse

O portal institucional exibe a versão 4.5.2. O README do produto descreve uma aplicação local-first de apoio à análise estática HTML, inventário, priorização de riscos, correções e evidências.

**Limites explicitamente documentados:**
- scanner estático e parcial;
- score heurístico;
- workspaces e papéis locais não equivalem a autorização de servidor;
- sincronização Supabase é opcional/manual;
- Correction Lab automatiza somente a proteção de links `target="_blank"` reconhecidos pelo padrão documentado;
- hash SHA-256 não equivale a assinatura digital.

Há commits recentes de recuperação da sessão Google/Supabase e migração de configuração, mas não foi encontrada execução de workflow associada ao commit mais recente examinado.

**Situação:** produto com funcionalidades úteis e base de código própria, mas ainda local-first e com limites relevantes para uso empresarial multiusuário. Não apresentar como plataforma de segurança com controle centralizado de workspaces, resposta automática ou conformidade certificada.

### 3.6 SWIRI Academy — 20 horas

A decisão vigente é manter a formação SWIRI Academy de 20 horas e não recolocar a plataforma SWIRI na oferta principal.

O registro técnico do LMS indica curso draft, sem módulos publicados no LMS compartilhado, e prévia didática independente. Os registros de matrícula anteriormente ativos foram confirmados como testes suspensos e não constituem pendência de aluno real.

**Situação:** ativo curricular e didático em desenvolvimento; ainda precisa de ambiente próprio, backend, avaliações, progresso, certificado e homologação. Não somar a plataforma SWIRI como produto comercial ativo.

### 3.7 NAVI — ativo independente relacionado

**Repositório:** https://github.com/onsitelimavirtual/navi-educacional  
**Branch padrão:** `oportunidades`  
**Último marco examinado:** NAVI v4.0, commit `ffa2b8e4b79eb1068b0c0fdd7f782a629cc604f4`.

O commit descreve integração de módulos, persistência remota, políticas de segurança e automação de QA. A página principal, porém, ainda declara que o construtor Web gera briefings, não executa código, não se conecta diretamente a modelos de IA, não publica projetos e mantém rascunhos localmente. Apps e Studio possuem fluxos de autenticação/sincronização mais avançados.

Não foi localizada execução de workflow associada ao commit v4.0 consultado. A página indica “NAVI v4.0 · Homologação”, mas isso não comprova, isoladamente, homologação de todos os laboratórios.

**Situação:** ativo independente, não consolidado ao LMS nem à autenticação da Lima Virtual Tecnologia. Não somado ao valuation da empresa nesta etapa; pode ser apresentado separadamente como ativo relacionado, sujeito à comprovação de titularidade e escopo de transferência.

## 4. Integração real versus integração de portfólio

| Relação | Evidência | Classificação |
|---|---|---|
| Portal institucional → LMS | Catálogo e páginas de cursos no repositório institucional | Integração de navegação/portal |
| LMS → Write and Back | Edição 5.2.0 incorporada à área de cursos | Integração funcional didática |
| Alcance principal ↔ Intelligence | Compartilhamento de sessão Supabase e testes de regressão | Integração interna do produto |
| Portal institucional → SecPulse | Página e link para aplicação independente | Integração institucional, não SSO |
| NAVI ↔ Lima Virtual Tecnologia | Links de retorno e identidade relacionada | Integração de navegação; produto independente |
| SWIRI Academy → LMS | Curso draft e prévia; sem backend próprio homologado | Integração incompleta |
| Identidade única entre todos os produtos | Não demonstrada | Não implementada/comprovada |
| Faturamento e licenças centralizados | Não demonstrados para todo o portfólio | Não implementados/comprovados |
| Dados, telemetria e auditoria centralizados | Cada sistema possui escopo e armazenamento próprios | Não implementados/comprovados |

**Parecer:** a expressão correta hoje é “ecossistema de produtos com integração institucional e algumas integrações funcionais internas”. Ainda não é tecnicamente correto declarar “plataforma única totalmente integrada”.

## 5. Matriz de prontidão

| Ativo | Prontidão técnica observada | Prontidão comercial |
|---|---|---|
| Portal institucional | Parcialmente validado | Condicionada |
| LMS/cursos integrados | Backend e QA documentados; E2E real pendente | Condicionada |
| Write and Back educacional | Integrado ao curso; requer fonte única | Condicionada |
| Alcance Studio 5.4.3 | CI estático e empacotamento aprovados | Condicionada à persistência e E2E |
| SecPulse 4.5.2 | Local-first; autorização de servidor limitada | Não liberar como SaaS multiusuário pleno |
| SWIRI Academy 20h | Prévia/currículo; backend independente pendente | Não liberar matrícula/certificado ainda |
| NAVI v4.0 | Módulos evoluídos; diferenças entre escopo anunciado e implementado | Avaliar separadamente |

## 6. Bloqueios prioritários para prontidão global

### P0 — antes de declarar ecossistema integrado
1. **Portal canônico definido:** `tecnologia.limavirtual.com.br` consta no arquivo `CNAME` do repositório principal. O usuário confirmou que `portal.limavirtual.com.br` será desativado. Validar HTTPS/TLS, rotas internas e autenticação no domínio oficial; a retirada do domínio antigo é uma decisão de descontinuação, não uma exigência de redirecionamento.
2. Consolidar inventário de domínios, repositórios, projetos Supabase, serviços Render, chaves públicas, segredos, webhooks e responsáveis.
3. Formalizar titularidade/cessão dos códigos e conteúdos, especialmente nos repositórios hospedados em contas GitHub distintas.
4. Concluir E2E real do LMS, autenticação, Google OAuth, recuperação de senha, logout, progresso cross-device e certificado.
5. Tornar persistente o tracking do Alcance e validar webhook, idempotência, segredo, reembolso e falha de entrega.
6. Definir modelo de autorização server-side para SecPulse antes de ofertar uso empresarial multiusuário.

### P1 — antes de expansão comercial
1. Homologar SWIRI Academy em ambiente próprio e independente.
2. Validar os fluxos reais do NAVI Web, Apps, Cyber e Studio; alinhar a página principal à persistência e capacidades efetivamente disponíveis.
3. Revisar termos, privacidade, LGPD, retenção, backup/restauração, suporte e SLA por produto.
4. Executar acessibilidade assistiva, mobile real, testes de carga proporcionais e pentest nos serviços expostos.
5. Implantar indicadores comerciais reconciliados: receita líquida, vendas, reembolso, margem, renovação, churn, CAC e LTV.

## 7. Avaliação indicativa de mercado

### 7.1 Método e ressalvas

Não há nesta auditoria demonstrações financeiras reconciliadas, receita líquida auditada, ARR, EBITDA/SDE normalizado, carteira de clientes pagantes, churn, retenção ou CAC/LTV suficientes para calcular um valuation financeiro de empresa em operação.

Por isso, a estimativa abaixo é uma **faixa indicativa de valor dos ativos tecnológicos e didáticos**, com desconto por integração incompleta, ausência de métricas comerciais, dependência do fundador e titularidade ainda não formalizada. Não é laudo independente, preço garantido de venda nem valor contábil.

Não foram aplicados múltiplos altos de SaaS/ARR. Referências de mercado para PMEs com receita de milhões não são comparáveis diretamente ao estágio atual. Múltiplos só fazem sentido quando o denominador (receita recorrente, receita reconhecida ou EBITDA) e a qualidade dos resultados estão comprovados.

### 7.2 Faixa por núcleo de ativos

| Núcleo | Faixa indicativa atual |
|---|---:|
| Lima Virtual Cursos, LMS, conteúdos e Write and Back integrado | R$ 120 mil – R$ 220 mil |
| Alcance Studio Intelligence 5.4.3 | R$ 50 mil – R$ 110 mil |
| SecPulse Studio 4.5.2 | R$ 20 mil – R$ 55 mil |
| SWIRI Academy 20h — conteúdo e prévia, sem plataforma homologada | R$ 8 mil – R$ 20 mil |
| Portal institucional, documentação e ativos de governança não duplicados | R$ 10 mil – R$ 25 mil |
| Ajuste por sobreposição, integração e risco de titularidade | (R$ 10 mil – R$ 30 mil) |

**Faixa indicativa consolidada da Lima Virtual Tecnologia: R$ 180 mil – R$ 400 mil.**

A faixa considera o portfólio ativo definido neste documento e evita contar Write and Back duas vezes. A parcela do SecPulse e do Alcance depende de comprovação de cessão/licença dos direitos de propriedade intelectual para a entidade que venha a deter o negócio.

### 7.3 NAVI em avaliação separada

Como o NAVI foi definido como projeto independente, não foi somado à faixa principal. Como referência preliminar de ativo relacionado, seu estágio atual pode ser analisado separadamente em **R$ 25 mil – R$ 60 mil**, sujeito a auditoria funcional, comprovação de titularidade e validação das integrações anunciadas.

Se os direitos de todos os ativos forem comprovadamente detidos pela mesma estrutura e houver decisão formal de negociação conjunta, a faixa indicativa do ecossistema ampliado (Lima Virtual Tecnologia + NAVI) seria **R$ 205 mil – R$ 460 mil**. Essa soma não representa valor de uma única pessoa jurídica nem elimina os riscos de integração.

### 7.4 Cenário após prontidão

Com portal canônico, integração de identidade definida, QA E2E real, persistência, segurança, documentação legal, direitos de software organizados e validação comercial, a faixa de planejamento da Lima Virtual Tecnologia poderia evoluir para **R$ 280 mil – R$ 520 mil**, ainda sem prêmio por receita recorrente não comprovada.

Para sustentar valor superior, especialmente uma avaliação próxima ou acima de R$ 1 milhão, será necessário demonstrar vendas recorrentes, margem, retenção, contratos, baixa concentração de clientes, operação menos dependente do fundador e direitos transferíveis sobre todo o código e conteúdo.

## 8. Referências metodológicas

- Arizen, [“How to Value Your SMB: Business Valuation Guide for Brazil”](https://arizen.com.br/blog/business-valuation-smb-guide-brazil/) (10/03/2026): explica DCF, EBITDA e transações comparáveis; suas faixas de múltiplos referem-se a empresas com receita significativamente superior à operação aqui documentada e não foram aplicadas diretamente.
- Valuation Advisor, [“SaaS Business Valuation”](https://www.valuationadvisor.com/pages/saas-business-valuation): diferencia ARR, receita reconhecida, EBITDA, valor da firma e valor do capital próprio, destacando que não há múltiplo universal.
- BizBuySell, [“How to Buy an Online or Technology Business”](https://www.bizbuysell.com/learning-center/guide/buy-online-technology-business/): destaca a necessidade de verificar a transferência de código, domínio, contas, banco, marca, contratos e licenças na diligência de aquisição.

## 9. Limitações desta auditoria

- A análise de GitHub confirma código, documentação, commits e execuções de CI consultadas, mas não substitui testes autenticados em produção.
- Não houve acesso administrativo direto a todos os projetos Supabase, Render, Cloudflare, DNS ou Kiwify nesta execução.
- Não foram executados testes reais de compra, webhook, login Google, recuperação de senha, backup, restauração, carga ou pentest.
- Acesso de escrita a um repositório GitHub não é, isoladamente, prova jurídica de propriedade intelectual.
- Os valores apresentados são faixas de planejamento, não avaliação independente.

## 10. Plano de entrega da prontidão

1. Resolver a duplicidade dos portais e declarar a fonte de verdade.
2. Consolidar o inventário técnico e jurídico de ativos, domínios, bancos e segredos.
3. Homologar o LMS e a integração educacional do Write and Back.
4. Homologar o Alcance com persistência durável e testes de integração reais.
5. Evoluir o SecPulse de local-first para autorização e persistência server-side antes da oferta multiusuário.
6. Implantar e validar o backend próprio da SWIRI Academy.
7. Manter NAVI separado, com release gate próprio.
8. Fechar documentação legal, contratos de IP, suporte e SLA.
9. Recalcular o valuation com receita, margem e retenção comprovadas.

## 11. Conclusão final

A Lima Virtual Tecnologia já possui ativos tecnológicos e educacionais relevantes, com destaque para o LMS, Alcance Studio e a integração didática do Write and Back. O CI recente do Alcance é uma evidência positiva; a estrutura educacional possui histórico de QA e testes transacionais; SecPulse e NAVI possuem bases próprias, mas com limites funcionais e de homologação que precisam ser comunicados com precisão.

**Prontidão global: CONDICIONADA.** A estrutura é valorizável como portfólio de ativos, mas ainda não deve ser apresentada como uma suíte SaaS unificada e plenamente homologada. A prioridade é eliminar duplicidades, formalizar direitos, consolidar identidade e dados e fechar a homologação por produto antes de ampliar a oferta.

Este documento é o registro de referência para a próxima etapa de implantação e avaliação empresarial.


## 12. Registro de fechamento — 18/12/2026

### Correção de comunicação comercial aplicada
No commit `5f080296106e4a6288487cabf6e80f080b8a7628`, o portal institucional foi ajustado para:
- retirar a afirmação genérica de que todas as formações listadas já possuem avaliação oficial e progresso server-side homologados;
- explicitar que Programação Assistida por IA segue em homologação;
- explicitar que SWIRI Academy permanece em implantação de ambiente independente e com inscrições suspensas;
- orientar a confirmação de disponibilidade e condições por formação antes da compra;
- trocar o CTA inicial que direcionava diretamente para a formação em homologação por navegação neutra para o catálogo.

Essa alteração é uma correção de integridade da oferta e não equivale à homologação técnica dos produtos.

### Execução automatizada após a alteração
- Workflow de smoke test do portal: execução `50391967622`, evento push, commit `5f080296106e4a6288487cabf6e80f080b8a7628`.
- Workflow de publicação GitHub Pages: execução `50391965604`, mesmo commit.
- No momento do registro, ambos estavam em fila; portanto, nenhum resultado de aprovação é atribuído nesta atualização.

### Decisão de release
**Release comercial global: NÃO APROVADO nesta etapa.** A correção do portal foi aplicada, mas não há evidência suficiente para liberar o portfólio como suíte comercial plenamente validada. Permanecem bloqueios P0/P1 descritos nas seções 6 e 10, especialmente portal canônico, direitos de IP, E2E do LMS, persistência do tracking do Alcance, autorização server-side do SecPulse e backend independente da SWIRI Academy.

A próxima aprovação deve ser emitida por produto, após anexação de evidências de testes reais e confirmação de configuração dos serviços externos. Não se deve converter workflow pendente, documentação ou navegação de portal em prova de funcionamento transacional.


### Atualização de domínio canônico — 18/12/2026
O usuário informou que o portal institucional está acessível em `https://tecnologia.limavirtual.com.br`. A configuração do repositório foi conferida: o arquivo `CNAME` contém `tecnologia.limavirtual.com.br`. O smoke test foi ajustado no commit `630c953cabadca5414ce9462b085211821405473` para usar esse domínio como URL padrão, em vez do endereço `github.io`.

**Status:** domínio canônico configurado no repositório; a validação de HTTPS/TLS, rotas, login e funcionamento ponta a ponta nesse host permanece sujeita à execução do smoke test e testes reais. A duplicidade histórica de `portal.limavirtual.com.br` só poderá ser considerada encerrada após verificar seu redirecionamento ou decisão formal de descontinuação.


### Atualização de QA e domínio — 18/12/2026 (continuação)
- O workflow GitHub Pages referente ao commit `db551e2585d7c605dffd1d69062e8a24526741b4` concluiu com sucesso (execução `50394936056`).
- O smoke test `50394920946`, associado ao commit `630c953cabadca5414ce9462b085211821405473`, falhou na etapa preliminar de disponibilidade: o runner não conseguiu estabelecer conexão com `https://tecnologia.limavirtual.com.br/` após 120 segundos (`fetch failed`). O teste não chegou às verificações de navegação, responsividade, autenticação ou conteúdo. Portanto, não classificar como falha funcional do portal nem como aprovação de QA.
- Para separar a validação funcional do problema de resolução/conectividade do domínio personalizado, o smoke test passa a usar como origem técnica de teste o endereço GitHub Pages do mesmo repositório. O domínio oficial continua sendo `tecnologia.limavirtual.com.br`; esta alteração não muda o CNAME nem o endereço público definido.
- Decisão do usuário: `portal.limavirtual.com.br` será desativado. Não exigir redirecionamento desse domínio; remover dependências e referências internas remanescentes e confirmar que OAuth/Supabase usam apenas o domínio oficial.
- **Status após esta atualização:** publicação do Pages aprovada; QA de navegador pendente de nova execução; HTTPS/TLS e resolução pública do domínio oficial ainda precisam de confirmação independente. Não há liberação comercial global neste registro.


## 13. Revisão pedagógica assistida por IA — 18/12/2026

### Método e limites
Foi realizada uma primeira revisão assistida por IA sobre a baseline pedagógica 2.0, critérios de avaliação formativa, matriz QA, relatório de implementação, metadados de cursos no Supabase e materiais HTML/prévias disponíveis no repositório. A revisão considerou alinhamento entre objetivos, conteúdo, exemplos, prática, evidências, feedback, avaliação, carga horária, acessibilidade pedagógica e integridade das alegações comerciais.

Esta é uma triagem técnico-pedagógica assistida por IA, não parecer de especialista humano, acreditação, validação de carga horária ou comprovação de aprendizagem em turma. O conteúdo integral de Desenvolvimento Web com IA e IA Aplicada aos Negócios é entregue pelo ambiente autenticado após matrícula; os arquivos públicos consultados exibem apenas a estrutura de módulos e mensagens de conteúdo protegido. Portanto, a IA não deve declarar esses dois cursos integralmente revisados em profundidade até que os corpos das aulas sejam disponibilizados em ambiente de revisão autorizado.

### Achados por formação

**Programação Assistida por IA — 100h**
- Ponto forte: a trilha apresenta progressão coerente de descoberta e requisitos para lógica, colaboração com IA, HTML, CSS/UX, JavaScript, dados/APIs, QA/segurança e entrega.
- O código-fonte contém 10 unidades que totalizam 100h: nove módulos curriculares somam 80h e a décima unidade corresponde ao laboratório autoral de 20h. A comunicação “9 módulos curriculares + laboratório de 20h” é compatível com essa organização; a interface também apresenta 10 unidades contando o laboratório. Recomenda-se manter essa distinção explícita para evitar confusão na contagem.
- Os módulos examinados incluem explicação, tópicos, exemplo, atividade, entrega, checklist e orientação metacognitiva. Há bom alinhamento entre objetivo e evidência.
- A avaliação formativa está corretamente separada da avaliação oficial; o material informa que a prévia de certificado não equivale à emissão institucional.
- Melhorias recomendadas: anexar referências técnicas versionadas por módulo; incluir exemplos de solução e critérios de aceite para as entregas; reforçar testes de acessibilidade e segurança como evidências observáveis; revisar consistência entre “conclusão local”, progresso sincronizado e estado real de matrícula antes de qualquer promessa de certificação.
- **Parecer IA:** estrutura didática consistente; conteúdo precisa de validação técnica humana e teste real com cursista. Não liberar certificação comercial irrestrita com base apenas nesta revisão.

**Inteligência Artificial Estendida — 80h**
- Ponto forte: ambiente com oito módulos, 24 aulas declaradas, percurso de aprendizagem e recursos complementares de mapas e flashcards protegidos por autenticação/licença.
- A comunicação institucional informa que as 80h são “curriculares propostas”, o que é mais prudente do que afirmar carga horária já validada.
- O próprio material informa que a tutoria local é baseada em regras, não em modelo generativo. Essa distinção deve ser preservada em catálogo, demonstrações e publicidade; não apresentar a tutoria atual como tutor generativo com IA.
- Os termos exibidos dentro do curso são identificados como modelo preliminar e mencionam a necessidade de publicar identificação do operador, canal de contato, bases legais, direitos dos titulares, retenção, incidentes e suboperadores. Isso é pendência de governança e também afeta a experiência de confiança do estudante.
- Melhorias recomendadas: revisão de consistência entre objetivos, 24 aulas, mapas e avaliação; referências e datas de revisão por aula; revisão final dos termos exibidos no ambiente; validar a experiência de flashcards com licença de estudante ativa.
- **Parecer IA:** trilha estruturada e recursos de aprendizagem ativa presentes; carga horária e experiência de tutoria precisam de validação operacional/piloto.

**Desenvolvimento Web com IA — 100h**
- A matriz pública apresenta sequência coerente: requisitos, UX/acessibilidade, HTML/CSS, JavaScript, componentes/estado, backend/APIs, identidade/privacidade, integrações/IA, QA/segurança/publicação e projeto integrador.
- O LMS declara 10 módulos e 100h; o registro de implementação informa mapas, flashcards e questões contextualizadas.
- O conteúdo integral está protegido e não foi exposto no arquivo público examinado. A revisão IA de profundidade das aulas, correção de exemplos, qualidade dos mapas, precisão dos flashcards e validade dos gabaritos permanece **não concluída**.
- Melhorias recomendadas: fornecer exportação administrativa sanitizada dos 10 módulos e banco de questões para revisão; confirmar referências atualizadas de HTML, CSS, JavaScript, APIs, WCAG, segurança e privacidade; verificar se a prática de publicação não exige contas pagas ou serviços externos não previstos na formação.
- **Parecer IA:** matriz e progressão promissoras; conteúdo integral pendente de inspeção autorizada e revisão especializada.

**IA Aplicada aos Negócios — 40h**
- A matriz apresenta oito módulos de cinco horas, cobrindo diagnóstico, fundamentos e uso responsável, produtividade, marketing, dados, automação, governança/LGPD e projeto com ROI.
- A progressão é coerente com uma formação aplicada, terminando em caso de negócio mensurável e plano de adoção.
- O conteúdo integral também é protegido e não foi disponibilizado para esta leitura. A alegação de 40h deve continuar sujeita à validação em piloto, conforme baseline.
- Melhorias recomendadas: revisar se os exercícios exigem dados empresariais reais (substituir por dados sintéticos quando possível); incluir cálculo de ROI com premissas explícitas, custo total, riscos, baseline e métricas; incluir critérios para distinguir ganho estimado de ganho comprovado; validar referências de LGPD, governança e fornecedores.
- **Parecer IA:** desenho curricular bem orientado a resultado; profundidade do conteúdo e carga horária ainda não confirmadas por inspeção integral e piloto.

**SWIRI Academy — 20h**
- A prévia didática disponível apresenta quatro módulos, mapas, flashcards, entregas demonstrativas e projeto final proporcional.
- Há cuidado explícito com cenários sintéticos, escopo autorizado, separação entre fatos e hipóteses, preservação de evidências e comunicação de limites.
- A prévia não registra matrícula, progresso, avaliação oficial ou certificado; o ambiente independente continua em implantação e o curso permanece em rascunho. Essa comunicação é correta e deve ser mantida.
- Melhorias recomendadas: inserir referências versionadas por módulo; acrescentar rubrica para tabletop com critérios de evidência, tomada de decisão, comunicação e retrospectiva; revisar a carga de 20h em piloto; validar que todo exercício seja defensivo e executável apenas em laboratório autorizado.
- **Parecer IA:** prévia didática coerente e responsável; não equivale ao curso operacional homologado.

### Prioridades pedagógicas para implementação
1. Criar um pacote de revisão autorizado e sanitizado com conteúdo integral, mapas, flashcards, questões, gabaritos e rubricas de cada curso; não incluir dados pessoais de estudantes.
2. Aplicar revisão IA aula a aula com saída rastreável: afirmação/conceito, fonte, risco de imprecisão, sugestão de melhoria e nível de confiança. Conteúdo factual ou de segurança deve receber validação humana.
3. Padronizar em cada aula: objetivo observável, pré-requisito, explicação em blocos, exemplo resolvido, prática guiada, prática independente, evidência, feedback, referências e data de revisão.
4. Auditar mapas pela correção das relações entre conceitos; auditar flashcards por clareza, resposta única, precisão e utilidade para recuperação ativa; eliminar cartões triviais ou ambíguos.
5. Revisar avaliações para cobrir aplicação e análise, evitar pistas no enunciado, verificar gabaritos e explicar por que as alternativas incorretas estão erradas.
6. Confirmar proporcionalidade da carga horária por plano de atividades, esforço estimado e piloto; não inferir horas efetivas apenas da quantidade de módulos.
7. Conduzir validação humana por área de domínio, teste de acessibilidade e piloto com estudantes antes da homologação final.

### Decisão desta revisão
**Resultado: APROVADO COM RESSALVAS para continuidade da melhoria pedagógica; NÃO APROVADO como homologação pedagógica integral de todo o portfólio.** A Programação Assistida e a prévia SWIRI apresentam estruturas didáticas visíveis que permitem avaliação inicial; IA Estendida tem trilha e recursos identificados, com pendências de tutoria, termos e piloto; Desenvolvimento Web e IA Aplicada exigem acesso autorizado ao conteúdo integral para uma revisão IA real, não apenas leitura da matriz.

Nenhuma nota numérica global foi atribuída: não há evidência suficiente para pontuar com justiça a totalidade das aulas protegidas, a aprendizagem de estudantes ou a validação especializada. A revisão assistida por IA deve produzir recomendações e evidências, nunca reprovação automática de cursistas nem aprovação automática de conteúdo.
