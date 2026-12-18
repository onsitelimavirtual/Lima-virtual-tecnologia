# Baseline Pedagógica 2.0 — Lima Virtual Cursos

**Estado:** implantação parcial; homologação integral pendente.  
**Versão:** 2.0 · 17/12/2026

## 1. Princípios pedagógicos
1. Aprendizagem aplicada com entregas de valor, sem projetos finais desproporcionais.
2. Cada módulo deve conter objetivo observável, explicação, conceitos, exemplo, prática guiada, entrega verificável, critérios de qualidade e referências.
3. Mapas mentais devem representar relações conceituais corretas, não ser apenas decoração.
4. Flashcards devem promover recuperação ativa, conter pergunta inequívoca e resposta revisada.
5. Exercícios progridem de compreensão para aplicação e análise.
6. Avaliações explicam acerto/erro e indicam o que revisar.
7. A IA apoia a aprendizagem, mas não substitui compreensão, fontes, supervisão ou responsabilidade.
8. Projetos finais cabem na carga horária e demonstram competência; não exigem produto comercial completo.

## 2. Padrão por módulo
- Resultado de aprendizagem observável.
- Conteúdo didático e exemplo aplicado.
- Mapa mental acessível.
- Pelo menos dois flashcards com resposta revisada.
- Prática guiada e exercício individual.
- Avaliação contextualizada com feedback explicativo.
- Entrega e evidência verificáveis.
- Referências, versão e data de revisão.

## 3. Projeto final proporcional
- **Essencial:** demonstra uma competência central em pequena entrega.
- **Aplicado:** resolve problema delimitado com artefato utilizável.
- **Profissional:** integra competências, documentação, QA e apresentação.
A instituição escolhe o nível conforme carga e objetivos. A avaliação deve considerar método, evidências, qualidade, riscos e comunicação.

## 4. Cargas e separação dos produtos
- Inteligência Artificial Estendida: 80h; 8 módulos no ambiente próprio. Mapa mental ilustrado já existe; material complementar com 24 flashcards foi criado nesta entrega.
- Programação Assistida por IA: 100h; 10 módulos independentes, com aulas didáticas, exemplos, prática, flashcards, mapas mentais e autoverificação. O ambiente possui autenticação, sincronização server-side, avaliações oficiais por módulo e final e solicitação de certificado com revisão administrativa. O gate permanece REVIEW até teste ponta a ponta com aluno matriculado, persistência entre dispositivos e validação da evidência do projeto.
- IA Aplicada aos Negócios: 40h; 8 módulos no LMS. A carga permanece proposta e deve ser confirmada em piloto antes de certificação comercial irrestrita.
- Desenvolvimento Web com IA: 100h; 10 módulos no LMS.
- SWIRI Academy: 20h; operação e ambiente independentes do LMS geral. A entrada no LMS compartilhado foi suspensa; o curso permanece em prévia didática até existir backend próprio.
- Write and Back permanece integrado às formações, com permissões e limites definidos.
- Não reintegrar Dataservice, San Financer, TwoSix English, AVI+EDI ou plataforma SWIRI ao portal de cursos.

## 5. Avaliação e certificação
A aprovação deve ser calculada no servidor, com matrícula ativa, tentativas registradas, critérios publicados e trilha auditável. Progresso calculado somente no navegador ou armazenamento local não é prova. Projetos finais usam rubrica proporcional, feedback acionável e reenvio após correção; falha técnica da plataforma não penaliza o cursista. Certificados devem ter código verificável, titular, curso, carga, emissor, data e estado de revogação. Não emitir certificado de curso/carga ainda não homologados. Ver `docs/CRITERIOS_AVALIACAO_FORMATIVA_2.0.md`.

## 6. QA e gates de homologação
- **P1 Conteúdo:** objetivo, explicação, exemplo, referência e revisão técnica.
- **P2 Aprendizagem ativa:** mapa mental, flashcards, exercícios e feedback.
- **P3 Avaliação:** banco contextualizado, gabarito, explicação e tentativa server-side.
- **P4 Acessibilidade/responsividade:** teclado, leitor de tela, contraste, 360/768/1280 px.
- **P5 Plataforma:** autenticação, matrícula, autorização, persistência cross-device e recuperação.
- **P6 Certificação:** conclusão, avaliação final, emissão, QR/código e revogação.
- **P7 Piloto:** desempenho de aprendizagem, conclusão, dúvidas e satisfação.
- **P8 Comercial/governança:** checkout, webhook, reembolso, LGPD, termos e suporte.

Falha em gate crítico bloqueia lançamento irrestrito. O painel administrativo executa a RPC `lvc_admin_course_qa()` para emitir relatório estrutural; o status `PASS` não elimina revisão humana, acessibilidade, testes E2E ou piloto. O QA estrutural automatizado está disponível na área administrativa via RPC `lvc_admin_course_qa`; ele não substitui revisão humana nem piloto.

## 7. Estado de implementação
- IA Aplicada aos Negócios e Desenvolvimento Web com IA: 18 módulos receberam mapa mental, dois flashcards e estrutura de revisão; 54 questões foram contextualizadas e receberam explicações. A integridade dos registros foi conferida por consultas SQL.
- Programação Assistida por IA: 10 módulos e recursos de mapa/flashcards já presentes no HTML e no conteúdo estruturado; precisa de teste funcional em navegador e revisão especializada.
- IA Estendida: 8 módulos e mapas ilustrados já presentes; foram preparados 24 flashcards complementares, entregues por RPC autenticado após validação de licença ativa; o link aparece apenas no ambiente licenciado.
- SWIRI Academy: página de prévia com 4 módulos, mapas e flashcards demonstrativos; matrícula, progresso e certificação aguardam backend independente.
- A matriz QA rastreável identifica verificações concluídas, parciais e pendentes.

## 8. Limitações e transparência
Consultas ao banco confirmam estrutura, quantidade e persistência dos registros, mas não substituem teste com aluno autenticado. Ainda faltam renderização real em navegador, Android/iOS, leitor de tela, teste de RPC com matrículas reais, revisão independente de especialista, execução de práticas, piloto e homologação formal das cargas. Os conteúdos e rubricas precisam de revisão acadêmica e técnica antes de serem apresentados como certificação profissional plenamente homologada.

## 9. Avaliação justa e proporcional
A avaliação orienta a evolução, não cria barreiras artificiais. Aceitar evidências equivalentes, permitir reenvio após feedback e bloquear apenas ausência de evidência ou falha crítica não corrigida. A rubrica de referência é 20% entendimento do problema, 35% aplicação, 25% verificação/qualidade e 20% comunicação/reflexão; o curso pode ajustar pesos e critérios antes do início da turma.
