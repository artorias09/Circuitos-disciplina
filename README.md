# Circuit Lab — Circuitos Elétricos
Material complementar não oficial para Engenharia Física, EEL–USP. Aprendizagem ativa: prever, calcular, simular, medir e explicar. A plataforma não atribui notas oficiais.

**Acesso:** https://artorias09.github.io/circuitos-disciplina/

## Uso local
Execute `python -m http.server 8000` na raiz do repositório e acesse http://localhost:8000. Módulos JavaScript e service workers exigem servidor HTTP local ou HTTPS; abrir o HTML por file:// não é equivalente. Os recursos internos podem ficar disponíveis offline após instalação do cache. CircuitJS, links externos e videoaulas exigem rede.

## Recursos
- 11 módulos, checklist por missão, referências e validação numérica (±2%, unidades indicadas).
- Editor DC por nós e importação de texto CircuitJS; uma fonte DC ideal, resistores, fios e terra. Validação de topologia das três primeiras montagens DC, não de todas as tarefas de cada missão.
- Bancada série RC, RL e RLC; resposta ao degrau com condições iniciais nulas e regime senoidal permanente. Resistência interna e tolerância alteram R; ruído de leitura é sintético e determinístico.
- CSV, impressão da bancada em PDF via navegador, exportação/importação JSON de progresso local e visualização docente.
- Exercício parametrizado de divisor de tensão; temas claro, escuro e alto contraste e ajuste de fonte.

## Verificação
```sh
node circuit-engine.test.mjs
node advanced-math.test.mjs
```
O workflow de CI executa verificações de sintaxe e testes de regressão. Os testes não substituem verificação experimental, auditoria de acessibilidade ou ensaios ponta a ponta.

## Limites conhecidos
O editor não é um SPICE geral: não há semicondutores, múltiplas fontes, transformadores ou topologia AC arbitrária. CircuitJS é externo; a leitura direta só é possível com uma instalação compatível de mesma origem. A importação manual é a alternativa. Checklists são autodeclarados; os resultados numéricos não comprovam montagem. O progresso permanece no navegador, sem autenticação, servidor ou sincronização remota. Não há tutor baseado em IA. A bibliografia oficial deve ser confirmada com o docente.

## Engenharia aplicada (v4.2)
Diagnóstico de seis falhas em divisor ideal, FFT radix-2 de 512 amostras, amplificadores com modelo estático, propagação linear de incerteza, ajuste linear de CSV e três projetos integradores. Não são substitutos de SPICE, instrumentos calibrados ou avaliação experimental. Execute `node engineering-math.test.mjs` para os testes analíticos.

## Scientific Workspace (v4.3)
Varredura paramétrica RC série com até oito curvas, dois cursores, CSV conjunto, configuração compartilhável por link, exportação SPICE do circuito RC de referência e comparação de medições CSV com modelo analítico (RMSE e resíduos). O netlist usa condição inicial nula e análise transiente UIC; requer simulador SPICE externo. Execute `node workspace-math.test.mjs`.

## Interface v4.4
Índice agrupado por finalidade, pesquisa local por assunto (Ctrl/Cmd+K), filtros, retomada da última ferramenta e atalhos persistentes. Referências conceituais: Component Gallery, 60fps, Backgrounds Supply, Isocons, Hugeicons e One Design. CSS e SVG próprios, sem copiar assets nem importar fontes comerciais. Preferências de acessibilidade preservadas.

## Monitor virtual (v4.5)
Tutor determinístico em português, sem API ou IA generativa. Reconhecimento por palavras-chave, 11 temas da ementa com 3 níveis e variantes numéricas, dicas, resolução, tolerância de 2% e histórico local exportável. A cobertura de cada tema é parcial (por exemplo, SPICE usa previsões analíticas RC; não executa SPICE). Execute `node tutor-math.test.mjs`.

## Design & Quality v4.6
Persistent responsive navigation and direct entry to the monitor, bench and scientific workspace. Eight Lucide SVGs from version 0.468.0 embedded locally; see LICENSE-LUCIDE. Native CSS transitions and notification patterns inspired by Motion and Sonner; no React dependency. Playwright Chromium and Firefox (four scenarios each), with reports in GitHub Actions. Design heuristics inspired by Impeccable, UI UX Pro Max and Emil Kowalski; these tools were not executed.
