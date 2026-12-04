# Drills do Trainer: definição e desempenho

Os drills treinam os spots que mais custam EV (base: 1.577 mãos de early/mid e 567 de late até 30/11/2026). Cada dia, um pouco de mão em cada drill, junto com as sessões normais de early/mid e late. O desempenho de cada drill é anotado na tabela do fim deste arquivo.

Em todos: Tipo Vanilla + Bounty (Progressive Factor 50%), Dificuldade Normal (o Close Decisions só traz mãos com as duas melhores ações a até 0,05bb, então esconderia a maior parte dos seus erros), Modo RNG OFF, só o cenário descrito ligado. % Field Left mínimo 30% (a partir do E3; na rodada 2 vale para todos, receita em `retomada-trainer.md`; E1 e E2 foram jogados sem esse filtro e podem ter mãos de field curto). Velocidade Fast no E1 e E2; do próximo drill em diante, Instant (pedido do dono em 01/12/2026).

## Os 5 principais do early/mid (rotina diária)
E1, E2, E3, E4 e E5. A ordem olha o EV perdido e também a quantidade de blunders, porque uma mão pode puxar o EV de um drill inteiro (o J4o no MP com 92bb, em Mystery Bounty, vale −3,81bb sozinho). Dados do early/mid em 30/11/2026, com o filtro de stack do hero do painel:

| Drill | Blunders | EV perdido | EV sem a maior mão | Mediana por mão | Maior mão |
|---|---|---|---|---|---|
| E1 | 32 | 5,31 | 4,33 | 0,04 | 0,98 |
| E2 | 54 | 4,94 | 3,96 | 0,03 | 0,98 |
| E3 | 23 | 3,94 | 3,42 | 0,08 | 0,52 |
| E4 | 33 | 5,23 | 1,42 | 0,02 | 3,81 |
| E5 | 18 | 2,80 | 1,96 | 0,04 | 0,84 |
| E6 (reserva) | 19 | 1,93 | 1,66 | 0,09 | 0,27 |

E1, E2 e E3 aparecem forte nos dois critérios. O E4 tem muitas mãos erradas, mas quase todas baratas (sem o J4o, −1,42bb): é drill de calibrar range, não de perder EV. O E5 é o mais fraco dos cinco. Os drills de late (L1 e L2) ficam fora da rotina por enquanto.

## Definição dos drills

| ID | Fase | Cenário | Hero | Vilão | Stack do hero | Por quê (blunders, EV) |
|---|---|---|---|---|---|---|
| E1 | Early + Mid | Facing RFI (NAI + AI) | SB | LJ, HJ, CO, BTN | 0 a 450 | SB contra open (32, −5,31bb) |
| E2 | Early + Mid | Facing RFI (NAI) | BB, SB, BTN, CO | todos | 30 a 450 | defesa deep: fold e call demais (63, −5,72bb) |
| E3 | Early + Mid | Facing RFI (NAI + AI) | SB, BB, BTN | todos | 0 a 15 | defesa com stack curto (27, −4,83bb) |
| E4 | Early + Mid | RFI | MP, LJ, HJ, CO, BTN | todos | 30 a 450 | abrir e foldar errado (42, −5,52bb) |
| E5 | Early + Mid | Facing 3bet (NAI + AI) | todos | todos | 15 a 100 | call e fold depois do 3bet (18, −2,80bb) |
| E6 | Early + Mid | RFI | UTG a BTN e SB | todos | 0 a 15 | shove demais ao abrir (19, −1,93bb) |
| L1 | Late | Facing RFI (NAI + AI), Risk Premium Quiz | SB, BB | todos | 0 a 15 | blinds curtos no late (20, −1,80bb) |
| L2 | Late | RFI, Risk Premium Quiz | HJ, CO, BTN, SB | todos | 0 a 15 | shove demais no late (15, −0,61bb) |

O slider de stack é o stack do hero. Spots com vilão curto dando shove entram pelo toggle AI.

## Como registrar
- Depois do drill, me avise qual foi (ex.: "E2 feito"). Eu leio a sessão pelo Chrome, no mesmo método de sempre.
- A linha do desempenho vai na tabela abaixo.
- Os blunders do drill entram em `erros.csv` com `treino` = `drill_E2` (e assim por diante), separados de `early_mid` e `late`, para não bagunçar as taxas das sessões normais. O `analisar.py` mostra cada drill em uma seção própria.
- A leitura que interessa: a taxa de blunder por mão do drill cair com o tempo, e depois a taxa do mesmo spot nas sessões normais cair também.

## Desempenho por drill

| Data | Drill | Mãos | Precisão | Perfeito | Quase | Impreciso | Erro | Blunder | EV perdido (bb) | Obs. |
|---|---|---|---|---|---|---|---|---|---|---|
| 30/11/2026 | E1 | 100 | 72% | 65 | 7 | 0 | 8 | 20 | -2.01 (blunders -1.98) | 1o drill; SB vs LJ/HJ/CO/BTN, Normal |
| 30/11/2026 | E2 | 100 | 86% | 79 | 7 | 2 | 3 | 9 | -0.78 (blunders -0.80) | Defesa deep 30bb+, NAI, CO/BTN/SB/BB, Fast |
| 01/12/2026 | E3 | 100 | 71% | 70 | 1 | 1 | 3 | 25 | -7.77 (blunders -7.69) | 1a rodada; BTN/SB/BB, <=15bb, NAI+AI, Instant, % Field Left 30-100. Sessao 265. Sem a maior mao (A7s SB vs CO 15bb, -1.57): -6.12 |
| 01/12/2026 | E4 | 100 | 83% | 81 | 2 | 0 | 4 | 13 | -0.24 (blunders -0.22) | 1a rodada; RFI MP/LJ/HJ/CO/BTN, 30bb+, Instant, % Field Left 30-100. Sessao 267. 10 de 13 sao open demais (Ax off, suited baixos), todos baratos (max -0.02bb) |
| 01/12/2026 | E5 | 100 | 81% | 77 | 4 | 0 | 1 | 18 | -6.60 (blunders -6.54) | 1a rodada; Facing 3bet NAI+AI, todas as posicoes, 15-100bb, Instant, % Field Left 30-100. Sem a maior mao (22 HJ vs shove 15bb do CO, fold, -2.16): -4.38. Normal ter EV maior aqui: a diferenca entre as linhas e maior |
| 01/12/2026 | E1 (rodada 2) | 100 | 76% | 71 | 5 | 1 | 4 | 19 | -1.88 (blunders -1.87) | Sessao drill_E1-02; SB vs LJ/HJ/CO/BTN, Instant, % Field Left 30-100. Rodada 1: 20 blunders, 72%, -1.98. Quase igual (20 para 19). Call demais caiu (10 para 3); fold demais igual (7 para 8); subiu passivo (pagou onde devia subir/shove: 1 para 3) e agressao errada (0 para 2). Maior mao: JdTd shove 11.6bb vs LJ, devia pagar (-0.33) |
| 02/12/2026 | E2 (rodada 2) | 100 | 77% | 74 | 3 | 1 | 3 | 19 | -0.95 (blunders -0.88) | Sessao drill_E2-02; defesa deep 30bb+, NAI, CO/BTN/SB/BB, Instant, % Field Left 30-100. Rodada 1: 9 blunders, 86%, -0.78. Piorou em quantidade (9 para 19) e pouco em EV (-0.70 para -0.88); todos baratos (maior -0.22, A4o CO vs LJ fold). Fold demais subiu (3 para 11): foldou mao que devia pagar (suited conectado e Kx suited, 5 cada); 12 de 19 com 50bb+ de stack efetivo |
| 02/12/2026 | E3 (rodada 2) | 100 | 85% | 83 | 2 | 0 | 3 | 12 | -3.72 (blunders -3.66) | Sessao drill_E3-02; defesa curta <=15bb, BTN/SB/BB, NAI+AI, Instant, % Field Left 30-100. Rodada 1: 25 blunders, 71%, -7.77 (-7.69). Melhorou muito (25 para 12, EV pela metade). Fold demais 12 para 7, call demais 9 para 4. Maior mao: J9o SB 12.5bb vs shove 6bb do BTN, devia shovar (-0.90); sem ela -2.76. SB e BB com 6 cada |
| 02/12/2026 | E4 (rodada 2) | 100 | 82% | 82 | 0 | 0 | 5 | 13 | -2.00 (blunders -2.00) | Sessao drill_E4-02; RFI MP/LJ/HJ/CO/BTN, 30bb+, Instant, % Field Left 30-100. Rodada 1: 13 blunders, 83%, -0.24. Mesma quantidade (13), EV muito maior: duas maos pesaram (33 no HJ foldado, -0.88; K4o no BTN foldado, -0.60), sem elas -0.52. O erro virou fold demais (3 para 8: mao que devia abrir e foldou); open demais caiu de 10 para 5 |
| 02/12/2026 | E5 (rodada 2) | 100 | 84% | 80 | 4 | 0 | 1 | 15 | -3.63 (blunders -3.54) | Sessao drill_E5-02; Facing 3bet NAI+AI, todas as posicoes, 15-100bb, Instant, % Field Left 30-100. Rodada 1: 18 blunders, 81%, -6.60. Melhorou (18 para 15; EV quase pela metade). Fold demais 10 para 11 (mao que devia pagar: suited conectado 6); call demais 6 para 4. Maior mao: K2s HJ 28bb foldou contra shove de 12bb do BB (-1.23); sem ela -2.31. BTN como hero com 4 blunders |
| 03/12/2026 | E1 (rodada 3) | 100 | 84% | 79 | 5 | 0 | 1 | 15 | -1.74 (blunders -1.71) | Sessao drill_E1-03; SB vs LJ/HJ/CO/BTN, Instant, % Field Left 30-100. Rodadas anteriores: 20 (72%, -1.98), 19 (76%, -1.87). Melhor precisao dos tres. O erro virou fold demais (7, depois 8, agora 12 de 15); call demais 10, 3, agora 1. 4 foldes foram contra shove (KdJc 10bb vs LJ, 8d7s vs shove 2bb, Ad5d 14bb vs 16bb, 8s3s vs 4bb). Maior mao: Ad5d SB 14bb foldou contra shove de 16bb do BTN, devia pagar (-0.63); sem ela -1.08 |
| 03/12/2026 | E2 (rodada 3) | 100 | 86% | 79 | 7 | 1 | 3 | 10 | -1.04 (blunders -0.99) | Sessao drill_E2-03; defesa deep 30bb+, NAI, CO/BTN/SB/BB, Instant, % Field Left 30-100. Rodadas anteriores: 9 blunders (86%, -0.70) e 19 (77%, -0.88). Quantidade e precisao voltaram ao nivel da rodada 1 (10, 86%). Fold demais 6 (era 11 na rodada 2); 2 call demais e 2 subidas erradas (K7s CO e A3o SB, 3bet onde devia foldar), todos baratos. Uma mao pesa 80% do EV: Th3h SB 33bb foldou contra open do BTN, devia pagar (-0.79); sem ela -0.20. Indicio, nao conclusao (menos de 5 por spot) |
| 03/12/2026 | E3 (rodada 3) | 100 | 85% | 83 | 2 | 0 | 0 | 15 | -2.75 (blunders -2.75) | Sessao drill_E3-03; defesa curta <=15bb, BTN/SB/BB, NAI+AI, Instant, % Field Left 30-100. Rodadas anteriores: 25 blunders (71%, -7.69) e 12 (85%, -3.66). EV caiu de novo (-7.69, -3.66, -2.75), blunders subiram um pouco (12 para 15) mas todos baratos (maior K6s BTN 9bb foldou contra shove de 9bb do HJ, -0.57; sem ela -2.18). Fold demais 8, call demais 4, shove demais 3. BTN 7 e BB 6 |
| 03/12/2026 | E4 (rodada 3) | 100 | 90% | 90 | 0 | 0 | 2 | 8 | -0.19 (blunders -0.19) | Sessao drill_E4-03 (sessao 286); RFI MP/LJ/HJ/CO/BTN, 30bb+, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100 (1a sessao com o filtro extra). Rodadas anteriores: 13 blunders (83%, -0.22) e 13 (82%, -2.00). Melhor rodada: 8 blunders, EV minimo, todos baratos (maior Qc4c HJ foldou, -0.06). Fold demais 4, open demais 4 |
| 03/12/2026 | E5 (rodada 3) | 100 | 76% | 73 | 3 | 0 | 3 | 21 | -5.65 (blunders -5.48) | Sessao drill_E5-03 (sessao 287); Facing 3bet NAI+AI, todas as posicoes, 15-100bb, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 18 blunders (81%, -6.54) e 15 (84%, -3.54). Pior em quantidade (21) e precisao (76%). Fold demais 14 de 21 (era 10 e 11). 5 foldes foram contra shove e pesam 3.87bb: A6o BTN 31bb vs shove 15bb do SB (-1.30), A9s BTN vs shove 46bb do BB (-0.98), A4o HJ vs shove 12bb do BB (-0.80), A9o BTN vs shove 28bb do SB (-0.79), 9d6d CO (-0.11). Sem a maior mao: -4.18. Mao com A foldada contra shove e o padrao da sessao. Normal ter EV maior aqui: a diferenca entre as linhas e maior |
| 04/12/2026 | E1 (rodada 4) | 100 | 79% | 70 | 9 | 1 | 3 | 17 | -1.86 (blunders -1.79) | Sessao drill_E1-04 (sessao 291); SB vs LJ/HJ/CO/BTN, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 20 (72%, -1.98), 19 (76%, -1.87), 15 (84%, -1.74). Voltou um pouco (15 para 17), EV igual (-1.7 a -1.9 nas quatro rodadas). Fold demais 9, call demais 5, shove demais 2. 4 foldes contra shove de 17-18bb com mao que devia pagar (KTo, 84s, Ah2h, KcTh). Maior mao: KcTh SB 12bb foldou contra shove de 17bb do BTN, devia pagar (-0.50); sem ela -1.29 |
| 04/12/2026 | E2 (rodada 4) | 100 | 79% | 76 | 3 | 0 | 7 | 14 | -1.21 (blunders -1.13) | Sessao drill_E2-04 (sessao 292); defesa deep 30bb+, NAI, CO/BTN/SB/BB, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 9 blunders (86%, -0.70), 19 (77%, -0.88), 10 (86%, -0.99). Subiu de novo em quantidade (10 para 14) e em erros (7, o maior ate agora). Fold demais 8, call demais 3, mais 3 de agressao (3bet/raise errado). Uma mao pesa 44% do EV: AcKc SB 56bb pagou o open do BTN, devia subir (-0.50); sem ela -0.63. Segunda: 22 BTN foldou contra open do MP, devia pagar (-0.21) |
| 04/12/2026 | E3 (rodada 4) | 100 | 87% | 86 | 1 | 0 | 3 | 10 | -1.98 (blunders -1.95) | Sessao drill_E3-04 (sessao 293); defesa curta <=15bb, BTN/SB/BB, NAI+AI, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 25 blunders (71%, -7.69), 12 (85%, -3.66), 15 (85%, -2.75). Melhor rodada do E3: 10 blunders, EV caiu de novo (-7.69, -3.66, -2.75, -1.95). Fold demais 8 de 10, call demais 2. SB 4 e BB 4. Maior mao: QTo SB 12.5bb foldou contra shove de 14bb do BTN, devia pagar (-0.59); depois 66 BTN 5.5bb foldou contra shove de 12bb do LJ (-0.46) e QJo SB 15bb foldou contra open do CO, devia subir/shove (-0.45) |
| 04/12/2026 | E4 (rodada 4) | 100 | 87% | 87 | 0 | 0 | 4 | 9 | -0.57 (blunders -0.57) | Sessao drill_E4-04 (sessao 294); RFI MP/LJ/HJ/CO/BTN, 30bb+, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 13 blunders (83%, -0.22), 13 (82%, -2.00), 8 (90%, -0.19). Fold demais 6, open demais 3, todos baratos (maior Jc3c CO foldou, -0.21). 4 dos 6 foldes sao Kx suited (K6s, K3s, K4s, K5s): indicio, nao conclusao (menos de 5) |
| 04/12/2026 | E5 (rodada 4) | 100 | 82% | 79 | 3 | 0 | 3 | 15 | -3.72 (blunders -3.65) | Sessao drill_E5-04 (sessao 295); Facing 3bet NAI+AI, todas as posicoes, 15-100bb, Instant, % Field Left 30-100, Field Left min 30, Tamanho do field min 100. Rodadas anteriores: 18 blunders (81%, -6.54), 15 (84%, -3.54), 21 (76%, -5.48). Voltou a 15 blunders e EV perto da rodada 2. Fold demais 7, call demais 5, 4bet demais 2, passivo 1. Maior mao: A2o BTN 42bb foldou contra shove de 13bb do SB, devia pagar (-1.41); sem ela -2.24. Folds contra shove de 8-18bb com A2o, A8o, JTo e Q4s somam 2.74bb. Normal ter EV maior aqui: a diferenca entre as linhas e maior |
