# Retomada: análise de erros do 4BET Trainer

Leia este arquivo primeiro. Ele tem tudo para continuar o trabalho num chat novo, sem depender da conversa que o criou.

## Objetivo
O dono (meta ABI 100) joga mãos no 4BET Trainer (https://4bet-trainer.netlify.app, no Chrome dele, já logado) e quer achar **os spots específicos** em que mais erra, para estudar esses temas. Só os **BLUNDERS** importam (Impreciso, Erro e Quase Perfeito só entram na contagem da sessão). Meta: depois de muitas mãos, saber que erro e em que spot (posição, vilão, stack, tipo de mão, tipo de erro), e não temas gerais.

## Dois chats, dois trabalhos
1. **Chat das diárias:** sessões normais de `early_mid` (Fase Early + Mid) e `late` (Fase Late). O dono joga, avisa ("early feito", "late feita", "veja as de hoje"), e o chat lê e grava.
2. **Chat dos drills:** drills de spot (E1 a E5 no early/mid, L1 e L2 no late). O chat configura o painel, o dono joga, avisa ("E3 feito"), o chat lê e grava.

Os dois gravam no mesmo `erros.csv`, mas com `treino` diferente, então não se misturam: `early_mid`, `late`, `drill_E1`, `drill_E3` etc. Não editem o mesmo arquivo ao mesmo tempo sem rodar `git pull`/conferir o diff (o chat que gravar depois deve reler o CSV).

## Arquivos (pasta `theory/tools/trainer-erros/`)
| Arquivo | Função |
|---|---|
| `erros.csv` | Um blunder por linha (spot completo, tags e causa). Fonte de tudo. |
| `sessoes.md` | Uma linha por sessão normal (mãos, precisão, contagem por veredito, EV). |
| `drills.md` | Definição dos drills, ranking, e tabela de desempenho por drill. |
| `README.md` | Colunas do CSV, tags e causas. |
| `extrair.js` | Código para a ferramenta de JavaScript do Chrome: lê os blunders da sessão aberta. |
| `ingerir.py` | `python ingerir.py raw.txt SESSAO TREINO DATA`: grava no CSV e roda o relatório. Idempotente. |
| `analisar.py` | Grava as tags (`erro_tipo`, `faixa_stack`, `familia_mao`, `spot`) e imprime o ranking por treino. |

## Estado em 30/11/2026
- `early_mid`: 1.577 mãos, 224 blunders (−26,36bb). Sessões `early_mid-01` a `06`.
- `late`: 567 mãos, 96 blunders. Sessões `late-01` a `03`.
- `drill_E1` (SB contra open): 100 mãos, 72%, 20 blunders (−1,91bb). Base de comparação: 20 blunders por 100 mãos.
- `drill_E2` (defesa deep 30bb+): 100 mãos, 86%, 9 blunders (−0,70bb).
- `drill_E3` (defesa curta ≤15bb, BTN/SB/BB, NAI+AI): 100 mãos, 71%, 25 blunders (−7,69bb), sessão 265 do Trainer, 1ª rodada, já com % Field Left 30–100. A sessão 264 (87 mãos, 70%, −3,28bb) foi um começo anterior, sem o filtro de field left, e não foi gravada.
- `ingerir.py` e `analisar.py` agora fecham o arquivo antes de reescrever o CSV (antes o relatório lia o CSV pela metade e corrompia linhas). Conferir sempre: nº de linhas do drill no CSV = nº de blunders da sessão.
- `drill_E4` (RFI, MP/LJ/HJ/CO/BTN, 30bb+): 100 mãos, 83%, 13 blunders (−0,22bb), sessão 267, 1ª rodada. 10 de 13 foram open demais, todos baratos.
- `drill_E5` (Facing 3bet, 15–100bb): 100 mãos, 81%, 18 blunders (−6,54bb), 1ª rodada. 10 de 18 foram fold demais (4,94bb), a maioria foldando contra shove curto de 10–15bb de stack do vilão.
- **Rodada 2:** `drill_E1-02` feito (sessão 275 do Trainer): 100 mãos, 76%, 19 blunders (−1,87bb), contra 20 blunders (−1,98bb) na rodada 1. `drill_E2-02` feito: 100 mãos, 77%, 19 blunders (−0,88bb), contra 9 (−0,70bb) na rodada 1; fold demais 11. `drill_E3-02` feito: 100 mãos, 85%, 12 blunders (−3,66bb), contra 25 (−7,69bb) na rodada 1. `drill_E4-02` feito: 100 mãos, 82%, 13 blunders (−2,00bb), contra 13 (−0,22bb) na rodada 1; o erro passou de open demais para fold demais. `drill_E5-02` feito: 100 mãos, 84%, 15 blunders (−3,54bb), contra 18 (−6,54bb) na rodada 1. **Rodada 2 completa (E1 a E5).** A rodada 3 segue a mesma receita, com sessões `drill_EX-03`.
- **Rodada 3 (a partir de 03/12/2026):** mesma receita, sessões `drill_EX-03`. `drill_E1-03` feito (sessão 283 do Trainer): 100 mãos, 84%, 15 blunders (−1,71bb), contra 19 na rodada 2 e 20 na rodada 1; fold demais 12 de 15. `drill_E2-03` feito (sessão 284): 100 mãos, 86%, 10 blunders (−0,99bb), contra 19 na rodada 2 e 9 na rodada 1. `drill_E3-03` feito (sessão 285): 100 mãos, 85%, 15 blunders (−2,75bb), contra 12 (−3,66) na rodada 2 e 25 (−7,69) na rodada 1. `drill_E4-03` feito (sessão 286, 1ª com o filtro extra: todas as mãos vieram com dado de field): 100 mãos, 90%, 8 blunders (−0,19bb), contra 13 (−2,00) na rodada 2 e 13 (−0,22) na rodada 1. `drill_E5-03` feito (sessão 287): 100 mãos, 76%, 21 blunders (−5,48bb), contra 15 (−3,54) na rodada 2 e 18 (−6,54) na rodada 1; fold demais 14, 5 foldes contra shove com Ax pesam 3,87bb. **Rodada 3 completa (E1 a E5).**
- **Rodada 4 (a partir de 04/12/2026):** mesma receita e filtros, sessões `drill_EX-04`. `drill_E1-04` feito (sessão 291): 100 mãos, 79%, 17 blunders (−1,79bb); 4 foldes contra shove de 17–18bb. `drill_E2-04` feito (sessão 292): 100 mãos, 79%, 14 blunders (−1,13bb), 7 erros; AcKc SB pagou onde devia subir (−0,50). `drill_E3-04` feito (sessão 293): 100 mãos, 87%, 10 blunders (−1,95bb), a melhor rodada do E3 (25, 12, 15, 10). `drill_E4-04` feito (sessão 294): 100 mãos, 87%, 9 blunders (−0,57bb), 4 foldes de Kx suited. `drill_E5-04` feito (sessão 295): 100 mãos, 82%, 15 blunders (−3,65bb); A2o BTN foldou contra shove de 13bb (−1,41). **Rodada 4 completa (E1 a E5).**
- **Rodada 5 (a partir de 04/12/2026):** mesma receita e filtros, sessões `drill_EX-05`. `drill_E1-05` feito (sessão 302): 100 mãos, 79%, 13 blunders (−1,52bb), o menor EV das cinco rodadas. `drill_E2-05` feito (sessão 304): 100 mãos, 83%, 12 blunders (−0,94bb). `drill_E3-05` feito (sessão 305): 100 mãos, 76%, 22 blunders (−3,94bb), pior que a rodada 4 (10 blunders, −1,95bb). `drill_E4-05` feito (sessão 306): 100 mãos, 86%, 12 blunders (−0,27bb, de baixo valor). `drill_E5-05` feito (sessão 307): 100 mãos, 85%, 15 blunders (−4,22bb). Rodada 5 completa (E1 a E5); falta commitar.
- **Rodadas 6 e 7 (07/12/2026):** o dono pediu todos os drills duas vezes no dia; sessões `drill_EX-06` e `drill_EX-07`. Só entram sessões de 100 mãos (a sessão 314, com 53 mãos, foi ignorada). `drill_E1-06` feito (sessão 315): 100 mãos, 80%, 15 blunders (−2,95bb), o pior EV do E1. `drill_E2-06` feito (sessão 316): 100 mãos, 86%, 7 blunders (−0,37bb), a melhor rodada do E2. `drill_E3-06` feito (sessão 317): 100 mãos, 81%, 17 blunders (−1,59bb), o menor EV do E3 em seis rodadas. `drill_E4-06` feito (sessão 318): 100 mãos, 85%, 11 blunders (−0,31bb, de baixo valor). `drill_E5-06` feito (sessão 319): 100 mãos, 78%, 18 blunders (−7,88bb, pior EV do E5; 9 folds contra shove somam a maior parte). `drill_E1-07` feito (sessão 320): 100 mãos, 89%, 7 blunders (−1,15bb, melhor rodada do E1). `drill_E2-07` feito (sessão 321): 100 mãos, 74%, 15 blunders (−1,93bb, pior E2 em precisão e EV). `drill_E3-07` feito (sessão 322): 100 mãos, 87%, 11 blunders (−1,46bb, menor EV do E3 em sete rodadas). `drill_E4-07` feito (sessão 323): 100 mãos, 88%, 8 blunders (−0,10bb, menor EV do E4). `drill_E5-07` feito (sessão 324): 100 mãos, 83%, 13 blunders (−6,28bb; 11 folds demais, nove contra shove). Rodadas 6 e 7 completas (E1–E5 duas vezes). Próximo: próximo dia de treino (E1).
- **Rodada 8 (08/12/2026):** `drill_E1-08` feito (sessão 328): 100 mãos, 78%, 14 blunders (−1,31bb, sem mão pesada; 8 folds demais). `drill_E2-08` feito (sessão 329): 100 mãos, 77%, 18 blunders (−1,81bb; 10 folds demais, 6 calls demais). `drill_E3-08` feito (sessão 330): 100 mãos, 89%, 10 blunders (−1,76bb; KdJs SB fold contra shove de 15bb = −0,98). `drill_E4-08` feito (sessão 331): 100 mãos, 84%, 12 blunders (−0,12bb, todos de −0,01). `drill_E5-08` (332): 100 mãos, 76%, 17 blunders (−2,58bb, melhor EV do E5). Rodada 8 completa. Próximo: próximo dia de treino (E1).
- **Renovação 08/12/2026:** E1 a E4 ficam; E2 sem SB; novo E5 = Facing RFI 15-30bb (SB/BB/BTN); Facing 3bet virou E7 (reserva). Detalhe e números em `drills.md`. Rodada 9: E1 gravado (`drill_E1-09`, 08/12/2026, 11 blunders, -0.77bb); E2 gravado (`drill_E2-09`, 11 blunders, -6.87bb, -0.47 sem a Jd8h CO); E3 gravado (`drill_E3-09`, 13 blunders, -2.18bb); E4 gravado (`drill_E4-09`, 16 blunders, -0.73bb); E5 novo gravado (`drill_E5-09`, 12 blunders, -1.46bb). Rodada 9 completa (E1 a E5, 63 blunders). Rodada 10: E1 gravado (`drill_E1-10`, 10/12/2026, 14 blunders, -1.27bb); E2 gravado (`drill_E2-10`, 14 blunders, -0.61bb); E3 gravado (`drill_E3-10`, 11 blunders, -1.46bb); E4 gravado (`drill_E4-10`, 9 blunders, -0.12bb); E5 gravado (`drill_E5-10`, 13 blunders, -1.83bb). Rodada 10 completa (E1 a E5, 61 blunders). Rodada 11: E1 gravado (`drill_E1-11`, 11/12/2026, 16 blunders, -1.84bb; sessao 352 ignorada a pedido); E2 gravado (`drill_E2-11`, 8 blunders, -0.23bb); E3 gravado (`drill_E3-11`, 19 blunders, -4.26bb; sessao incompleta de antes ignorada); E4 gravado (`drill_E4-11`, 10 blunders, -0.26bb); E5 gravado (`drill_E5-11`, 12 blunders, -1.40bb). Rodada 11 completa (E1 a E5, 65 blunders). Rodada 12 (11/12/2026): E1 `drill_E1-12` 13 blunders -1.59bb; E2 `drill_E2-12` 13, -0.50; E3 `drill_E3-12` 13, -3.41; E4 `drill_E4-12` 7, -0.40. E5 `drill_E5-12` 7, -1.95 (sessao 364, refeito 12/12; a sessao 363 saiu com config errada e foi ignorada). Rodada 12 completa (E1 a E5, 53 blunders). Rodada 13 (12/12/2026): E1 `drill_E1-13` 17 blunders -1.79bb (sessao 366); E2 `drill_E2-13` 13 blunders -1.03bb; E3 `drill_E3-13` 14 blunders -2.23bb; E4 `drill_E4-13` 15 blunders -0.62bb; E5 `drill_E5-13` 20 blunders -1.25bb. Rodada 13 completa (E1 a E5, 79 blunders). Rodada 14 (14/12/2026): E1 `drill_E1-14` 14 blunders -0.94bb (sessao 366); E2 `drill_E2-14` 13 blunders -0.43bb; E3 `drill_E3-14` 14 blunders -1.72bb; E4 `drill_E4-14` 17 blunders -0.31bb; E5 `drill_E5-14` 18 blunders -1.27bb (sessao 367). Rodada 14 completa (E1 a E5, 76 blunders). Rodada 15: E1 `drill_E1-15` 12 blunders -3.13bb (sessao 366); E2 `drill_E2-15` 7 blunders -0.20bb; E3 `drill_E3-15` 14 blunders -3.45bb; E4 `drill_E4-15` 13 blunders -0.20bb; E5 `drill_E5-15` 13 blunders -3.37bb. Rodada 15 completa (E1 a E5, 59 blunders).
- **Renovação 14/12/2026:** os 5 principais agora são E1, E2, E4, E5 e E7. E3 vai para reserva (E7 volta no lugar). HJ entra no hero do E2 e CO entra no hero do E5. Detalhe e números em `drills.md`. Painel do E7: Facing 3bet NAI+AI, hero todos, vilão todos, stack do hero 15 a 100, mesma receita dos outros (Vanilla+Bounty PF 50%, Early+Mid, Normal, Instant, RNG OFF, % Field Left min 30, Field Left min 30, Tamanho do field min 100).
- **Rodada 16 (16/12/2026, terceiro chat de drills):** E1 gravado (`drill_E1-16`, 123 maos por engano de Unlimited, 15 blunders, -1.88bb); E2 `drill_E2-16` 6 blunders -0.66; E3 novo (Facing 3bet) `drill_E7-16` 12 blunders -3.13; E4 `drill_E4-16` 12 blunders -0.35; E5 `drill_E5-16` 9 blunders -0.91. Rodada 16 completa (E1 a E5, 54 blunders). Regras novas em `drills.md` ("Separacao de series"): E3 de hoje = Facing 3bet, grava como `drill_E7`; nunca juntar com o E3 antigo (`drill_E3`); painel sempre com Maos = 100.
- **Squeeze (a partir de 16/12/2026):** o painel ganhou o cenário "Squeeze" em 14/12 (vinha desligado). Em todo seta (early, late e drills) deixar o Squeeze **ligado**, exceto onde o drill define só um cenário (aí fica só o cenário do drill). Sessões até 15/12 não tinham squeeze; ao analisar, separar os blunders de Squeeze da base antiga.
- **Rodada 17 (17/12/2026):** E1 `drill_E1-17` 9 blunders -1.83bb (sessao de 83 maos descartada); E2 `drill_E2-17` 6 blunders -0.10; E3 novo (Facing 3bet) `drill_E7-17` 20 blunders -2.70; E4 `drill_E4-17` 7 blunders -0.22; E5 `drill_E5-17` 9 blunders -0.68. Rodada 17 completa (E1 a E5, 51 blunders). Proxima: rodada 18.
- **Rodada 18 (18/12/2026):** E1 `drill_E1-18` 16 blunders -1.13bb (sessao de 33 maos descartada); E2 `drill_E2-18` 7 blunders -0.45; E3 novo (Facing 3bet) `drill_E7-18` 8 blunders -1.33; E4 `drill_E4-18` 5 blunders -0.08 (melhor rodada do E4); E5 `drill_E5-18` 11 blunders -0.84. Rodada 18 completa (E1 a E5, 47 blunders). Proxima: rodada 19.
- **Rodada 19 (18/12 e 19/12/2026):** E1 `drill_E1-19` 11 blunders -0.78bb. E2 `drill_E2-19` 5 blunders -0.30. E3 novo (Facing 3bet) `drill_E7-19` 12 blunders -4.10. E4 `drill_E4-19` 10 blunders -0.36. E5 `drill_E5-19` 14 blunders -2.13. Rodada 19 completa (E1 a E5, 52 blunders). Proxima: rodada 20.
- **Rodada 20 (19/12/2026):** E1 `drill_E1-20` 19 blunders -3.52bb (sessao de 68 maos descartada). E2 `drill_E2-20` 14 blunders -0.77. E3 novo (Facing 3bet) `drill_E7-20` 9 blunders -1.42. E4 `drill_E4-20` 14 blunders -1.07. E5 `drill_E5-20` 15 blunders -1.19. Rodada 20 completa (E1 a E5, 71 blunders). Proxima: rodada 21.
- **Rodada 21 (20/12/2026):** E1 `drill_E1-21` 7 blunders -0.39bb. E2 `drill_E2-21` 13 blunders -0.26. E3 novo (Facing 3bet) `drill_E7-21` 9 blunders -1.64. E4 `drill_E4-21` 12 blunders -0.39. E5 `drill_E5-21` 14 blunders -1.00. Rodada 21 completa (E1 a E5, 55 blunders). Proxima: rodada 22.
- **Rodada 22 (27/12/2026):** E1 `drill_E1-22` 13 blunders -0.80bb. E2 `drill_E2-22` 10 blunders -0.45. E3 novo (Facing 3bet) `drill_E7-22` 15 blunders -2.96. E4 `drill_E4-22` 5 blunders -0.14. E5 `drill_E5-22` 11 blunders -0.90. Rodada 22 completa. Proxima: rodada 23.
- **Renovação 28/12/2026:** temas E1, E2, E4, E5 e E8 (o E8, Facing 3bet só SB contra BB, é o "E3" das conversas e substitui o E7; `treino` = `drill_E8`, sessões `drill_E8-23` em diante); SB entra no hero do E4 (MP, LJ, HJ, CO, BTN, SB; 30 a 450). Prioridade: E2. Números em `drills.md`. Próxima rodada: 23.
- **Drills de late por fase (29/12/2026):** 1 por dia em rodízio (F1, L1, F2, L2, F3, L3; F = FT, L = ITM), definição em `drills.md`. `extrair.js` passou a gravar a coluna `fase` (FT, SEMI FT ou vazio) como último campo; usar nas diárias também. No histórico de late sem a coluna, `restantes` vazio = FINAL TABLE ou SEMI FT.
- **Rodada 23 (28 e 29/12/2026):** E1 `drill_E1-23` 9 blunders -0.62bb. E2 `drill_E2-23` 9 blunders -0.44. E3 novo (Facing 3bet SB x BB) `drill_E8-23` 23 blunders -4.87 (fold demais 18). E4 `drill_E4-23` 12 blunders -0.65. E5 `drill_E5-23` 10 blunders -0.35. Rodada 23 completa (E1 a E5, 63 blunders). Proxima: rodada 24.
- **Rodada 24 (29/12/2026):** E1 `drill_E1-24` 12 blunders -3.50bb. E2 `drill_E2-24` 14 blunders -0.63. E3 (SB x BB) `drill_E8-24` 19 blunders -3.79. E4 `drill_E4-24` 12 blunders -0.28. E5 `drill_E5-24` 12 blunders -4.65. Rodada 24 completa (E1 a E5, 69 blunders). Proxima: rodada 25.
- **Rodada 25 (30/12/2026):** E1 `drill_E1-25` 9 blunders -0.91bb. E2 `drill_E2-25` 14 blunders -0.48. E3 (SB x BB) `drill_E8-25` 10 blunders -2.81. E4 `drill_E4-25` 10 blunders -0.30. E5 `drill_E5-25` 7 blunders -0.44. Rodada 25 completa (E1 a E5, 50 blunders). Proxima: rodada 26.
- **Rodada 26 (31/12/2026):** E1 `drill_E1-26` 19 blunders -2.88bb. E2 `drill_E2-26` 16 blunders -1.68. E3 (SB x BB) `drill_E8-26` 21 blunders -5.25. E4 `drill_E4-26` 6 blunders -0.36. E5 `drill_E5-26` 16 blunders -1.28. Rodada 26 completa (E1 a E5, 78 blunders). Proxima: rodada 27.
- Primeira volta dos 5 drills completa (E1 a E5). E6 é reserva; L1 e L2 do late ficam fora da rotina por ora.
- Último commit: `a93ed92`. Tudo o que veio depois (`drills.md`, `ingerir.py`, `extrair.js`, `retomada-trainer.md`, ajustes do `analisar.py`) está no stage, sem commit. Só commitar quando o dono pedir.
- Padrões que já apareceram (early/mid): fold demais e call demais na defesa de blind/BTN contra open, stack curto (≤10bb) é a faixa mais cara, SB contra open é o spot mais caro. Nenhum spot específico passou de 5 blunders ainda; menos que isso é indício, não conclusão.

## Como ler uma sessão (método barato, sem print)
1. Abrir o Trainer no Chrome (Claude in Chrome), aba SESSIONS. Achar a sessão pela data/hora e config (a numeração do Trainer muda quando entram sessões novas, então nomear por `early_mid-NN`, `late-NN`, `drill_EX-NN`).
2. Botão **Estudar** da sessão. Esperar carregar (sessão de 500 mãos leva ~10s).
3. Botão "Abrir estatísticas da sessão": a janela mostra precisão, EV, config, e a contagem por veredito (Perfeito, Quase, Impreciso, Erro, Blunder). Anotar esses números para `sessoes.md`/`drills.md`. Clicar na linha **Blunder** (a lista fica só com blunders).
4. Rodar `extrair.js` na página (ferramenta de JavaScript). Sai `window.__x`, uma linha por blunder. Ler em fatias de ~8 linhas (a resposta é cortada em ~1.500 caracteres), salvar num `raw.txt` fora da pasta do projeto (ex.: pasta temporária da sessão).
5. `python ingerir.py raw.txt SESSAO TREINO DATA`. Nas linhas do late, ligar `RP = true` no `extrair.js` (lê o Risk Premium; 2 campos a mais).
6. Acrescentar a linha em `sessoes.md` (sessão normal) ou na tabela de `drills.md` (drill). Responder: número da sessão, precisão, EV, contagem por veredito, e os padrões (erro mais comum, spots que repetem, maiores custos em EV, e comparação com a rodada anterior do mesmo drill).

Sinais da lista de histórico: ⚠ vermelho escuro = Blunder, ✘ vermelho = Erro, ⚠ amarelo = Impreciso, ✓ verde escuro = Quase perfeito, ✓✓ = Perfeito. Cartas: 4 cores (espadas cinza, copas vermelho, ouros azul, paus verde).

## Como interpretar os dados
- O ranking considera **EV perdido e quantidade** (uma mão pode puxar o EV de um drill: o J4o no MP com 92bb em Mystery Bounty vale −3,81bb sozinho). Sempre mostrar o EV sem a maior mão.
- `faixa_stack` do CSV é o stack **efetivo** (menor entre hero e vilão). O slider do painel é o stack do **hero**. Não misturar.
- Em "vs ALL IN"/"vs 3BET" a ordem da lista é hero primeiro. Hero antes do vilão na ordem das posições = o hero abriu e levou 3bet/shove (`Facing 3bet`); depois = hero defendendo open (`Facing RFI`).
- Mãos "Hand N (...)" e "MB |" no nome do torneio: mãos salvas ou Mystery Bounty, com dados de torneio parciais. Mãos com 🎲 (RNG) não trazem restantes/pagos/% do field.
- O RNG aparece "OFF" na janela de Estatísticas e às vezes "GTO" na lista; nunca foi confirmado qual vale.
- Frequência do solver para a mão = o número depois do rótulo, não o antes (o antes é a frequência no range inteiro).
- Causas: `fold_demais`, `call_demais`, `passivo_demais` (pagou onde devia subir/all-in), `open_demais`, `limp_demais`, `3bet_demais`, `4bet_demais`, `shove_demais`, `agressao_errada` (subiu/all-in, mas o certo era outra agressão).
- Não tirar conclusão de spot com menos de 5 blunders.

## Painel "Configurações do Treino" (TRAINER, aba Geral)
Regras de interação: **nunca criar drills na aba DRILLS** (o dono disse "não crie lá"), **nunca clicar em "Iniciar treino"** (é o dono que inicia), e deixar o painel configurado. Ao recarregar a página, o painel volta ao padrão: refazer tudo.
- **Tipo de torneio:** Vanilla + Bounty (aparece "Progressive Factor 50%", deixar). **Fase:** Early + Mid (ou Late). Em Tipo e Fase, destacado = selecionado, nada destacado = todos.
- **Cenário:** clicar em "Desmarcar todos" e ligar só o cenário do drill. Facing RFI e Facing 3bet têm NAI (vilão sem all-in) e AI (vilão all-in); por padrão os dois ligam.
- **Posições (Hero e Vilão):** por padrão **todas selecionadas**. Para escolher, deixar todas e **tirar** as que não quer (clicar em "ALL" volta a todas). UTG some como hero em Facing RFI, e o botão do vilão que não cabe some sozinho.
- **Filtro extra contra semiFT/FT (a partir de 03/12/2026, a testar no E4):** a A3o SB do `drill_E2-03` (3 jogadores restantes, sem dado de field) passou pelo filtro de % Field Left porque a mão não tem dado de field. Além do % Field Left 30–100, digitar **Field Left mínimo 30** (slider do meio-direita, caixa "0") e **Tamanho do field mínimo 100** (caixa "0" do slider de cima). Conferir no zoom que os valores ficaram e, ao ler a sessão, olhar se aparece mão sem dado de field (pct_field vazio).
- **% Field Left (obrigatório nos drills):** mínimo **30%**, máximo 100%. Sem isso entram mãos de field curto (SeMiFT/FT), que não são early/mid de verdade. Definido pelo dono em 01/12/2026, a partir do E3 (E1 e E2 foram jogados sem o filtro). Digitar na caixa "0%" do % Field Left e dar Tab. Depois de mexer em Cenário/Blind War, conferir as posições do hero, que podem voltar a todas.
- **Stack do hero:** caixas numéricas abaixo do slider (0 e 450); digitar o mínimo/máximo.
- **Sessão:** Limite por **Mãos** = 100; Velocidade **Instant** (só E1 e E2 da rodada 1 foram Fast); 1 mesa; Dificuldade **Normal** (o **Close Decisions** só traz mãos com as duas melhores ações a até 0,05bb e esconderia a maior parte dos erros); Modo RNG OFF; Timebank Off.
- Os `ref_N` do Chrome mudam quando se marca Bounty (aparece o bloco Progressive Factor). Reler as referências (`read_page` interativo / `find`) depois de marcar Bounty.

## Drills (configuração completa em `drills.md`)
| ID | Cenário | Hero | Stack do hero |
|---|---|---|---|
| E1 | Facing RFI (NAI+AI) | SB; vilão LJ, HJ, CO, BTN | 0 a 450 |
| E2 | Facing RFI (só NAI) | BB, SB, BTN, CO | 30 a 450 |
| E3 | Facing RFI (NAI+AI) | SB, BB, BTN | 0 a 15 |
| E4 | RFI | MP, LJ, HJ, CO, BTN, SB (desde 28/12/2026) | 30 a 450 |
| E5 (desde 08/12/2026) | Facing RFI (NAI+AI) | SB, BB, BTN | 15 a 30 |
| E7 (reserva, antigo E5) | Facing 3bet (NAI+AI) | todos | 15 a 100 |
| E8 (slot E3 desde 28/12/2026) | Facing 3bet (NAI+AI) | SB; vilão BB | 15 a 100 |
| E6 (reserva) | RFI | UTG a BTN e SB | 0 a 15 |
| F1-F3 e L1-L3 (late, desde 29/12/2026) | ver "Drills de late por fase" em `drills.md` | | |

Ordem de rotina: E1, E2, E3, E4, E5. Um drill de cada vez: configurar, o dono joga as 100 mãos, avisa, o chat lê e grava, e depois configura o próximo. Comparar sempre com a rodada anterior do mesmo drill (taxa de blunders por 100 mãos).

## Rodada 2 (a partir de 02/12/2026): receita pronta
Em **todos** os drills da rodada 2 (E1 a E5): Vanilla + Bounty (PF 50%), Early + Mid, **% Field Left 30–100**, Velocidade **Instant**, 100 mãos, 1 mesa, Dificuldade **Normal**, RNG OFF, Timebank Off. E1 e E2 da rodada 1 foram jogados sem o filtro de field left e em Fast; por isso a comparação da rodada 2 com a 1 nesses dois é só aproximada.

| Drill | Cenário (só esse ligado) | Hero | Vilão | Stack do hero | Sessão a gravar |
|---|---|---|---|---|---|
| E1 | Facing RFI, NAI + AI | SB | LJ, HJ, CO, BTN (tirar UTG, UTG1, MP) | 0 a 450 | `drill_E1-02` |
| E2 | Facing RFI, só NAI (desligar AI) | CO, BTN, BB (tirar UTG, UTG1, MP, LJ, HJ, SB; mudança de 08/12/2026) | todos | 30 a 450 | `drill_E2-02` |
| E3 | Facing RFI, NAI + AI | BTN, SB, BB | todos | 0 a 15 | `drill_E3-02` |
| E4 | RFI | MP, LJ, HJ, CO, BTN (tirar UTG, UTG1) | (nenhum) | 30 a 450 | `drill_E4-02` |
| E5 (novo, 08/12/2026) | Facing RFI, NAI + AI | SB, BB, BTN | todos | 15 a 30 | `drill_E5-09` (rodada 9 em diante; o E5 antigo, Facing 3bet, virou E7 reserva) |

Ordem da rotina: E1, E2, E3, E4, E5. Depois de cada "EX feito": ler, gravar com `python ingerir.py raw.txt drill_EX-02 drill_EX 2026-12-02` (o `treino` continua `drill_EX`, só a sessão muda para `-02`), anotar em `drills.md` com a comparação com a rodada 1 do mesmo drill, e configurar o próximo.

Ordem de cliques que funcionou (Chrome, painel recém-aberto): Bounty, Vanilla, Early, Mid, "Desmarcar todos", ligar o cenário, tirar as posições do hero (e do vilão, se for o caso), stack mín e máx, % Field Left mín = 30, Mãos, Instant, 1 mesa, Normal, OFF, Off, e por último o número de mãos = 100. Armadilhas aprendidas:
- Conferir tudo no fim lendo a página (botões com classe `active` e os `input`), nunca confiar só no clique: mexer em cenário/Blind War reseta as posições para todas, e Blind War pode ligar sem querer.
- O campo de mãos (50 por padrão) só aparece depois de clicar em "Mãos", e tem `ref` novo; usar `form_input` nele e nos campos de stack e % Field Left (digitar com o teclado às vezes cai no campo errado).
- Se a aba do Chrome sair do grupo da sessão, criar de novo com `tabs_context_mcp` (createIfEmpty) e abrir o Trainer.
- O Trainer renumera as sessões quando entra uma nova. Achar a sessão pelo horário e pela configuração (cenário, heróis, stack), nunca pelo número. Sessões incompletas (menos de 100 mãos) ou sem o filtro de field left não entram.
- Depois de gravar, conferir que o número de linhas do drill no CSV é igual ao de blunders da sessão.

## Outras regras
- Responder em português, curto: resultado primeiro, sem recapitular o pedido. Poker em inglês quando for termo da aula ("deep", nunca "fundo").
- Dados do dono (torneios, resultados) ficam só nesta pasta; não entram no site nem em outros módulos.
- Antes de qualquer pergunta sobre o código do repo: `graphify query "<pergunta>"` (regra do projeto).
- Branch de trabalho: `claude/poker-trainer-error-analysis-92f7dd`. Commitar só quando o dono pedir.

## Padrão do "seta early" e "seta late" (sessões diárias, desde 10/12/2026)
Só configurar o painel, nunca iniciar. Sempre Instant, Unlimited, 1 mesa, Normal, RNG OFF, Timebank Off, todos os cenários e posições. Conferir lendo botões e inputs.
- **seta early:** Vanilla + Bounty (PF 50%), Early + Mid, **% Field Left 30–100** e **Tamanho do field mínimo 100** (o campo "0" de Tamanho do field; evita mão sem dado de field, ex.: NYS 93-H).
- **seta late:** Vanilla + Bounty (PF 50%), só Late, sem filtro de % Field Left e sem filtro de tamanho do field.
- O painel volta ao padrão ao recarregar; se a aba sair do grupo do Chrome, abrir aba nova (`tabs_context_mcp` com createIfEmpty) e refazer.
