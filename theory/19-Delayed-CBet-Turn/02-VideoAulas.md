---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/videoaulas
---

# Videoaulas — Delayed C-Bet Turn OOP

> Módulo 19. Duas aulas do mesmo instrutor sobre a mesma estratégia, em prosa. Sem trechos longos literais.

---

# Contexto

Stack: 40bb efetivos.
Spot: hero abre fora de posição, BTN paga, flop check-check, hero age no turn.
Fonte: aula "Delayed C-Bet OOP" (aula A) e aula "Titanium: Delayed C-Bet Turn OOP" (aula B).

---

# Aula A — Delayed C-Bet OOP

## Por que o check do flop ajuda

O benefício do check no flop é montar um range **balanceado** para apostar o turn. O instrutor diz que o range de bet do flop já vem de lógica (mãos com backdoor do naipe do board apostam; mão sem backdoor tende ao check) e que o ponto confuso dos alunos era o **turn**: não havia padrão claro de quais mãos apostam e com qual size.

## Dinâmica da aula

O instrutor passa mãos reais dos alunos. Os alunos respondem "sim" (jogaria igual) ou "não" (jogaria diferente, dizendo o que mudaria). As discordâncias se concentram no turn, que é onde ainda não tinham estratégia. As mãos voltam depois, uma a uma, com o guideline.

## O range de check do flop tem mãos fortes

No check-check do flop o hero tem de tudo: overpairs, os melhores Qx, Ax-Qx. Por isso o turn precisa de uma estratégia pensada em **conjunto**: qual grupo de mãos aposta e qual size o torna mais lucrativo.

## O size sai da equity do range de bluff

- Board seco (Q-7-4-3): poucas duas pontas, o range de bluff é polar e tem pouca equity. Para gerar fold equity, o size é **pote ou mais**.
- Com pouca equity de bluff, o hero **aposta menos mãos de valor**. Quanto maior o size, mais o vilão folda, então o grupo de valor encolhe. O parâmetro é **os três melhores top pairs ou melhor**.
- Board com muita equity (duas pontas, dois flush draws, muitas brocas): size **B70**. O valor cresce para todos os top pairs e o bluff é só equity direta.
- Flush completo ou sequência de quatro cartas: **B40**.

## Valor primeiro

O instrutor repete que a estratégia começa pelo **valor**. Entendido o valor, os blefes saem em consequência.

## Mãos de valor em Q-7-4-3 (B100)

O instrutor pergunta a quem vai apostar com a dama. Consenso: A-Q, K-Q e Q-J. Q-T já é "close". Em frequência baixa o vilão tem AQ e KQ no range de check atrás, porque o range dele é linear e capado. Por isso, QJ já é forte o bastante.

**Dama-dama** (top set) dá **check** no turn quando o size é pote ou mais: bloqueia o que paga. É melhor deixar o vilão blefar.

## Parte do range off e backdoor

O instrutor explica por que mãos com carta do naipe errado (sem backdoor do board) apostam menos no flop: menos equity quando o vilão paga, e bloqueiam parte do auto-fold do vilão. Mãos como KJ off ficam fora dessa regra por terem mais blockers e equity futura.

## Bluff de B100

O range de bluff precisa de **blocker** (bloquear o valor do vilão) e **equity** (para quando ele paga). Em Q-7-4-3 o Kx é excelente: KJ, KT e K9, de preferência com o naipe do board.

O principal alvo é o **Ax**, que é o auto-fold do vilão. Por isso o hero não quer Ax em mãos de bluff e prefere mãos que **desbloqueiam** o range de check atrás do vilão (Kx).

A pergunta final do instrutor: "se você acha que o vilão não folda, não blefe". Quanto mais mãos médias o vilão carrega do turn para o river, mais ele folda no river e mais o hero blefa lá. Se o vilão chegou ao river só com top pairs, o hero nunca blefa.

## River é a street mais intuitiva

No river o hero sabe se pode atacar o grupo de mãos do vilão. O instrutor diz que "o river é a street mais intuitiva do poker": a mão vale 100%, 70% ou 25%, e o size acompanha.

Exemplo: o vilão deu check atrás no turn e o range dele é capado. Com 10-10, 9-9 ou 8-8, o hero que deu check no turn deve apostar o river grande (pote, overbet ou B70), porque a mão é nuts contra o range capado. Aposta pequena (B25) com essas mãos é erro.

## Ajuste ao perfil do vilão

Contra recreativo (que não dá check atrás com dama), o hero aposta todas as damas. Contra regular que conhece o spot, guarda algumas damas no check, porque o range de check também precisa ser forte.

## B70

Quando o range de bluff tem muita equity, o size é B70, e o hero pode apostar a maior parte dos top pairs. O bluff não precisa de parte polar. O instrutor mostra o exemplo de board duplo flush draw (valete-dez) e Q-9-2 com flush draw no turn.

Second pair fora de posição dificilmente aposta, principalmente em board carregado.

## B40: flush completo

O B40 existe para apostar mais mãos e penalizar o range médio do vilão, que não está capado. No monotone, só os melhores top pairs ou melhor apostam (flush, trinca, dois pares, melhor top pair). Se o instrutor achar o vilão muito capado, vai para B70 em AK e AQ, mas aí o vilão folda Ax e Xx e o B70 deixa de ser o size certo para valor.

## B40: sequência de quatro

O B40 aposta dois pares ou melhor e bluff de equity. Em boards como 7-6-5-4 o vilão não tem dois pares, então o melhor top pair já aposta.

## Dobra

Exemplo Q-J-5: se o turn dobra a dama, **pote** com todas as damas. Se dobra o valete, **pote** com a metade dos melhores valetes. O instrutor explica: quando dobra a dama, as damas do hero são valor absoluto.

Se o turn dobra o valete (carta mais baixa), o vilão tem mais valores fortes no range porque o valete aparece mais do flop (não dá check atrás).

## Splits demais

O instrutor alerta contra estratégias de size único e contra splits demais do range: quando uma parte do range tem EV baixo, o EV desce nas streets seguintes também. Size pequeno no turn desprotege o range de check e deixa de ganhar de blefes.

## Guideline lido no fim

- B100: três melhores top pairs ou melhor. Bluff com equity e parte polar com blockers e equity contra o calling range.
- B70: todos os top pairs. Bluff só com equity direta.
- B40 com flush completo: melhores top pairs. Bluff de equity.
- B40 com sequência: dois pares ou melhor. Bluff de equity. Em 7-6-5-4, o melhor top pair.

---

# Aula B — Titanium: Delayed C-Bet Turn OOP

## Mesma dinâmica

Mesmo formato: mãos dos alunos com "1 concordo, 2 discordo", depois o guideline. Os spots são de EP/CO contra BTN, 40bb.

## O que a aula B acrescenta

**Size por tipo de carta do turn (opinião de aluno, antes do guideline):** blank, B~; flush, B40; carta que conecta, B40. O instrutor corrige: **B40 é só quando uma carta fecha o flush ou a sequência**. Em boards sem sequência (7-4-2) o size é B70.

**"Não decore"**: o guideline é simples e o instrutor diz que o ideal é **pensar no spot**, não decorar.

**Equity direta é o que muda o size.** O instrutor insiste: broca é equity ruim; duas pontas e flush draw são equity boa. Um board com muitas duas pontas e um flush draw já é B70. Um board onde só há brocas (A-8-4, K-7-5-2) é B100.

**Uma carta muda o size:** o instrutor troca uma carta de um board A-high com dois broadways e mostra que, com um 8 conectado, o range ganha duas pontas e o size cai de B100 para B70. As cartas exatas do exemplo ficam como dúvida em `06-Pendencias.md`.

**Ax em board A-high:** em boards A-high conectados o hero não aposta todo Ax no turn. O A6 vai para check. Em board A-high com muitos draws diretos (B70), o instrutor aposta todos os Ax e diz que o Ax baixo (A2) é até melhor que o A-dama, porque o hero quer que o vilão tenha draws com dama.

**Bluff com blocker dos melhores top pairs:** no turn de B100, o bluff vem de mãos que bloqueiam os melhores top pairs do vilão e têm equity: QJ, QT e T9 em K-7-2-3. Mãos como A6 são piores: o Ax não bloqueia o que paga e bloqueia o que folda ("o Ax que folda é o que eu quero que ele tenha").

**Naipe da mão no bluff:** o hero bloqueia o flush draw do vilão com a carta do naipe, o que ajuda a blefar o turn e atrapalha o river (bloqueia os blefes dele; ver exemplo de "valete-dez de paus").

**Giving up e river:** mãos do range de check dão give up e viram bluff no river. O instrutor diz que o river não tem guideline: joga-se spot a spot.

**Stack curto:** a 20bb o size alto não é pote, é cerca de 2/3 do pote (geométrico).

**Defesa depois do check:** o hero que dá check no turn paga com mãos que bloqueiam o valor do vilão (QJ, KQ). A dama de naipe do board não é boa para pagar contra aposta alta, porque bloqueia os blefes do vilão.

**Contra a aposta do vilão no turn (hero deu check):** o instrutor não defende o range com mãos como A8 quando tem outras mãos para continuar (ATo, KT, JT e pares).

## Resumo da aula B

Repetição do guideline: B70 com muita equity e valor em todos os top pairs; B100 com pouca equity e valor nos três melhores; B40 em flush ou sequência de quatro.
