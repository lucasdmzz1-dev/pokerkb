# 12 — Guia dos splits (base inteira, 322 mãos do coach, 56 com split)

Conferido contra todas as mãos de `prat18.ts` (`coach18`, `p01` a `p58`). Só o que tem split. O resto da mão é ação única: veja `10-Guia-Por-Board.md`.

**Só existem 3 splits de verdade:** 50/50 e 75/25 (ambos com check) e 50% B100 / 50% B40 (sem check). O size vem do board: **high card no river** (carta acima do board, A vale) sobe B25→B40 e B100→B70.

## 1. Board seco, sem quatro seguidas

| Mão | Split |
|---|---|
| Sequência ou flush que já era **nuts no turn** | 75% B100 / 25% check (B70 se vier high card no river) |
| Sequência, flush ou quadra que **virou nuts no river** | 50% B100 / 50% check |
| Flush de K, Q ou A (flush forte, quatro ou três do naipe) | 50% B100 / 50% check |

## 2. Quatro seguidas no board, sem flush possível

| Mão | Split |
|---|---|
| Sequência feita não nuts (fechou no turn ou no river), inclusive "para baixo" | **75% B40** / 25% check |
| Sequência **para cima** ou mão superior (inclui a roda A-5) | **50% B100 / 50% B40**, sem check |
| Par baixo (quarto par ou menor) | 50% B100 / 50% check |
| Sequência feita só no river (nuts não, `w12`) | 50% B70 / 50% check (aula diz B25/B100: pendência 19) |

Fora do split: top pair e second pair em check; sem par em B40; dois pares em check.

## 3. Quatro seguidas **e** flush possível

| Mão | Split |
|---|---|
| Último par, pocket pair abaixo do último par, par baixo | 50% B70 / 50% check |
| Melhor sequência possível, flush de K | 50% B70 / 50% check |
| **Quarto par** (um nível acima do último) | 50% **B40** / 50% check |

Fora do split: sequência feita não nuts e flush abaixo de K em B40 fixo; top, second e third pair em check.

## 4. Board dobrado (uma dobra, trinca no board não)

| Mão | Split |
|---|---|
| Trinca, full house que virou nuts, sequência, flush (Q ou A) e quadra | 50% B100 / 50% check ("reserva de check-raise") |
| Sequência feita (quatro cartas já no turn) | 75% B40 / 25% check |
| Dobrado com **quatro do naipe**: trinca ou sequência | 50% **B25** / 50% check |
| Dobrado com quatro do naipe: flush baixo | 75% B25 / 25% check |
| Dobrado, três do naipe e quatro seguidas: último par | 50% B70 / 50% check |

Fora do split: top pair B25 (B40 com high card no river), segundo e terceiro par em check, sem par T-high ou maior B100, 9-high ou menor B25.

## 5. Sem split

- **Duas dobras no board:** B100 único (full house, par anulado, sem par).
- **Trinca no board:** B100.
- **Top pair, second pair, dois pares e sem par em board seco:** ação única.

## 6. Splits do guideline oficial que a base ainda não tem (sem mão registrada)

Lidos no "guideline completo" do coach (painéis de consulta).

| Board | Mão | Split |
|---|---|---|
| Quatro seguidas já no turn, river não abre outra | Sequência própria; dois pares próprios (top two é 100% B40); third pair com kicker abaixo de J | 75% B40 / 25% check |
| Quatro seguidas já no turn | A-high e K-high sem par | 50% B40 / 50% check |
| River faz trinca no board, flush já possível | Top pair ou third pair que virou full house | 75% B40 / 25% check |
| River faz trinca no board, flush já possível | Quadra e straight flush | 50% B40 / 50% check |
| River faz trinca no board, flush já possível | K-high ou menor sem par | 50% B40 |
| Dobrado com quatro do naipe | Flushes abaixo do nut | B25 em 100%, 75% ou 50%, conforme a altura |
| Dobrado com quatro do naipe | Air: 9-high ou menos 100% B25; air mais alto elegível 75%; third pair 25% B25 / 75% check | |

O nut flush e o straight flush com quatro do naipe em dobrado são B100.

## Respondido pelo guideline oficial

- **Par baixo com quatro seguidas (seção 2):** o 50% B100 / 50% check é só do **último par do board ou pocket pair abaixo dele**. Os outros pares ficam em check. Isso explica `n42` (5♦5♣ em 9-8-7-3-4) e `o08` (3♦ em 2-5-3-7-4), que estão acima do último par.
- **Último par e quarto par com flush possível (seção 3):** último par ou pocket abaixo dele 50% B70; quarto par 50% B40; air sem par, inclusive A-high, B40.

## Dúvida que continua aberta

**Qual trinca, full house ou sequência em board dobrado entra na reserva de 50% check e qual vai B100 fixo.** O guideline diz que nuts que chegam no river reservam 50% check e nuts já feitos no turn reservam 25%, e que "demais mãos fortes com reserva nas situações aplicáveis" mantêm 50/50, mas não diz quais. Várias mãos não nuts da base também entram na reserva (`p52`, 9♠K♥ em 7-4-9-9-J). Pendências 17, 23, 24 e 29.
