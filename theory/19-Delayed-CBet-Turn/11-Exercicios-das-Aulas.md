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

## Mãos dos prints (BP-01 a BP-22)

Cartas lidas dos prints do replayer (azul = ♦, vermelho = ♥, verde = ♣, cinza = ♠). Em todas o hero age primeiro no turn, depois de flop check-check, com pote ~6,5bb. A **resposta** vem do guideline (conferido com o texto do dono) e da explicação da aula; a coluna **conf.** diz o quanto a ligação print-aula é segura. Os stacks reais variam (21 a 171bb); na Prática usar 40bb.

### Valor

- **BP-01 — A♦A♥ (CO 63,9bb)** em 5♠ 7♣ 4♥ 3♦. Sequência de quatro (o 6 fecha). **B40**. Overpair é valor; no flop AA, KK e QQ dão check (check-raise), e no turn o B40 aposta overpairs, dois pares e sequências, porque o vilão tem poucos 6x. Conf.: alta.
- **BP-10 — K♦7♦ (MP 29,5bb)** em 2♦ 5♣ K♥ 7♣ (K-7-5-2). Board seco, só brocas (A4, A3, 9-8): **B100**. K♦7♦ tem dois pares: valor, e a aula diz que essa mão aposta pote em qualquer river. Conf.: alta.
- **BP-11 — A♥J♣ (UTG+1 93,5bb)** em 5♥ K♥ 5♠ A♠. Dois flush draws (♥ e ♠) e brocas (Q-J, Q-T): muita equity, **B70**. Todos os Ax apostam por valor (a aula diz que A2 é até melhor que AQ, porque AQ bloqueia as damas que pagam). Conf.: média-alta.
- **BP-15 — 7♠6♠ (UTG 171bb)** em 6♥ J♠ 7♥ 9♦. Muitas duas pontas (8-T, 5-8): **B70**. Dois pares (7 e 6): valor. Conf.: média-baixa (a aula só comenta o river dessa mão).
- **BP-19 — A♣K♠ (UTG+2 80,5bb)** em Q♦ 4♣ J♣ A♥. A-Q-J com poucas duas pontas, só brocas: **B100**. A-K é o melhor top pair (kicker K). A aula não comenta; resposta pelo guideline. Conf.: média.
- **BP-22 — K♥8♦ (CO 72,8bb)** em 9♠ 7♣ T♦ J♦. Sequência de quatro (o 8 fecha). O hero tem o 8: **sequência feita (7-8-9-T-J)**. Pelo guideline é valor no B40 (dois pares ou melhor). No print o aluno deu check e o vilão apostou 4,4bb. Conf.: média.

### Bluff

- **BP-04 — Q♠8♦ (MP 98,6bb)** em 5♣ 4♣ 3♣ 7♣. Quatro paus e sequência de quatro (o 6 fecha): **B40**. O vilão paga com Broadways suited de outro naipe que não têm nada; o B40 faz foldar essas mãos. O 8 dá uma broca (equity mínima). Conf.: média-alta.
- **BP-08 — K♠J♣ (CO 41,3bb)** em 6♠ A♠ 8♦ A♥. O turn dobrou o Ás: **pote**. K♠J tem showdown, mas a aula blefa com ele **quando tem espada** (K♠ bloqueia o flush draw do vilão e dá o naipe do river); sem espada tende a check. Conf.: média-alta.
- **BP-13 — K♠6♦ (CO 149bb)** em 2♠ 4♣ J♣ 7♠. Dois flush draws mas desconectado, só brocas: **B100 (pote ou overbet)**. Bluff polar: o K♠ bloqueia o K-J (um dos melhores top pairs) e tem o naipe do board. Sem K♠ ou K♣, a mão vira check. Conf.: alta.
- **BP-14 — K♠9♠ (MP 25,5bb)** em T♠ 2♣ A♥ 3♠. A-high baixo, só brocas: **B100**. K♠9♠ tem flush draw (4 espadas), equity direta forte. A aula diz que o hero "jogou perfeito" apostando pote. Conf.: alta.

### Check

- **BP-02 — A♠6♦ (CO 40,7bb)** em A♣ 7♥ 9♥ J♣. A-high conectado com dois flush draws (♥ e ♣): **B70**. O A6 é Ax fraco: **check**, para check-call. Em A-high conectado não se aposta todo Ax; apostam AQ, AT e os mais altos. Bluffs do board: 8-7 e K-6 com flush draw (K♥6♥, K♣6♣). Conf.: alta.
- **BP-03 — A♥2♥ (EP 61bb)** em Q♠ 6♠ A♦ 4♠. Três espadas no board. **Check**: A2 é Ax fraco, sem espada, e a aula diz que não precisa construir pote com esse tipo de mão. Conf.: alta (o check não depende da definição de flush).
- **BP-05 — A♠8♠ (EP 35,6bb)** em Q♥ 7♣ T♠ 8♣. Muita equity (A-9, K-9, A-J, K-J, T-9 com duas pontas): **B70**. A8 é par de 8 fraco, sem draw: **check**. Conf.: média.
- **BP-06 — Q♣Q♥ (MP 36,2bb)** em K♣ 3♥ T♠ 9♥. QQ está abaixo do K: segundo par, **check**. Conf.: média.
- **BP-07 — A♣Q♥ (EP 41,7bb)** em 8♥ 3♠ 3♥ 9♥. Board pareado (3-3) com três copas no turn. A aula joga **check** com A-Q (bloqueia Q-J e K-Q do vilão e fica para check-call); os bluffs ideais são K♥T♥ e J♥T♥, e "dama de copas é ruim para pagar o river". Tamanho da aposta nessa dobra: pote, segundo a aula. Conf.: média; ver pendência 15 (pote da aula contra B40 do guideline).
- **BP-09 — Q♥T♥ (UTG 49bb)** em 5♦ A♣ 8♦ 4♦. A-high com três ouros. Q-T não tem ouro nem draw nem valor: **check** (candidata a bluff de river). Conf.: média (o check não depende da definição de flush).
- **BP-12 — A♣T♣ (CO 94,9bb)** em 9♥ 7♠ T♥ Q♥. Três copas e muito conectado. A♣T♣ é segundo par: **check**. Conf.: média (check em qualquer definição de flush).
- **BP-18 — K♣Q♠ (UTG+2 21,9bb)** em 5♣ 8♣ 3♦ 7♠. Muita equity (T-9, J-9, A-6 com duas pontas): **B70**. K-Q só tem overcards, sem draw: **check**. Conf.: média.
- **BP-20 — A♣Q♦ (MP 53bb)** em 2♣ 5♥ T♦ 6♦. Seco, só a duas pontas 8-7: **B100**. A-Q é Ax (o alvo do bluff) sem par: **check**, candidato a bluff de river. Conf.: média.
- **BP-21 — Q♦T♥ (CO 25,1bb)** em 3♠ 9♦ 3♣ 4♦. Board pareado: **pote** se apostar. Q-T bloqueia Q-J, K-Q e Q-T (os melhores top pairs do vilão). A aula diz que é close: a teoria aposta no turn e dá check-call no river, e na prática o instrutor dá **check** no turn e check-call no river. Certa: check; aceita: pote. Conf.: média.

### Defesa depois do check (hero checa, vilão aposta)

- **BP-16 — 7♠7♣ (EP 25,8bb)** em 9♥ J♦ A♣ K♣. Board de Broadways; o vilão apostou 5bb. A aula: contra esse vilão capado com muito Ax, Qx e flush draw, **check-fold**. Conf.: baixa (confirmar a linha no print).
- **BP-17 — 7♣7♥ (MP 73,4bb)** em A♦ Q♣ 6♦ 5♥. 7-7 abaixo do A e da Q: **check-fold** contra aposta de ~55%. Conf.: baixa (confirmar a linha no print).

---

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
| Aula A, prontas (cartas e resposta claras) | A-01 a A-05, A-07 a A-10 |
| Aula B, conf. alta ou média-alta | BP-01 a BP-04, BP-08, BP-10, BP-11, BP-13, BP-14 |
| Aula B, conf. média (check pelo guideline, aula confirma por contexto) | BP-05 a BP-07, BP-09, BP-12, BP-15, BP-18 a BP-22 |
| Aula B, conf. baixa (confirmar a linha nos prints) | BP-16, BP-17 |
| Perguntas de size, sem hero | A-11 a A-17 e as da aula B |
| A-06 | sem correção da aula |

Onde a aula não diz os naipes (perguntas de size), escolher naipes que combinem com o tipo do board e conferir carta a carta (`theory/CLAUDE.md`, "Exercícios e exemplos").
