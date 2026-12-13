# Guia dos splits — Play River

> Módulo 18 — só a parte das frequências. Tudo vem das mãos do trainer em `app/src/data/prat18.ts` (painel "Estratégia da mão"). Onde a base ainda diverge, o guia diz e aponta a pendência. Não é regra nova: é um mapa do que já está registrado.

---

## Como ler um split

O trainer sorteia um RNG de 1 a 100. Cada mão tem uma divisão por faixa:

- **50/50, "RNG 1 a 50 = bet, 51 a 100 = check":** RNG 31 aposta, RNG 76 dá check.
- **75/25:** RNG 1 a 75 aposta, 76 a 100 dá check.
- **Sem check:** a divisão é entre dois sizes (B100 e B40, por exemplo).

O mesmo grupo de mãos, com o mesmo board, sempre tem a mesma divisão. O RNG só decide **qual** lado você joga dessa vez. Responder o outro lado é errar a mão, mesmo que seja uma ação do split.

**Pergunta para se fazer:** o que essa mão quer? Existem só cinco motivos para dividir, e cada um tem a sua frequência.

---

## Os cinco tipos de split

### 1. Reserva de check-raise (mão forte): 50% B100 e 50% check

O check cobre o check-raise: se o BTN apostar, você sobe. O painel escreve "para buscar check-raise se o vilão apostar". Entram:

- **Trinca na dobra simples** (`z17`, `z19`, `o20`, `o27` e outras). Há também trinca em B100 fixo, sem reserva (pendências 17, 23 e 24: ainda não se sabe quais trincas entram na reserva).
- **Flush nuts, flush de K e flush de Q** (carta própria A, K ou Q do naipe): `u31`, `t33`, `t41`, `p12`, `p14`.
- **O que virou nuts no river:** flush do A (`k08`), quadra (`z18`), full house (`p20`), sequência (`p26`).
- **Sequência nuts em board dobrado:** `p16`, `t28`.

O size da aposta é o size alto, B100 (B70 se há high card no river).

### 2. Mão já nuts no turn: 75% bet e 25% check

Quando a mão já era nuts no turn, o check pesa menos: 75% bet.

- Sequência nuts no turn: `p02`, `p27` (B100), `u46` (B70 com high card no river).
- Flush nuts feito no turn: `n21`.

Compare com o tipo 1: nuts feito no **river** vai a 50/50; nuts que já existia no **turn** vai a 75/25.

### 3. Sequência que não é nuts: 75% B40 e 25% check

A sequência feita já no turn, mas que não é a melhor, aposta só B40 (o único size de aposta) em 75%:

- 6-high no turn (`r03`, `o19`, `p19`): B40, 75/25.
- Sequência "para baixo" (`n23`, `n27`): B40, 75/25.
- Sequência no turn em board dobrado (`p10`): B40, 75/25.

### 4. Sequência para cima ou mão superior: 50% B100 e 50% B40, sem check

Aqui não há check. A sequência de cima ou a roda (A-2-3-4-5) divide entre os dois sizes: `n28`, `p11`, `p18`, `t15`, `t34`.

### 5. Bluff e mão fraca

- **Par baixo, pocket abaixo do último par, quatro cartas abertas, sem flush possível:** 50% B100 de blefe e 50% check (`n09`, `n33`, `p17`, `p24` e outras).
- **Com flush possível e quatro cartas para a sequência:** o blefe cai para B70 em 50% (`u1`, `w13`, `m25`). Mãos de valor nesse board também usam 50% B70: flush de K (`p04`), melhor sequência (`m38`).
- **Quarto par com quatro cartas e flush possível:** B40 em 50% (`p25`).
- **Boards dobrados com quatro do mesmo naipe:** B25. Flush baixo 75% B25 (`p13`; quanto mais alto o flush, maior a frequência, e o Q-high vai a 100%) e trinca 50% B25 (`t04`).

---

## Tabela de consulta

| Situação | Split | Exemplo |
|---|---|---|
| Trinca na dobra, flush nuts/K/Q, quadra ou full que virou nuts no river | 50% B100 / 50% check | `z17`, `p14`, `z18`, `p20` |
| Nuts que já era nuts no turn | 75% B100 / 25% check | `p02`, `p27`, `n21` |
| Sequência não nuts no turn | 75% B40 / 25% check | `r03`, `o19`, `n23` |
| Sequência para cima, mão superior ou roda | 50% B100 / 50% B40 | `n28`, `p11`, `p18` |
| Par baixo com quatro abertas, sem flush possível | 50% B100 / 50% check | `n33`, `p17` |
| Último par com quatro abertas e flush possível | 50% B70 / 50% check | `u1`, `w13` |
| Quarto par com quatro abertas e flush possível | 50% B40 / 50% check | `p25` |
| Flush baixo em dobrado com quatro do naipe | 75% B25 / 25% check | `p13` |
| Sequência feita só no river (`w12`) | 50% B70 / 25% B40 / 25% check | `w12` |

---

## O que ainda não fecha

- **Quais trincas entram na reserva de XR** e quais ficam em B100 fixo (pendências 17, 23 e 24).
- **Full house que virou nuts no river** (`p20`) está em 50/50; os outros full houses da base estão em B100 fixo (`n4`, `u47`, `n16`, `m37`).
- **Quarto par B40 em 50%** (`p25`) contra o último par B70 em 50% (`u1`, `w13`, `m25`): o painel manda os dois, mas o motivo da diferença não está dito (pendência 27).
- **Sequência feita só no river:** o coach diz B40 e B100, o trainer (`w12`) diz 50% B70, 25% B40 e 25% check, e a aula diz B25 e B100 (pendência 19). Mãos como `p26` (virou nuts no river, 50/50) e a 9♠7♠ em 8♦6♥A♠Q♦5♥ dependem disso.
- **Straight flush** (`p27`): o painel trata como sequência nuts no turn (75/25).

Em caso de dúvida, vale o painel ao lado do exercício.
