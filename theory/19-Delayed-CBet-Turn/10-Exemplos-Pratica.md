---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/exemplos-pratica
---

# Exemplos para a Prática — Delayed C-Bet Turn OOP

> Módulo 19. Tabelas prontas para o chat de Prática montar `app/src/data/pratNN.ts`, seguindo `docs/Pratica-Novo-Tema.md`. Não é regra: a regra está em `05-Regras-Consolidadas.md`.

---

# 1. Situação do treino

- Herói: abre de posição inicial (UTG, LJ, HJ ou CO), fora de posição.
- Vilão: BTN, pagou o open.
- Stack: 40bb efetivos. Pote no turn: 6,5bb.
- Ações até aqui: open, call, check-check no flop.
- Herói age primeiro no turn.
- A mão do herói tem de ser uma mão que ele abre dessa posição (`app/src/data/ranges.ts`, `abre`).

# 2. Ações do botão

| Ação | Quando |
|---|---|
| **Check** | second pair, Ax fraco em A-high conectado, top set contra size alto, mão sem blocker e sem equity |
| **B40** | flush completo ou sequência de quatro cartas |
| **B70** | board com muita equity direta |
| **B100** | board seco, pouca equity (pote; o all-in não entra a 40bb) |

As teclas e a ordem dos botões ficam para o chat de Prática. Frequência de cada tipo de board: não veio da aula (ver `06-Pendencias.md`, item 7). Se for preciso um sorteio, usar pesos iguais e avisar o dono.

# 3. Tipos de board e o que cada um ensina

O campo `tipo` do item é o nome legível; a Análise agrupa por esse texto.

| id do tipo | `tipo` (nome legível) | Board de exemplo (cartas da aula) | Size certo | Valor | Bluff | Check |
|---|---|---|---|---|---|---|
| seco-q | Q-high seco | Q-7-4-3 | B100 | AQ, KQ, QJ (QT é close) | Kx (KJ, KT, K9), de preferência do naipe do board | Qx fraco, Ax fraco, QQ (top set) |
| seco-a | A-high seco | A-7-2-3 | B100 | os melhores Ax | draws e mãos polares com blocker | Ax fraco |
| seco-k | K-high seco | K-7-2-3, K-7-5-2 | B100 | os melhores Kx | QJ, QT (blockers e overcards) | Kx fraco, 22-55, Ax sem naipe |
| seco-q8 | Q-high baixo | Q-4-8-3 | B100 | os melhores Qx | mãos polares | Qx fraco |
| a-k-q | Broadway A-K-Q | A-K-Q-4 | B100 | AJ, AT (A9 se o vilão for capado) | JTs e blockers com equity | A3 a A5 sem draw, A7, A8 |
| equity | Muita equity | Q-9-2-8 com flush draw; board de valete-dez com dois flush draws | B70 | todos os top pairs | só equity (flush draw, duas pontas, brocas) | second pair; Ax baixo sem draw |
| flush | Flush completo | monotone; terceira carta do naipe no turn | B40 | melhores top pairs ou melhor | só equity | mãos sem valor |
| seq4 | Sequência de quatro | 7-6-5-4, J-T-9-8, K-Q-T-9 | B40 | dois pares ou melhor (7x já aposta em 7-6-5-4) | equity (brocas, flush draw) | pares baixos |
| dobra-q | Dobra a dama | Q-J-5-Q | pote | todos os Qx | — | — |
| dobra-j | Dobra o valete | Q-J-5-J | pote | metade dos melhores Jx | — | os piores Jx |

> Os naipes dos boards das aulas não foram ditos. Para a Prática, escolher naipes que combinem com o tipo (seco = arco-íris; "equity" = dois flush draws; "flush" = três do naipe; etc.) e conferir carta a carta (`theory/CLAUDE.md`, "Exercícios e exemplos").

# 4. Mãos prontas (cartas conferidas)

Formato: `id`, `tipo`, `hero`, `certa`, `aceita?`, `classe`, `porque`. Boards completos, sem carta repetida.

| id | tipo | Board | Hero | certa | classe | porque |
|---|---|---|---|---|---|---|
| ex-01 | seco-q | Q♠ 7♦ 4♣ 3♥ | K♠ J♠ | B100 | bluff polar | kx bloqueia o valor do vilão e desbloqueia o kx do check atrás |
| ex-02 | seco-q | Q♠ 7♦ 4♣ 3♥ | Q♥ Q♣ | check | top set | bloqueia o que paga o size alto |
| ex-03 | seco-q | Q♠ 7♦ 4♣ 3♥ | A♥ Q♦ | B100 | valor | aq é um dos três melhores top pairs |
| ex-04 | seco-q | Q♠ 7♦ 4♣ 3♥ | A♦ 5♠ | check | ax sem draw | o ax é o auto-fold; guarda o bluff para o river |
| ex-05 | equity | Q♠ 9♦ 2♣ 8♠ | K♠ J♠ | B70 | bluff de equity | flush draw, gutshot e overcards |
| ex-06 | flush | K♠ 8♠ 3♦ 2♠ | K♥ Q♦ | B40 | valor | melhor top pair, o size baixo aposta mais mãos |
| ex-07 | seq4 | 7♥ 6♦ 5♣ 4♠ | A♠ 7♦ | B40 | valor | o vilão tem poucos dois pares, o 7x já aposta |
| ex-08 | dobra-q | Q♠ J♦ 5♣ Q♦ | Q♥ 9♣ | pote (B100) | valor | o turn dobrou a dama, todos os qx apostam |

# 5. Mãos que as aulas citam (só as cartas, sem naipe)

Usar como inspiração de classe; só entram na Prática quando os naipes forem definidos e conferidos.

| Aula | Board | Mão | Ação da aula |
|---|---|---|---|
| A | Q-7-4-3 | KT off | flop check; turn B100 (pote ou mais) |
| A | Q-7-4-3 | QQ (top set) | check no turn |
| A | Q-7-4-3 | AQ, KQ, QJ | B100 por valor |
| A | A-K-Q-4 | AJ, AT (A9 se capado) | B100 por valor |
| A | Q-J-5-Q | todos os Qx | pote |
| A | Q-J-5-J | metade dos melhores Jx | pote |
| A | board não dito | 10-10, 9-9, 8-8 (check no turn) | river grande (pote ou mais) |
| B | K-7-2-3 | QJ, QT | B100, blefe com blocker |
| B | A-high com dois flush draws | todos os Ax | B70 |
| B | A-high conectado | A6 | check |

# 6. Erros mais comuns que o dono apontou

- Conferir se a mão faz o que a classe diz (par, draw, blocker, backdoor) com o board completo.
- Não confundir "flush completo" com flush draw: flush completo é três do naipe no board (ver pendência 1).
- Não usar mão que o herói não abre dessa posição.
- Com stack de 40bb o all-in não entra como ação.

# 7. Relatório de dúvidas para o coach

Se a Prática escolher uma mão em que a regra ainda está em aberto (flush completo, flush draw com terceira carta, stack de 20bb, pote ou overbet), usar uma mão que **não dependa** da dúvida e listar a pendência no relatório. Ver `06-Pendencias.md`, itens 1 a 5.
