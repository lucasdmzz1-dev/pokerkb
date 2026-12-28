---
tags:
  - modulo/19-delayed-cbet-turn
  - spot/srp
  - posicao/oop
  - street/turn
  - linha/xx-delayed-cbet
  - tipo/modulo
---

# Delayed C-Bet Turn OOP

## Módulo 19 — Delayed C-Bet Turn OOP

---

# Contexto

Fase:
Início e meio de torneio, chip EV.

Stack:
40bb efetivos (nos exemplos, 39bb). Com stack menor o pote vira all-in ou um size menor; ver Regra 16.

Formato:
Pote single raised heads-up.

Spot:
O hero abre de posição inicial (UTG, LJ, HJ ou CO), o BTN paga, o flop é check-check e o hero age primeiro no turn: aposta (delayed c-bet) ou dá check.

Posições:
Hero fora de posição (open). Vilão no BTN, em posição.

Relações:
- Módulo 05 (C-Bet OOP 40bb): o flop. Quem dá check no flop é quem chega aqui. O "range de bet" do flop é o que tira os valores e os draws do range de check.
- Módulo 14 (Probe Turn): o mesmo turn do lado do BB, que ataca um range capado.
- Módulo 15 (Bet vs Missed C-Bet): o mesmo spot do lado do BTN (flop em posição).
- Módulo 09 (Bet-Check-Bet) e módulo 18 (XC e Play River): o range capado no turn visto no river.
- Módulo 11 (Value Bet Masterclass): size acompanha a largura do range de valor.

Fonte:

- Aula "Delayed C-Bet OOP" (transcrição `.txt`, legenda `.srt` e vídeo, fora do repositório): aula principal, com a dinâmica das mãos dos alunos e o guideline no fim.
- Aula "Titanium: Delayed C-Bet Turn OOP" (transcrição `.txt`, legenda `.srt` e vídeo, fora do repositório): a mesma estratégia dada a outro grupo, com mais mãos.

---

# Objetivo

Decidir, depois de um check-check no flop, se o hero aposta ou dá check no turn, qual size usa (B40, B70 ou B100) e quais mãos de valor e de bluff entram em cada size.

---

# Conceito Central

O size do turn sai da **equity do range de bluff** do board, e o size decide **quantas mãos de valor** apostam:

- **B100 (pote ou mais):** o range de bluff tem pouca equity. Valor restrito aos três melhores top pairs ou melhor. Bluff com equity e parte polar com blockers.
- **B70:** o range de bluff tem muita equity (duas pontas, flush draw). Valor em quase todos os top pairs. Bluff só com equity.
- **B40:** duas exceções: flush completo e sequência de quatro cartas. Valor em mais mãos (melhores top pairs, ou dois pares) e bluff com equity.

Primeiro o valor, depois o bluff. Na dúvida, a pergunta é: qual size faz minhas mãos de valor ganharem mais e meus blefes serem mais eficientes?

---

# Estrutura

| Arquivo | Conteúdo |
|---|---|
| `19 - DELAYED CBET TURN GUIDELINE.md` | Estratégia por tipo de board: sizes, valor e bluff |
| `02-VideoAulas.md` | As duas aulas, em prosa, com o porquê |
| `03-Solver.md` | Validação por solver (sem dado ainda) |
| `04-Exercicios.md` | Exercícios com pergunta e correção |
| `05-Regras-Consolidadas.md` | Regras numeradas |
| `06-Pendencias.md` | O que falta e dúvidas para o coach |
| `07-Changelog.md` | Histórico |
| `08-Referencias.md` | Fontes e prioridade |
| `09-Decisoes.md` | Decisões de estrutura |
| `10-Exemplos-Pratica.md` | Tabelas de boards e mãos, prontas para montar a Prática |

---

# Resultado Esperado

Ao ver o board do turn depois de check-check, o jogador classifica o board (seco, com muita equity, flush completo, sequência de quatro, dobrado), escolhe o size e separa as mãos de valor, os blefes e o check sem consultar tabela.

---

# Status

Versão: 1.0
Estado: guideline, aula e regras prontos. Faltam solver e Prática.
