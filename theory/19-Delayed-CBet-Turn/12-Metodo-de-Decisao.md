---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/metodo
---

# Método de decisão — Delayed C-Bet Turn OOP

> Módulo 19. O raciocínio das aulas em passos, para decidir qualquer mão e para **criar exercícios novos** de acordo com o guideline. Tudo vem das aulas A e B, do guideline oficial (conferido em 08/12/2026 com o texto do dono: B100, B70, B40 de flush e B40 de sequência batem com os Passos 2 e 3), da correção do dono (A-03) e do `05-Regras-Consolidadas.md`. O que é inferência está marcado.

---

# Ideia central em uma frase

O **size** sai da equity do range de bluff; o **tamanho do size** decide quantas mãos de valor apostam; as mãos sem valor que apostam são as que têm **equity** (e, no B100, também **blockers**); todo o resto fica no **check**, para defender o range e blefar no river.

# Passo 0 — Quem é o vilão

O BTN deu check atrás no flop. O range dele é de **mãos médias e give-ups**: pouco top pair forte (os Qx fortes apostam no flop), muitos Ax e pares baixos. Por isso o hero ataca o Ax e o par médio com blefe e cobra do par médio com valor.

# Passo 1 — Classificar o board do turn (flop mais turn)

Faça nesta ordem. O primeiro "sim" decide.

| # | Pergunta | Se sim |
|---|---|---|
| 1 | Há três cartas do mesmo naipe no board (monotone, ou a terceira no turn)? Definição do dono, 08/12/2026. | **B40** (flush) |
| 2 | Há quatro cartas de sequência, de modo que **uma carta** fecha a sequência? Só conectado não vale. | **B40** (sequência) |
| 3 | O turn faz par com uma carta do flop? | **Pote** (board dobrado). Ver Passo 5. Se também há três do naipe, ver pendência 15. |
| 4 | O range de bluff tem **muita equity**? (várias duas pontas, flush draw, brocas combinadas) | **B70** |
| 5 | Senão (board seco, só brocas) | **B100** (pote ou mais) |

Como medir a equity (Passo 4 e 5):

- **Duas pontas e flush draw contam.** Broca (gutshot) **não conta** como equity boa.
- **Dois flush draws no board** sozinhos já são muita equity, **exceto** se o board for desconectado e só tiver brocas (aí é pote).
- **Combos off de duas pontas** puxam para o B70. Uma duas pontas só (como o 10-9) não basta.
- Exemplos da aula: A-9-8 é B70; A-8-4 só com combos de broca é B100; Q-7-4-3, K-7-2-3, K-7-5-2, A-K-Q-4 e J-4-5-2 são B100; T-J-8 com flush draws é B70.

# Passo 2 — Quais mãos apostam por valor

O grupo encolhe quando o size cresce, porque o vilão folda mais.

| Size | Valor |
|---|---|
| **B100** | os **três melhores top pairs** ou melhor |
| **B70** | a **grande maior parte** dos top pairs, deixando os piores em frequência de check, ou melhor. Segundo par quase nunca aposta. Em A-high conectado, não apostar todo Ax. |
| **B40 flush** | os **melhores top pairs** ou melhor |
| **B40 sequência** | **dois pares** ou melhor (em boards como 7-6-5-4, o 7x já aposta) |
| **Pote em board dobrado** | ver Passo 5 |

**Como achar "os três melhores top pairs":**

1. O top pair é o par com a **maior carta do board**.
2. Liste os kickers possíveis em ordem, **sem contar as cartas que já estão no board**.
3. Os três primeiros são os três melhores.

Exemplos: em Q-7-4-3 são A-Q, K-Q e Q-J (Q-T é close). Em K-7-5-2 são A-K, K-Q e K-J. Em 5-4-5-J (turn J) são A-J, K-J e Q-J. Em A-K-Q-4 o top pair é de Ás e os kickers K e Q estão no board, então são A-J, A-T e A-9 (A-9 só se o vilão for capado).

**Ajustes de perfil (aula A):**

- Vilão capado ou recreativo: entram mais top pairs. Contra capado total, todas as damas apostam.
- Regular que conhece o spot: guardar alguns top pairs no check.

# Passo 3 — Quais mãos blefam

## No B70 e no B40: só equity

- Flush draw, duas pontas, brocas com overcards.
- Mão sem equity (A3, A4, A5 sem draw; K2, K4 de outro naipe) **não blefa o turn**: vira check-fold e candidata a blefe de river.
- Não precisa de parte polar, porque os draws já dão frequência suficiente.

## No B100: equity mais parte polar

A mão **polar** é a que não tem equity de draw mas tem estas três coisas:

1. **Não é a mão que o vilão deve foldar.** O alvo do bluff é o **Ax** do vilão (o auto-fold). Quem tem Ax na mão bloqueia o que queremos que folde.
2. **Bloqueia os melhores top pairs do vilão** (as mãos que pagam).
3. Tem **alguma equity** contra o calling range: overcards, uma broca, o naipe do board para o river.

Exemplos das aulas: Q-7-4-3 com K-J, K-T, K-9 e K-10 de preferência do naipe do board; K-7-2-3 com Q-J e Q-T; A-9-8... não polar (B70). Se o vilão quase nunca tem dama, T-9, J-9 e 9-8 também blefam (ajuste de perfil).

**Mãos com showdown não blefam.** A-T e A-J que já ganham do range de check dele ficam no valor ou no check, não no bluff.

> Dúvida aberta (pendência 14): a aula diz que o Kx "desbloqueia" o check atrás do vilão, mas quem tem K bloqueia Kx. Para criar exercício novo, usar mãos polares que **não dependem** dessa dúvida (por exemplo, Q-J em K-7-5-2, que bloqueia o K-Q e não é Ax).

# Passo 4 — O que fica no check

| Mão | Por quê |
|---|---|
| **Top set / overpair forte contra B100** (QQ em Q-7-4-3) | Bloqueia tudo o que paga. Melhor deixar o vilão blefar. |
| **Top pair fora do grupo do size** (J-T em 5-4-5-J com B100, K-T em K-7-5-2) | O vilão folda os piores e paga com melhor. Guarda para check-call. |
| **Segundo par e pares médios** | OOP quase nunca aposta; o check protege o range. |
| **Ax fraco em A-high conectado** (A6) | Fica para check-call. |
| **Mão sem equity e sem blocker** (A7 em A-K-Q-4, A3 a A5 em A-K-Q-4) | Vira check; vira blefe de river. |
| **Mão que bloqueia o valor com size alto sem equity** | Check. |

O range de check forte é o que **cobra no river** (valor e blefe), e é por isso que o hero não aposta tudo.

# Passo 5 — Board dobrado (o turn faz par)

- Dobra o **top pair** (Q-J-5-Q): **pote**, todas as damas apostam. Para o valete, só os dois melhores.
- Dobra o **segundo par** (Q-J-5-J): **pote ou mais**, metade dos melhores Jx.
- Dobra o **par baixo** (2-8-4-4): o board continua seco, o size é o mais alto (B100 ou overbet).
- A-A-x: os melhores Ax apostam; o resto vai para o river.

Por que pote: nesses boards o vilão tem pouca mão para pagar (a maior parte dos Qx e Jx ele apostou no flop). Por isso as mãos de valor apostam grande para extrair do que sobra e o hero aposta menos mãos.

# Passo 6 — River (sem guideline)

O river é spot a spot. As aulas só dizem: mão que virou valor absoluto aposta pote ou mais (10-10 depois de check no turn); blefe de river é a mão que desistiu do turn, com blocker e sem naipe do board em jogo; se o vilão nunca folda, não blefar.

# Passo 7 — Stack curto

A 20bb o size alto vira ~2/3 do pote em vez de pote, e o all-in entra no lugar do overbet.

---

# Prova: o método bate com as 10 mãos da aula A

| Mão | Board | Classe (passo) | Grupo | Resultado do método | Aula |
|---|---|---|---|---|---|
| A-01 K♠T♥ | Q-7-4-3 | B100 (5) | polar (sem Ax, bloqueia o K-Q, overcards) | B100 bluff | B100 |
| A-02 A♦7♠ | A-K-Q-4 | B100 (5) | top pair fora dos três melhores (A-J, A-T, A-9) | check | check |
| A-03 J♣T♦ | 5-4-5-J | B100 (5) | top pair fora dos três melhores (A-J, K-J, Q-J) | check | check |
| A-04 K♥J♣ | Q-3-3-5 | B100 (5) | polar (overcards, bloqueia K-Q e Q-J) | B100 bluff | B100 |
| A-05 A♦J♣ | J-Q-5-Q | pote (3) | dois melhores Jx: A-J é o melhor | pote | pote |
| A-06 K♠J♠ | J-4-5-2 | B100 (5) | K-J está entre os três melhores top pairs | B100 valor | sem correção |
| A-07 J♣T♠ | T-6-7-K, monotone no flop | B40 (1) | segundo par | check | check |
| A-08 A♠T♥ | J-3-A-T, monotone no flop | B40 (1) | dois pares | B40 | B40 |
| A-09 A♦J♠ | J-K-4-J | pote (3) | melhor Jx (trinca com kicker A) | pote | pote |
| A-10 K♥J♦ | 2-8-4-4 | pote/B100 (3, 5) | polar (sem Ax, overcards) | B100+ bluff | overbet |

O método dá o mesmo resultado em todas. O A-06 é a única em que a aula não corrigiu.

---

# Como montar um exercício novo

1. Escolha o **tipo de board** (Passo 1) e monte as quatro cartas com naipes. Confira: sem carta repetida, naipes coerentes com o tipo (seco = arco-íris, dois flush draws, três do naipe).
2. Escolha a **classe** da mão:
   - **valor** (dentro do grupo do size);
   - **valor na borda** (o primeiro fora do grupo, que deve ser check);
   - **bluff de equity** (draw);
   - **bluff polar** (só B100);
   - **check forte** (top set contra B100);
   - **check fraco** (segundo par, Ax fraco em A-high conectado);
   - **sem equity e sem blocker** (check).
3. Pegue a mão que cumpre a classe. Verifique a classe com o board completo (par, draw, blocker). Ver erros comuns em `theory/CLAUDE.md`.
4. A resposta (`certa`) sai do Passo 1 (size) mais o Passo 2 a 4 (apostar ou check).
5. Para a Prática, o hero tem de ser uma mão que ele abre dessa posição (`app/src/data/ranges.ts`).

# Exercícios novos gerados pelo método

Estes exercícios **não vieram das aulas**: foram gerados pelas regras acima. Stack 40bb, pote 6,5bb, hero OOP abre, BTN paga, flop check-check. Cartas conferidas.

| id | Board | Hero | certa | classe | porque |
|---|---|---|---|---|---|
| n-01 | K♠ 7♦ 5♣ 2♥ | A♠ K♥ | B100 | valor | A-K é o melhor top pair |
| n-02 | K♠ 7♦ 5♣ 2♥ | K♦ T♥ | check | top pair na borda | os três melhores são A-K, K-Q e K-J; K-T fica de fora |
| n-03 | K♠ 7♦ 5♣ 2♥ | Q♦ J♦ | B100 | bluff polar | não é Ax, bloqueia K-Q, duas overcards |
| n-04 | K♠ 7♦ 5♣ 2♥ | A♦ 4♣ | B100 | bluff de equity | broca (3) é uma das poucas equities do board |
| n-05 | A♠ 9♦ 8♣ 2♥ | A♥ Q♠ | B70 | valor | board com muita equity, todos os top pairs bons |
| n-06 | A♠ 9♦ 8♣ 2♥ | A♦ 6♣ | check | Ax fraco | A-high conectado: Ax fraco fica para check-call |
| n-07 | A♠ 9♦ 8♣ 2♥ | T♣ 7♣ | B70 | bluff de equity | duas pontas direta (6 e J), sem showdown |
| n-08 | K♠ 8♠ 3♦ 2♠ | A♠ J♦ | B40 | bluff de equity | flush completo no board, flush draw do naipe do board |
| n-09 | 7♥ 6♦ 5♣ 4♠ | 9♣ 8♣ | B40 | valor | sequência feita, melhor que dois pares |
| n-10 | Q♠ J♦ 5♣ J♣ | A♥ J♥ | pote | valor | dobrou o segundo par, melhor Jx (trinca com kicker A) |
| n-11 | Q♠ J♦ 5♣ J♣ | J♥ 6♥ | check | valor na borda | metade pior dos Jx |

> n-05 a n-07: A-9-8 e a pergunta "duas pontas" vêm da aula B (A-9-8 é B70). Os exercícios n-04 e n-08 usam o mesmo tipo de mão que a aula cita (A-4 em K-7-5-2; flush draw que sobra no B40). Se algum for duvidoso, tratar como inferência e conferir com o coach.
