# FAQ — Portal Lima Virtual Tecnologia e Sistemas Relacionados

**Versão:** 1.0  
**Data-base:** 19/12/2026  
**Contato institucional:** onsite.limavirtual@gmail.com

> Este FAQ consolida respostas operacionais e técnicas com base no Dossiê Técnico Mestre e no Manual Técnico de Operação. O estado de cada produto pode mudar. Quando uma resposta depende de teste ainda não concluído, isso é indicado expressamente.

## 1. Portal e arquitetura

### 1. O portal é o próprio sistema de cursos?
Não. O portal institucional apresenta o ecossistema e encaminha o usuário aos produtos. O LMS e os demais sistemas possuem componentes e ciclos próprios.

### 2. Todos os produtos usam o mesmo login?
Não há evidência suficiente de SSO ou sessão única entre todos os produtos. A autenticação deve ser considerada independente por aplicação até que uma integração seja implementada e homologada.

### 3. Uma falha no portal significa que todos os produtos estão fora do ar?
Não necessariamente. Como os produtos são federados, a falha pode estar limitada ao portal, a um link, a um provedor ou a um produto. Verifique cada serviço e suas dependências.

### 4. Qual é o domínio oficial?
O repositório registra `tecnologia.limavirtual.com.br`, mas há referência histórica a `portal.limavirtual.com.br` em outro repositório. O domínio canônico deve ser confirmado antes de alterações de DNS ou comunicação pública.

### 5. O NAVI faz parte da arquitetura integrada?
Não. O NAVI é um projeto independente e não integra a arquitetura ou o escopo operacional principal deste portal.

## 2. Acesso e autenticação

### 6. O que fazer quando o login não conclui?
Confirmar domínio e URL de retorno, disponibilidade do provedor, callback permitido e validade da sessão. Consultar logs server-side e status HTTP. Nunca compartilhar bearer token, cookie ou senha para diagnóstico.

### 7. O que significa erro 401?
Em geral, a requisição não apresentou autenticação válida ou a sessão expirou. Confirmar login, token e renovação da sessão no fluxo próprio do produto.

### 8. O que significa erro 403?
A identidade pode estar autenticada, mas não possui autorização para o recurso, papel ou workspace solicitado. Verificar regras de acesso server-side e RLS; não contornar removendo controles.

### 9. Posso usar a mesma conta em todos os sistemas?
Somente se o produto oferecer esse recurso e ele estiver configurado. Não presumir que a conta de um produto concede acesso aos demais.

### 10. Como testar se o usuário só acessa os próprios dados?
Executar testes com duas contas independentes e, quando aplicável, dois workspaces. Validar operações via interface e API. A conta A não pode ler ou alterar dados da conta B.

## 3. Cursos, compras e licenças

### 11. O pagamento aprovado libera o curso automaticamente?
O fluxo esperado é checkout, webhook validado no backend e provisionamento de matrícula/licença. A liberação deve ocorrer somente após validação do evento e da transação. O E2E precisa ser comprovado para cada curso.

### 12. Por que um pagamento pode aparecer no checkout e o acesso não estar liberado?
Pode haver atraso ou falha de webhook, divergência de produto/transação, processamento pendente ou erro de provisionamento. Conferir a transação e os logs do backend; não criar matrícula manual sem autorização e evidência.

### 13. O que fazer se o webhook chegar duas vezes?
O processamento deve ser idempotente. A mesma transação/evento não pode gerar matrículas, licenças ou cobranças duplicadas. Registrar o ID do evento e verificar o resultado persistido.

### 14. Reembolso ou chargeback mantém o acesso?
Depende das regras contratuais e da política de licenciamento do produto. O backend deve processar o evento correspondente, registrar a decisão e aplicar suspensão/revogação conforme regra aprovada.

### 15. Todos os cursos possuem integração Kiwify homologada?
Não. A documentação registra integração específica da IA Estendida e pendências para outros cursos. Não presumir webhook genérico ou fluxo comercial validado para todo o catálogo.

### 16. Quando um certificado pode ser emitido?
Somente após cumprimento dos critérios acadêmicos e técnicos definidos para o curso. Devem ser verificáveis titular, curso, carga horária, data e identificador. A emissão e eventual revogação precisam de trilha auditável.

### 17. O que fazer se o certificado não aparecer?
Confirmar conclusão, avaliação, critérios do curso e estado da solicitação. Consultar logs e registros server-side. Não editar certificado diretamente no banco para contornar falha.

## 4. Operação e publicação

### 18. Um deploy concluído significa que o produto está homologado?
Não. Deploy verde comprova que o processo de implantação terminou. Não substitui testes de navegador, autorização, persistência, compra, segurança, backup/restore ou uso real.

### 19. Como publicar uma atualização?
Abrir branch, implementar, executar testes, criar PR, revisar diff e riscos, aguardar checks, aprovar, fazer merge e validar o deploy e os fluxos críticos. Registrar commit e evidências.

### 20. Quando devo fazer rollback?
Quando uma mudança provoca indisponibilidade, regressão crítica, acesso indevido, perda de persistência ou falha operacional relevante. Verificar migrations e compatibilidade de dados antes de reverter.

### 21. Posso alterar DNS ou callback OAuth diretamente?
Não sem análise de impacto, revisão e plano de retorno. Alterações podem afetar vários produtos e fluxos. Confirmar domínio canônico e dependências antes da mudança.

### 22. Onde guardar chaves e senhas?
Somente nos mecanismos de secrets/variáveis protegidas dos provedores. Nunca em HTML, JavaScript público, README, issues, PRs, relatórios, prints ou mensagens.

## 5. Perguntas por sistema

### 23. O Alcance Studio mantém os dados após reiniciar o backend?
Isso precisa ser confirmado no ambiente. O backend foi descrito com SQLite; a persistência exige disco persistente ou migração para banco gerenciado. Executar teste após reinício/redeploy antes de considerar o requisito aprovado.

### 24. O SecPulse está pronto para uso empresarial multiusuário?
Não se deve afirmar isso ainda. Há evidências de QA e deploy, mas faltam validações de navegador, isolamento multi-conta, RBAC server-side, backup/restore e pentest independente.

### 25. Qual callback OAuth do SecPulse está documentado?
`https://xacuawtdrdqjoyxmkykg.supabase.co/auth/v1/callback`. Não alterar o Site URL global do Supabase sem análise de impacto nos demais fluxos.

### 26. Qual é a versão oficial do SWIRI?
Ainda precisa ser resolvido. Há referências a 3.10.1 candidata e 3.11 candidata no repositório principal, além de 3.8.4 RC em repositório antigo. Definir repositório canônico e release antes de divulgar versão final.

### 27. A suspensão das matrículas de teste do SWIRI indica falha?
Não. As matrículas de teste foram suspensas intencionalmente. Isso não deve ser tratado como falha de acesso, baixa adesão ou evidência negativa da operação técnica do SWIRI.

### 28. O SWIRI já concluiu homologação integral?
Não há evidência suficiente para essa conclusão. Permanecem testes de sessão JWT, isolamento entre workspaces, telemetria real, baseline UEBA, backup/recuperação, carga e pentest.

### 29. O Write and Back possui uma única versão?
Há divergência documental: 5.2.0 na integração ao LMS e 5.0.3 no README do repositório autônomo. A versão oficial deve ser unificada e registrada no changelog.

### 30. Os sistemas TwoSix English, San Financer, Dataservice, AVI/EDI, TI Suporte e Imob Velocity foram auditados integralmente?
Não nesta consolidação. Eles foram inventariados, mas exigem inspeção individual e runbooks específicos antes de serem considerados homologados.

## 6. Segurança, dados e continuidade

### 31. O que fazer diante de suspeita de acesso indevido?
Conter o acesso, preservar logs e IDs de correlação, registrar horário e escopo, acionar o responsável técnico e o responsável por privacidade quando houver dados pessoais. Não apagar evidências nem divulgar detalhes sensíveis.

### 32. Os backups estão garantidos para todos os produtos?
Não há comprovação de política e restauração testada para todos os sistemas. Cada produto precisa de frequência, retenção, responsável, RPO/RTO e teste de restauração documentados.

### 33. Como saber se um backup é válido?
Apenas por restauração de teste em ambiente isolado, seguida de validação de integridade e fluxos críticos. A existência de um arquivo de backup não comprova recuperabilidade.

### 34. Os dados pessoais estão todos centralizados?
Não. A arquitetura é federada. Cada produto deve manter inventário de dados, finalidades, bases legais, operadores, retenção e medidas de segurança.

### 35. O dossiê comprova conformidade integral com a LGPD?
Não. Ele apresenta requisitos e pendências. A conformidade depende de implementação, evidências, contratos, processos, governança e revisão jurídica de cada operação de tratamento.

### 36. O que fazer se um segredo aparecer em um repositório?
Tratar como comprometido: revogar/rotacionar imediatamente no provedor, revisar logs de uso, remover o segredo do código e do histórico quando aplicável, e registrar incidente. Apagar o texto do último commit não substitui rotação.

## 7. Prontidão comercial e documentação

### 37. Todos os produtos estão prontos para comercialização?
Não. A prontidão é condicional e deve ser avaliada individualmente. Direitos, termos, pagamentos, segurança, suporte, backup e testes E2E são gates de liberação.

### 38. O que significa “QA aprovado”?
Significa que os testes efetivamente executados passaram. É necessário identificar o escopo: lint, build, teste unitário, smoke test, integração, E2E ou segurança. Não ampliar a conclusão além das evidências.

### 39. Quem é indicado como titular no dossiê?
O documento registra a declaração de Nailson Rodrigues de Lima como autor titular informado, com contato institucional onsite.limavirtual@gmail.com. Essa declaração não substitui comprovação documental de cadeia de direitos, contribuições, licenças e cessões.

### 40. Como reportar problema ou solicitar suporte?
Enviar descrição do produto, ambiente, horário aproximado, mensagem de erro e passos para reproduzir, removendo dados pessoais e segredos. Usar o contato institucional onsite.limavirtual@gmail.com e incluir apenas evidências sanitizadas.

## 8. Glossário rápido

- **E2E:** teste ponta a ponta.
- **JWT:** token de autenticação/autorização.
- **LMS:** sistema de gestão de aprendizagem.
- **RLS:** segurança de acesso por linha no banco.
- **Webhook:** notificação HTTP de evento.
- **Rollback:** retorno controlado a uma versão anterior.
- **RPO/RTO:** objetivos de perda de dados e tempo de recuperação.
- **SBOM:** inventário de componentes e dependências de software.

---

**Revisão:** atualizar este FAQ sempre que houver mudança de fluxo, versão, provedor, política comercial, procedimento de suporte ou conclusão de homologação. Respostas que dependem de evidência ainda pendente devem permanecer qualificadas até que os testes sejam concluídos.
