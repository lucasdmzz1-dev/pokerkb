---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/exercicios
---

# Exercícios — Delayed C-Bet Turn OOP

> Módulo 19. Contexto, pergunta, correção e a regra extraída.

---

# Contexto

Stack: 40bb efetivos.
Spot: hero abre de posição inicial, BTN paga, flop check-check, hero age primeiro no turn. Pote no turn: 6,5bb (as aulas citam 6,5bb).
Fonte: as duas aulas e as Regras 1 a 19. Os boards e as mãos foram montados a partir das classes citadas nas aulas, com as cartas conferidas (sem carta repetida).

---

# Exercício 1 — Bluff de B100 em board seco

Board: Q♠ 7♦ 4♣ 3♥. Hero: K♠ J♠.
Pergunta: o que o hero faz no turn?
Correção: aposta **B100** (pote ou mais). O board é seco: o range de bluff tem pouca equity. O Kx bloqueia o valor do vilão, desbloqueia o Kx que ele dá check atrás, e o K♠ tem o naipe da dama do board. Regras 2, 4 e 5.

# Exercício 2 — Top set contra size alto

Board: Q♠ 7♦ 4♣ 3♥. Hero: Q♥ Q♣.
Pergunta: o que o hero faz no turn?
Correção: **check**. Com B100 a mão bloqueia tudo o que paga; é melhor deixar o vilão blefar e ganhar no river. Regra 13.

# Exercício 3 — Valor de B100

Board: Q♠ 7♦ 4♣ 3♥. Hero: A♥ Q♦.
Pergunta: o que o hero faz no turn?
Correção: aposta **B100**. AQ é um dos três melhores top pairs. Regra 3.

# Exercício 4 — Ax baixo sem draw

Board: Q♠ 7♦ 4♣ 3♥. Hero: A♦ 5♠.
Pergunta: o que o hero faz no turn?
Correção: **check**. O hero não tem blocker nem equity, e o Ax é o auto-fold do vilão. A mão vira candidata a bluff no river. Regras 5, 7 e 15.

# Exercício 5 — Bluff de B70

Board: Q♠ 9♦ 2♣ 8♠. Hero: K♠ J♠.
Pergunta: qual o size, se o hero apostar?
Correção: **B70**. O board tem flush draw e duas pontas no range. O K♠J♠ tem flush draw, gutshot (T) e overcards: bluff de equity direta. Regras 2, 7 e 8.

# Exercício 6 — Flush completo

Board: K♠ 8♠ 3♦ 2♠. Hero: K♥ Q♦.
Pergunta: qual o size?
Correção: **B40**. O flush está completo (três espadas no board). KQ é um dos melhores top pairs, e o size baixo aposta mais mãos e penaliza a parte média do vilão. Regras 9 e 10.

# Exercício 7 — Sequência de quatro cartas

Board: 7♥ 6♦ 5♣ 4♠. Hero: A♠ 7♦.
Pergunta: qual o size?
Correção: **B40**. O board tem quatro cartas de sequência. O vilão tem poucos dois pares, e o melhor top pair (7x) já aposta. Regras 9 e 11.

# Exercício 8 — Board dobrado

Board: Q♠ J♦ 5♣ Q♦. Hero: Q♥ 9♣.
Pergunta: qual o size?
Correção: **pote**. O turn dobrou a dama e o hero tem trinca de dama; todos os Qx apostam. Regra 12.

---

# Pendente

Sem exercícios de second pair dobrado, de river grande (10-10 depois de check no turn) e de Ax em board A-high conectado. Ver `06-Pendencias.md`.
