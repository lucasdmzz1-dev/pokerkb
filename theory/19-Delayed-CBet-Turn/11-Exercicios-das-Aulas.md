---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/exercicios-das-aulas
---

# Exercícios das aulas — Delayed C-Bet Turn OOP

> Módulo 19. As mãos que o instrutor passou nas duas aulas (enquete "joga igual ou diferente" e perguntas de size), transcritas para a Prática. Diferente do `04-Exercicios.md` (montado por nós), aqui estão as mãos **das aulas**.

---

# Como ler

Nas aulas as mãos aparecem no replayer. A fala quase nunca diz o board, e a transcrição erra cartas ("Ice" é Ás, mas "Hey" é Rei; "Tani/Thane" é turn, "Heaver" é river). As mãos da aula A foram conferidas com os prints do replayer (08/12/2026), e as cartas abaixo vêm dos prints. O replayer usa quatro cores: azul = ouros (♦), vermelho = copas (♥), verde = paus (♣), cinza = espadas (♠). Os stacks reais dos prints variam (24 a 74bb); na Prática usar 40bb.

Cada mão tem um **status**: **pronta** (resposta clara, cartas conferidas) ou **incompleta** (falta carta ou correção). Dúvidas em `06-Pendencias.md`, item 13.

Contexto de todas: 40bb efetivos, hero abre OOP, BTN paga, flop check-check, hero age primeiro no turn. Ações possíveis: check, B40, B70, B100 (pote ou mais).

---

# Aula A — "Delayed C-Bet OOP" (10 mãos com print)

Formato da aula: o instrutor mostrou a mão jogada por um aluno e todos respondiam "joga igual" ou "joga diferente" (e o que mudaria). A correção veio depois.

## A-01 — K♠ T♥ (EP vs BTN, 29bb)

- Board: 7♦ Q♥ 4♣ no flop, turn 3♥ (7♦ Q♥ 4♣ 3♥). Pote 6,5bb.
- Flop: check-check. Linha do aluno: check no turn, vilão aposta, fold.
- Resposta da aula: flop **check** (sem o naipe do board em duas cartas: a mão off). Turn **B100**: bluff polar, Kx bloqueia o valor do vilão e desbloqueia o Kx dele; melhor ainda com o naipe do board (copas).
- Regras 2, 4, 5. Status: **pronta**.

## A-02 — A♦ 7♠ (CO vs BTN, 34bb)

- Board: A♠ K♦ Q♥ no flop, turn 4♥. Pote 6,46bb.
- Flop: check-check. Linha do aluno: check no turn, vilão dá overbet, call; river check, vilão aposta, call.
- Resposta da aula: A-K-Q-4, bluff com pouca equity, então B100 e valor só nos três melhores top pairs (AJ, AT e, se o vilão estiver capado, A9). O A7 não está nesse grupo: **check** no turn.
- Por que entra: o board seco não dá duas pontas ao range de bluff (pouca equity), então o size é alto e o valor fica restrito (AQ, KQ, QJ). Para o B100 funcionar o range precisa de bluffs polares: mão sem Ax (o Ax é o alvo), sem showdown, com blockers dos melhores top pairs do vilão e equity de overcards. K-J, K-T e K-9 cumprem isso. Por que não check: sem o bluff polar o B100 fica só de valor e o vilão fecha o spot. Atenção: a aula diz que o Kx "desbloqueia" o check atrás do vilão, mas quem tem K na mão bloqueia Kx (pendência 14).
- Por que entra (ou não): A-K-Q-4 não tem duas pontas nem flush draw que ajude (pouca equity), então B100, e o B100 restringe o valor aos três melhores top pairs (AJ, AT, A9 se capado). O A7 é top pair com kicker fraco: o vilão folda os piores e paga com os melhores, e a mão não tem equity nem blocker. Além disso, A7 é Ax, o alvo que queremos fazer foldar com outras mãos.
- Status: **pronta**.

## A-03 — J♣ T♦ (MP, 39,5bb)

- Board: 5♠ 4♦ 5♥ no flop, turn J♠. Pote 6,25bb.
- Flop: check-check. Linha do aluno: aposta 2/3 no turn, vilão folda.
- Resposta (correção do dono, 08/12/2026): **check**. Board baixo e pareado, só brocas: pouca equity, então o size seria B100, e o B100 só aposta os **três melhores top pairs** (A-J, K-J, Q-J). J-T é top pair, mas não está entre os três melhores, então fica no check. A fala da aula sobre J-T estava truncada na transcrição; vale a correção do dono (prioridade 1 em `theory/CLAUDE.md`).
- Por que não bluff: J-T tem showdown, não é Ax nem mão polar. Por que check: guarda o top pair para o check-call.
- Regra 3. Status: **pronta**.

## A-04 — K♥ J♣ (EP, 74,5bb)

- Board: Q♥ 3♠ 3♣ no flop, turn 5 (a cor do 5 no print é cinza, 5♠; conferir). Pote 6,87bb.
- Linha do aluno: flop check-check, turn aposta de 6bb (~90% do pote), vilão folda.
- Resposta da aula: no flop essa mão é **bet B40** (tem o naipe do board, backdoor de copas). Se deu check, no turn é **bluff polar**: equity contra a dama e bons blockers dos melhores top pairs. Size pote ou mais.
- Por que entra: no flop, o K♥ tem o naipe do board (Q♥), o que dá backdoor e deixa a mão apostar B40. No turn (board Q-3-3-5, seco), o bluff é polar: K-J tem overcards (equity contra a dama) e blockers dos melhores top pairs (K bloqueia KQ, J bloqueia QJ). Pouca equity no range, então size alto.
- Status: **pronta**.

## A-05 — A♦ J♣ (MP, 45,4bb)

- Board: J♠ Q♥ 5♣ no flop, turn Q♣ (dobra a dama). Pote 6,38bb.
- Linha do aluno: aposta ~70% (B70), vilão paga.
- Resposta da aula: **pote**. Turn que dobra o top pair: pote apostando todos os Qx. Aqui o hero tem dois pares (damas e valetes): valor.
- Regra 12. Status: **pronta**.

## A-06 — K♠ J♠ (EP, 24,4bb)

- Board: J♦ 4♥ 5♣ no flop, turn 2♣. Pote 6,5bb.
- Linha do aluno: aposta 4,55bb (70%) no turn, vilão folda.
- Resposta da aula: **não houve correção clara**. Pelo guideline (board seco, só brocas) o size esperado é B100, e K-J é top pair com bom kicker (inferência; ver pendência 13).
- Por que entra: o turn dobrou a dama (o top pair do board). Pela aula, com a dama dobrada o size é pote. As damas apostam todas (são fortes e absolutas); entre os valetes, só os dois melhores. A-J é o melhor valete (kicker A), então entra de valor. O vilão deu check atrás no flop e aposta quase todos os Qx e Jx, por isso o range dele depois do check tem pouco Q e pouco J. Por que pote e não B70: pote é a regra da aula para board dobrado.
- E com K-J? K-J é o segundo melhor valete. Pela aula, "os dois melhores valetes" entram, e quanto maior o range do vilão mais valetes entram. Então K-J aposta pote, mas é o primeiro a cair para check contra um vilão apertado. A fala da aula sobre K-J ficou truncada (pendência 14); resposta confirmada só para A-J.
- Por que entra (inferência do guideline): J-4-5-2 é seco, só brocas (3-6 de ponta), pouca equity, então B100. K-J é top pair com K kicker, um dos três melhores top pairs (A-J, K-J, Q-J). B70 só com muita equity.
- Status: **incompleta** (falta a correção do instrutor).

## A-07 — J♣ T♠ (EP, 44bb)

- Board: T♥ 6♥ 7♥ no flop (monotone), turn K♣. Pote 6,25bb.
- Linha do aluno: **check** no turn; river K, aposta B70, vilão paga.
- Resposta da aula: turn **check** (segundo par OOP não aposta). River **B70 no mínimo**: o vilão tem pouco flush e pouca trinca depois do check no flop; J-T está na parte de cima do range de valor. Com dama-dama no mesmo spot o size é pelo menos pote; com flush ou full house, overbet.
- Por que entra: no turn, K♣ não ajuda o hero. J-T é segundo par OOP em board monotone com K: a aula diz que segundo par fora de posição quase nunca aposta, principalmente em board carregado. Fica no check. No river K, o hero tem dois pares (K e T). O vilão, depois de dois checks, tem pouco flush e pouca trinca (quem tem Kx aposta o turn), então J-T está na parte de cima do range de valor e aposta B70 no mínimo.
- Status: **pronta** (a carta do river não aparece no print).

## A-08 — A♠ T♥ (CO vs BTN, 41bb)

- Board: J♣ 3♣ A♣ no flop (monotone de paus), turn T♠. Pote 6,44bb.
- Linha do aluno: B40 no turn, vilão folda.
- Resposta da aula: **B40 certo**. Flush completo no flop: B40 com os melhores top pairs. A-T é valor forte (dois pares no turn). No river 2 o instrutor foi para **B70 padrão** (B40 mínimo; B40-B40 só quando o valor é fino ou a mão bloqueia o que paga).
- Regras 9, 10. Status: **pronta**.

## A-09 — A♦ J♠ (CO, 51,7bb)

- Board: J♦ K♦ 4♥ no flop, turn J♣ (dobra o segundo par), river 2. Pote 6,55bb.
- Linha do aluno: B70 no turn, vilão paga; river pote.
- Resposta da aula: turn **pote ou mais**, apostando **metade dos melhores Jx** (A-J é o melhor Jx). River **B70 ou all-in**; o melhor Jx vai mais para o all-in, porque o vilão quase nunca folda o valete e queremos o call do Kx.
- Regra 12. Status: **pronta**.

## A-10 — K♥ J♦ (CO vs BTN, 46bb)

- Board: 2♥ 8♦ 4♠ no flop, turn 4♦ (board baixo e pareado). Pote 6,5bb.
- Flop: check-check. O vilão tem pouco 2-2, 4-4, 5-5, 6-6, e nenhum 8 em frequência: o range dele é Ax e give-ups.
- Resposta da aula: turn **B100 ou mais (overbet, ~9bb)**. O range de bluff tem pouca equity, então size alto. K-J é bom candidato porque não é Ax: o alvo do bluff é o Ax do vilão (o auto-fold), e quem tem Ax na mão bloqueia o que queremos que ele folde. Mãos com showdown (como A-T e A-J, que já ganham do range de check dele) não blefam.
- No river 9♦ a aula disse para blefar com o J♦ (bloqueia os flush draws do vilão).
- Por que entra: o flush está completo no flop (monotone), o vilão tem pouca mão para pagar. O B40 aposta o maior número de mãos para tirar valor da parte média (Ax, Jx, par de 10) sem foldar o Ax. A-T tem dois pares (A e T) no turn: valor claro. Size maior faria foldar Ax e Xx, que é o range que queremos que pague. No river 2, o vilão que pagou o B40 vai pagar B70, então sobe.
- Por que entra: o turn dobrou o segundo par (J), então size pote ou mais com metade dos melhores Jx. A-J tem trinca de valetes com kicker A, o melhor J-x. O vilão não folda o Jx (ele tem Kx e Jx para pagar), e o alvo é o Kx dele. No river o size sobe (B70 ou all-in) porque ele quase não folda.
- Por que entra: o board é baixo e pareado e o vilão tem pouco 2-2, 3-3, 5-5 e 6-6 e nenhum 8: o range dele é Ax e give-ups. O range de bluff do hero tem pouca equity, então o size é o mais alto (overbet). O alvo é o Ax (o auto-fold), então o bluff não pode ser Ax. K-J não é Ax, tem overcards e J♦ (naipe do board) para o river.
- Status: **pronta**.

---

# Aula A — exemplos de board (sem mão do hero definida)

Perguntas da aula respondidas pelo instrutor. Servem como exercício de "qual o size".

| id | Board | Pergunta | Resposta da aula |
|---|---|---|---|
| A-11 | T-J-8, turn 2, dois flush draws | Size? | **B70**: muita equity. Anotação do instrutor: mãos de equity 9x, AK, AQ, KQ; B70 = maioria dos top pairs; B100 = três melhores top pairs. Second pair OOP quase nunca aposta. |
| A-12 | A-K-Q-4 | Size e valor? | **B100**; valor AJ, AT (A9 se capado). |
| A-13 | Q-J-5-Q | Size e valor? | **Pote**; todos os Qx. |
| A-14 | Q-J-5-J | Size e valor? | **Pote** (ou mais); metade dos melhores Jx. |
| A-15 | 7-6-5-4 | Qual o menor valor que aposta? | **B40**; como o vilão tem poucos dois pares, o 7x já é forte o suficiente. |
| A-16 | Board seco com 2 no turn, check no flop com K-J | Que mãos blefam além dos draws naturais? | **Dama-Rei, Dama-10, Dama-9** (bloqueiam e têm equity). Não A-Q nem A-K. Size pote ou mais. |
| A-17 | Qualquer board, river depois de check no turn, mão 10-10, 9-9 ou 8-8 | Size no river? | **Pote ou mais (overbet)**: no river a mão é valor absoluto. Não apostar B25 com ela. |

Status de todos: **prontos** (naipes a escolher).

---

# Aula B — "Titanium: Delayed C-Bet Turn OOP"

Formato igual: enquete "1 = concordo, 2 = discordo e o que mudaria" em mãos reais dos alunos, depois o guideline e a correção mão por mão.

## Mãos da enquete

### B-01 — A6, river A

- Flop check-check; turn não dito; river A. Linha: aposta 3/4 no river, vilão folda.
- Resposta da aula: **sem correção específica**. Status: **incompleta**.

### B-02 — A6 off (Ax slow em board A-high conectado)

- Board: A-high conectado com dois flush draws (a fala cita 9, 8, 7, 6). Linha: aposta 55% no turn, vilão folda.
- Resposta da aula: board com muita equity direta, size **B70**; apostam AQ, AJ, AT e A8 (os Ax mais altos); **A6 vira check** (Ax slow guarda para check-call). Não apostar todos os Ax em board A-high conectado.
- Bluffs bons: 8-7, K8 e Kx com flush draw (K6 de copas, K8 de paus); K2, K4 de outro naipe viram check-fold.
- Status: **pronta** (naipes e turn a escolher).

### B-03 — A2 suited

- Board: três cartas de outro naipe. Linha: aposta meio pote no turn, river 8, aposta meio pote, vilão paga.
- Resposta da aula: **check** no turn e no river (A-low não constrói pote; paga o bet do vilão). Status: **incompleta** (board exato não ditos).

### B-04 — Q8

- Board: seguida com um naipe repetido; o BTN (call) tem muitos Broadways suited de outro naipe. Linha: check no turn, vilão aposta.
- Resposta da aula: **close**. Teoria: aposta no turn e check-call no river. Na prática do instrutor: delayed c-bet range no flop e **check-call no turn**.
- Status: **incompleta**.

### B-05 — Overpair (AA/KK/QQ) em board com sequência no turn

- Board: quatro cartas de sequência no turn (a fala cita 10-9-8 e 3). Flop check-check.
- Resposta da aula: no flop, as melhores overpairs dão **check** (para check-raise). No turn, com seguida de quatro cartas, **B40**, apostando overpairs, dois pares e tudo. A pior mão que o instrutor aposta é o A6.
- Regras 9, 11. Status: **incompleta**.

## Perguntas rápidas de size (B70 ou B100?)

Todas respondidas com board em ranks.

| id | Board | Pergunta | Resposta da aula |
|---|---|---|---|
| B-06 | K-7-2-3 (também K-7-4, K-7-5) | Size? | **B100**: só brocas (A5, A4) e poucos combos de duas pontas; equity baixa. Bluff polar: Q-J e Q-T (bloqueiam os melhores top pairs e têm dois overs). Nunca K-x de outro naipe sem equity. |
| B-07 | K-7-5-2 | Size? | **B100**: só brocas (A4, A3, 9-8), sem duas pontas. |
| B-08 | Board A-high com dois flush draws (copas e espadas) + brocas Q-J, Q-T | Size? | **B70**: duas pontas ou flush draw já é equity. Aposta todos os Ax; **A2 é melhor que AQ** (AQ bloqueia as damas que queremos que paguem). |
| B-09 | Board A-high seco com uma carta de naipe e o turn 4♥ | Que mão aposta? | **B100**: valor top pair; "4 de copas" sem equity fica em check. |
| B-11 | Comparação A-J-9 versus A-J-8 | Qual é B70 e qual é B100? | **A-J-9 é B100** (só broca). **A-J-8 é B70** (Q-x e 7-x viram duas pontas). |
| B-12 | Board baixo (10-5-2), turn 6 | Size? | **B100**; a única duas pontas é 8-7. |
| B-13 | Board de 4 cartas com uma carta fechando a sequência (ex.: 7-5-4-3) | B40 ou B70? | **B40** só quando uma carta fecha (sequência de quatro) ou o flush está completo. |
| B-14 | Board com conectores mas só uma carta não fecha a sequência | B40? | **Não**. B40 só em quatro cartas de sequência ou flush completo. |
| B-15 | Board dobrado (turn faz par) | Size? | **Pote**; aposta os melhores Ax (em A-A-x). |

Status: **prontos** (sem hero; só o board).

---

# Resumo para a Prática

| Quantidade | Mãos |
|---|---|
| Prontas para montar (cartas e resposta claras) | A-01 a A-05, A-07 a A-10 e B-02 |
| Prontas, sem hero (só "qual o size") | A-11 a A-17, B-06 a B-09 e B-11 a B-15 |
| Incompletas | A-06 (sem correção), B-01, B-03, B-04 e B-05 (sem print) |

Mãos da aula B sem print: mandar o replayer para fechar. Onde a aula não diz os naipes (perguntas de size), escolher naipes que combinem com o tipo do board e conferir carta a carta (`theory/CLAUDE.md`, "Exercícios e exemplos").
