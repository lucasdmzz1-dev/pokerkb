---
tags:
  - modulo/19-delayed-cbet-turn
  - spot/srp
  - posicao/oop
  - street/turn
  - tipo/guideline
---

# Guideline — Delayed C-Bet Turn OOP

> Módulo 19 — Delayed C-Bet Turn OOP

---

# Contexto

Stack: 40bb efetivos.
Spot: hero abre de posição inicial, BTN paga, flop check-check, hero age primeiro no turn.
Posição: hero fora de posição.
Street: turn.
Fonte: guideline lido no fim da aula "Delayed C-Bet OOP" e repetido na aula Titanium, mais a fala do instrutor.

---

# Como ler

- O board que importa é o **do turn** (flop mais a carta do turn).
- O size sai da **equity do range de bluff**. Ao escolher o size, o grupo de mãos de valor já está decidido.
- "Top pair" é sempre o top pair do board. "Três melhores top pairs" são os três melhores kickers dele (exemplo: em Q♠ 7♦ 4♣ 3♥, QA, QK e QJ; ver `05-Regras-Consolidadas.md`, Regra 3).
- Quanto mais o vilão joga o range de check do flop de forma capada, mais top pairs o hero pode apostar. Contra regular que conhece o spot, guardar algumas damas no check.
- No river não há guideline: o instrutor diz que o river se joga spot a spot. O módulo só registra o que a aula disse sobre ele.

---

# Os três sizes

| Size | Quando | Mãos de valor | Mãos de bluff |
|---|---|---|---|
| **B100** (pote, ou mais) | O range de bluff tem **pouca equity**: board seco, sem duas pontas, poucos flush draws | Os **três melhores top pairs** ou melhor | Equity (flush draw, brocas) e **parte polar** com blockers e equity contra o calling range |
| **B70** | O range de bluff tem **muita equity**: muitas duas pontas, flush draws, brocas | **Todos os top pairs** (os mais fracos ficam em frequência de check) ou melhor | **Só equity direta**: não precisa de parte polar |
| **B40** | **Duas exceções:** o flush está completo, ou o board tem **quatro cartas de sequência** (uma carta fecha) | Flush completo: os **melhores top pairs** ou melhor. Sequência de quatro: **dois pares** ou melhor | Só equity (brocas, duas pontas, flush draw) |

Regras gerais do size:

- Quanto **maior** o size, **menor** o grupo de mãos que aposta por valor, porque o vilão folda mais.
- O instrutor joga overbet em parte dos spots, mas o guideline é pote. Quanto mais capado o vilão, mais alto o size.
- Size pequeno com range de pouca equity desprotege o range de check (a aula A alerta contra size único e splits demais).

---

# B100: board seco, pouca equity

Exemplos de board (turn incluído; a aula só dá as cartas, os naipes ficam para a Prática, ver `10-Exemplos-Pratica.md`): Q-7-4-3, A-7-2-3, Q-4-8-3, K-7-2-3, K-7-5-2, A-K-Q-4.

**Valor:** os três melhores top pairs ou melhor. Em A-K-Q-4, os Ax mais altos (AJ, AT e, contra range capado, A9).

**Bluff:**

1. Equity: flush draw e brocas.
2. Parte polar. A mão polar precisa de **dois ingredientes**:
   - **Blocker** das mãos que pagam (os melhores top pairs do vilão) e **sem Ax** quando o Ax é o auto-fold que se quer fazer foldar.
   - **Equity** contra o calling range (overcards, uma broca, o naipe do board para o river).

Mãos polares citadas nos exemplos:

- Q-7-4-3: KJ, KT e K9, de preferência com o naipe do board (bloqueia o flush no river e desbloqueia o Kx que dá check atrás).
- K-7-2-3: QJ e QT (bloqueiam os melhores top pairs e têm equity de duas overcards).
- Se o vilão quase nunca tem dama: T9, J9 e 98 passam a ser blefes (inferência do instrutor, ajuste de perfil).
- Mãos sem equity e sem blocker (como A3 a A5 em A-K-Q-4) ficam em check, para o river.

---

# B70: muita equity

Exemplos de board (só as cartas; naipes na Prática): Q-9-2-8 com flush draw, A-9-8 (turn qualquer), board de valete-dez com dois flush draws, K-T-6 com combos de duas pontas.

**Valor:** todos os top pairs. Os piores (kicker fraco) ficam em frequência de check. Second pair fora de posição quase nunca aposta, em especial em board carregado.

**Bluff:** só equity direta (flush draw, duas pontas, brocas). Não precisa de parte polar, porque os draws já dão frequência suficiente. Mão sem equity (A3, A4, A5 sem draw) não blefa o turn.

**Regra prática do instrutor:** duas pontas é o que muda o size. Broca não é equity boa; duas pontas e flush draw são. Com um combo off de duas pontas no range já se vai para o B70 (em A-8-4 só com combos de broca, B100; em A-9-8, B70).

---

# B40: flush completo

Exemplos: board monotone, ou a terceira carta do naipe no turn.

**Valor:** os melhores top pairs ou melhor (flush, trinca, dois pares).

**Bluff:** equity (flush draws que sobram, brocas, duas pontas).

**Por que B40:** com o size baixo mais mãos apostam e o vilão não folda a parte média (par fraco, Ax). O B40 aposta o maior número de mãos para penalizar o range médio dele.

**Ajuste do instrutor:** contra um vilão muito capado, o B70 aguenta valor com A-Q e A-K, mas passa a fazer foldar Ax e Xx e deixa de ser o size certo para valor.

---

# B40: sequência de quatro cartas

Exemplos: J-T-9-8, 7-6-5-4, K-Q-T-9.

**Valor:** dois pares ou melhor. Em board como 7-6-5-4, onde o vilão não tem muitos dois pares, o melhor top pair (7x) já basta.

**Bluff:** equity direta (brocas, duas pontas, flush draw).

**Atenção:** em K-Q-T-9 o hero não aposta sempre qualquer T9, mas dois pares ainda aposta bastante por causa do B40.

---

# Board dobrado (o turn faz par com o flop)

Exemplo: Q♠ J♦ 5♣ e o turn é Q ou J.

| Turn | Size | Valor |
|---|---|---|
| Dobra a carta do **top pair** (Q-J-5-Q) | **Pote** | **Todos os Qx** |
| Dobra o **second pair** (Q-J-5-J) | **Pote** (ou mais) | **Metade** dos melhores Jx |

Em boards dobrados o instrutor usa pote como regra (Titanium). Em A-A-x o hero aposta os melhores Ax; as demais mãos de valor vão para o river.

---

# Cuidados

- **Top set e overpair forte contra size alto:** dama-dama em Q-7-4-3 dá check no turn. Com o size alto, ela bloqueia tudo o que paga. É melhor deixar o vilão blefar.
- **Ax em board A-high conectado:** não apostar todos os Ax. O Ax fraco (A6) é check. Eles ficam para check-call.
- **Second pair e mãos médias:** dão check. O check protege o range, e o range de check forte cobra no river (valor e blefe).

---

# Defesa depois do check

Quando o hero dá check no turn e o vilão aposta:

- Defende com mãos que bloqueiam o valor do vilão (QJ, K-Q e Q-T nos boards de dama).
- Mãos de second pair e Ax fraco viram check-call.
- As mãos sem valor viram check-fold no turn e candidatas a blefe no river.
- Em board com flush draw e o vilão apostando, a dama de naipe do board é ruim para pagar (ver `06-Pendencias.md`, item sobre defesa).

---

# Stack curto

Com menos de 40bb efetivos o pote não cabe em duas streets. O instrutor diz que, a 20bb, o size alto vira algo próximo de 2/3 do pote em vez de pote, e o all-in entra no lugar do overbet. As frequências de cada size a 20bb não vieram da aula; ver `06-Pendencias.md`.
