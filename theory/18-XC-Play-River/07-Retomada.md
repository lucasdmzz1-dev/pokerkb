# Retomada do Play River (11/12/2026)

**Estado:** `app/src/data/prat18.ts` com 420 mãos (lotes `o01` a `o38` e `p01` a `p69`, PRs 181 a 183, 186 e este, já na main). Pendências em `06-Pendencias.md` (até a 30): 17, 18, 19, 23, 24 e 25 trazem os pontos sem resposta do coach.

**Regras de trabalho:** vale sempre a explicação do painel ao lado do exercício (o dono pediu em 12/12); só registrar com certeza e com o ok; mão com pendência ou divergência sai, não se decide. As mãos do trainer estão certas. Merge na main ao fim; resposta curta; poker em inglês.

**Registrada (PR 183, pendência 25):** 9♠T♣ em 6♣2♥7♣8♥6♥ (`p16-q18`), sequência nuts no turn em board dobrado: 50% B100 e 50% check (reserva de XR). Mostra que a sequência nuts no turn usa B100 (não B70), mas a `p02` (board seco, 75/25) e a `u46` (B70, 75/25) seguem como estão.

**Fora da base, sem resposta do trainer:** 9♠7♠ em 8♦6♥A♠Q♦5♥ (sequência nuts que fecha só no river, só três cartas do board na sequência, sem flush). A regra não está definida (liga com a pendência 19); só entra com o painel do trainer e o ok do dono.

## Rascunho do guideline visual (o dono não gostou do layout; não refazer sem pedir)

Correções pedidas: não existe "K na mesa"; a regra é **high card no river** (carta superior às do board, o A vale). Algumas divisões ficaram ruins (painel Valor misturava top pair B100 com 2 pares formados no river B40; painel Blefe não separava o que depende do board).

- **Ordem do size:** (1) 4 cartas para sequência fechadas no turn: B40 único; (2) dois pares no board: B25 / B100; (3) high card no river: B40 / B70; (4) resto: B25 / B100.
- **Valor:** top pair, overpair, dois pares reais, trinca ou melhor em B100 (B70 com high card no river). Trinca na dobra: 50% B100 e 50% check (reserva de XR, critério em aberto). Dois pares formados no river com high card: B40.
- **Second pair:** sempre o menor size, qualquer kicker: B25 (high card no turn), B40 (high card no river). Check na dobra simples ou com 4 para sequência.
- **Third pair e par baixo:** check; B25 só com kicker J+ sem completar draw; underpair com 4 abertas sem flush: 50% B100 e 50% check.
- **Flush:** nuts ou K em 50% B100 e 50% check (B70 com 4 para sequência); abaixo de K com 4 para sequência: B40; board dobrado com 4 do naipe: B25 em 75% a 100% (mais alto, maior a frequência).
- **Sequência:** fechou no river B100 (B40 com flush possível); feita no turn e não nuts: 75% B40 e 25% check; nuts no turn: 75% bet e 25% check em board seco, 50/50 em board dobrado (B100); roda: 50% B100 e 50% B40.
- **Blefe (sem par):** Q, J ou T-high em B100 (A-high fora); 9-high ou menor em B25 (B40 com high card no river); 4 para sequência com flush possível: quase tudo check, só sobra o B40 sem par.

**Guia por board:** `10-Guia-Por-Board.md` (12/12/2026): primeiro o board, depois os sizes possíveis. Substitui o guia dos splits.
**Guia visual por board:** `11-Guia-Visual-Por-Board.html` (abrir no navegador): um cartão por tipo de board, com exemplo e sizes.

Guia dos splits da base inteira: `12-Guia-Splits-Base.md` (texto) e `13-Guia-Visual-Splits-Base.html` (visual).

Guia simples e didático (9 boards, primeira versão): `15-Guia-Simples.html`. Guia simples e completo (14 boards, áudios e guideline do coach, exemplos reais): `16-Guia-Simples-Completo.html`; conferência na pendência 31. Versão compacta de uma página, só regras: `17-Guia-Compacto.html`. Versão só em figuras (uma mão desenhada por regra): `18-Guia-Figuras.html`. Versão por ação, em três caixas por board (aposta / RNG decide / passa): `19-Guia-Bet-ou-Check.html`. Só os splits (RNG decide), agrupados por sorteio, com mão de exemplo: `20-Guia-Splits.html`.
