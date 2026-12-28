---
tags:
  - modulo/19-delayed-cbet-turn
  - tipo/solver
---

# Solver — Delayed C-Bet Turn OOP

> Módulo 19. Validação por solver.

---

# Estado

Sem dado de solver capturado. O instrutor não abriu o solver nas duas aulas: ele diz que o guideline se apoia em lógica e prefere olhar a parte prática ("seria muito mais fácil de assimilar do que abrir o solver").

---

# O que capturar (para a v1.1)

Por board (seco, muita equity, flush completo, sequência de quatro, dobrado), no spot UTG/LJ/CO vs BTN, 40bb, SRP, flop check-check:

- frequência de bet e de check no turn;
- split dos sizes (B40, B70, B100) por tipo de board;
- mãos de valor, blefes (equity e polares) e check, com combos reais;
- se o solver confirma "três melhores top pairs" no B100 e "todos os top pairs" no B70.

Fonte sugerida: GTOWizard. Ver `06-Pendencias.md`.
