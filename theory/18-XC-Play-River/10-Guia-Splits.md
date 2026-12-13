# Guia dos splits — Play River

> Módulo 18 — só a parte das frequências, em versão simples. Fonte: as mãos do trainer em `app/src/data/prat18.ts` (painel "Estratégia da mão"). Versão visual: `11-Guia-Visual-Splits.html`.

---

## Duas perguntas, nessa ordem

1. **Qual é o grupo da mão?** A linha "Grupo:" do painel decide a **frequência**: 75% ou 50% de apostar, o resto é check.
2. **Qual é o size?** O painel mostra o size. Ele depende do board, principalmente da carta do river. O split não muda; só o size da aposta.

O RNG vai de 1 a 100: de 1 até o número do split é aposta, o resto é check.

---

## Só existem dois números

| Frequência | Quando | Exemplos |
|---|---|---|
| **75% bet / 25% check** | A mão já estava feita no turn | sequência nuts no turn (`p02`, `u46`), sequência não nuts (`r03`), flush nuts feito no turn (`n21`) |
| **50% bet / 50% check** | Reserva de check-raise (mão forte) ou blefe | trinca na dobra (`z17`), o que virou nuts no river (`p26`), par baixo com quatro abertas (`n33`) |
| **50% B100 / 50% B40, sem check** | Sequência para cima, mão superior ou roda | `n28`, `p18` |

Fora do padrão: a sequência feita só no river (`w12`) tem três faixas, 50% B70, 25% B40 e 25% check, e o coach diverge (pendência 19).

---

## O size muda, o split não

Sequência já nuts no turn é sempre 75% bet. O size depende do river:

- Sem high card no river: **B100** (`p02`, river J abaixo da Q do turn).
- Com high card no river: **B70** (`u46`, river K; 5♣2♦3♠7♥J♣ com 4♥6♥, river J).

Para os outros grupos, o size de cada mão é o que o painel mostra.

---

Em dúvida, vale o painel ao lado do exercício. Pendências em aberto: 17, 19, 23, 24 e 27.
