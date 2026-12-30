---
tags:
  - modulo/09-bet-check-bet
  - spot/srp
  - street/river
  - linha/bet-check-bet
  - tipo/pendencias
---

# PENDÊNCIAS


- Completar todos os exemplos da aula.
- Adicionar frequências do solver.
- Adicionar árvores completas.
- Separar BTN e BB quando houver diferença.
- Exercício 05 (8♥8♣ no 6♣ A♠ K♠ 2♦ A♦, river que dobra) aposta B70 por valor, mas o Guideline (Dinâmico Dobra de Carta, B70) só lista top pair e second pair como valor. O 88 não é nenhum dos dois. A explicação do exercício (valor relativo ao range que chega capado) não está escrita no Guideline. Confirmar com o coach se o value do B70 no river que dobra inclui pocket pairs abaixo do second pair e, se sim, ampliar o Guideline. Conflito registrado na leitura completa da teoria (MAIN CHAT TEORIA, 28/10/2026).

- Regras do professor de 03 e 04/11/2026 (trainer, mensagens do Yago e print do painel "Bet Check Bet") divergem do Guideline no B70 contra B100. Registrado em 16/11/2026, a partir da prática do site. **Incorporado em 14/12/2026** (Guideline seção 13, Regras 11 a 16, Decisão 05). A lista abaixo é o registro original; só as duas dúvidas finais seguem abertas:
  - O size passa a depender do que o river mudou, e não só do tipo de mão. Blank usa B70. Carta alta nova, flush, sequência alta ou dobra usam B100 (o Guideline mandava low cards no B70 nos dinâmicos).
  - Blefe sem par nos dinâmicos vai de B100 no trainer, inclusive 9 high e low cards (mãos 5, 7, 9, 10, 11 e 14). O Guideline só autoriza B100 para broadways.
  - Ax dinâmico: top pair com kicker T ou maior usa B100 e kicker abaixo de T usa B70. Com flush possível no board, top pair usa B70 mesmo com kicker alto. O Guideline dava B70 para qualquer top pair no Ax.
  - Dobra: trincas ou melhor, B100. Board já duplamente dobrado (K-Q-K-Q-7): carta isolada no river é blank, sem POT.
  - Quatro cartas para sequência: dois pares vão de B70, e sequências e blefes autorizados vão de B100. O Guideline mandava dois pares no B100.
  - Fora do value e do bluff: A-high fica em check (exceto o draw duplo do painel A-HIGH), K-high não blefa em board A-high, Q-high não blefa em board K-high, e terceiro par ou pior fica em check.
  - Mãos do trainer (14/12/2026, 35 mãos únicas em `04-Exercicios.md`): o kicker T+ aplica ao top pair quando o river é carta alta, inclusive o ás (10♥A♠ em 8♥9♠4♥7♣A♥ vai de B70 por causa do flush possível). Isso apoia aplicar a regra ao Ax e ao high card.
  - **Resolvido em 14/12/2026:** as mãos do trainer foram conferidas pelo dono e valem como fonte. Mão 19 (flush A-high, check), trincas do board e B100 sem blocker em três do naipe viraram regra no Guideline (seção 13) e nas Regras 24 e 25.
  - **Resolvido:** o kicker T+ vale para top pair quando o river é carta alta, inclusive o ás (mão 9 do trainer); "trincas próprias" usa uma carta da mão.
  - **Resolvido:** a mão 9 do trainer (B100 sem blocker, três do naipe no board) segue valendo; ver Regra 25.
  - Dúvida: o exercício 05 (88 na dobra) pode virar check pela regra de terceiro par. Confirmar com o coach.

- Correção do professor de 20/12/2026 (prints do painel "BET Check bet") ainda não incorporada ao Guideline e às Regras; a prática do site já segue. Decisão de ampliar é do MAIN CHAT TEORIA:
  - Todo second pair aposta B70, sem corte por kicker e sem exigir blank (mantidas as restrições de quatro cartas para sequência ou flush).
  - Blefe já autorizado nos dinâmicos: com flush possível, B100 com blocker do naipe e B70 sem; sem flush possível, broadways B100 e cartas baixas B70. Substitui a Regra 12 (low cards no B100) e a Regra 25 (B100 sem blocker com três do naipe).
  - Quatro cartas para sequência sem flush: dois melhores dois pares ou melhor em B70, sequências e blefes autorizados em B100. A mão 10 do trainer (9♦Q♣) segue em B70: o river 3♣ é conexão baixa isolada, que não autoriza pot.
  - Mão 19 de `04-Exercicios.md`: o 2 do board é de paus (print original), não de espadas; com 2♠ o J♠A♠ seria flush e o check não faria sentido.

- Trainer, board 6♦8♥8♠6♣A♣ com 4♥J♥: gabarito B70, mas a regra de 20/12 (sem flush possível, broadway B100) daria B100. A prática segue o trainer; confirmar com o professor o critério em board com dois pares.

- Trainer, 28/12/2026: board T♦4♣7♦9♣5♣ com 8♥K♥ (sem blocker do flush) tem gabarito B100, pela "exceção específica confirmada" que o painel não detalha. As mãos 24, 26 e 29 de `04-Exercicios.md` voltaram para B100 na prática. Perguntar ao professor o critério da exceção.

- Trainer atualizado (visto em 30/12/2026): a mão 5 de `04-Exercicios.md` (8♠9♠ em 3♦6♣7♦3♠3♣) passou de CHECK para B70. A prática segue o gabarito novo.

<!-- graphify-links:start -->

---

## Ligações

_Gerado a partir do grafo do graphify. Não editar à mão: é sobrescrito na próxima geração._

**Pasta:** [[theory/09-BET-CHECK-BET/README|theory/09-BET-CHECK-BET]]

**Mesma pasta:** [[theory/09-BET-CHECK-BET/09 - BET CHECK BET GUIDELINE|01-Guideline]] · [[theory/09-BET-CHECK-BET/02-VideoAulas|02-VideoAulas]] · [[theory/09-BET-CHECK-BET/03-Solver|03-Solver]] · [[theory/09-BET-CHECK-BET/04-Exercicios|04-Exercicios]] · [[theory/09-BET-CHECK-BET/05-Regras-Consolidadas|05-Regras-Consolidadas]] · [[theory/09-BET-CHECK-BET/07-Changelog|07-Changelog]] · [[theory/09-BET-CHECK-BET/08-Referencias|08-Referencias]] · [[theory/09-BET-CHECK-BET/09-Decisoes|09-Decisoes]]

<!-- graphify-links:end -->
