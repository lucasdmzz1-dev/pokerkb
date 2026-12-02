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
