---
tags:
  - tema/trainer
  - tipo/ferramenta
---

# Análise diária de erros do Trainer

Rotina: ~250 mãos por dia no 4BET Trainer, RNG ON (sorteado), todos os cenários marcados. Só os BLUNDERS entram no registro (IMPRECISO e ERRO ficam só na contagem da sessão). Leitura: aba SESSIONS do trainer, "Estudar" da sessão, lista do histórico.

## Fluxo
1. Jogar as 250 mãos.
2. Deixar a sessão aberta em "Estudar"; eu leio os blunders pelo Chrome.
3. Cada erro vira uma linha em `erros.csv` com cenário, posição, mão, ação tomada, ação certa, EV perdido e uma `categoria` (tipo de spot) e `causa` (por que errei).
4. Totais da sessão vão para `sessoes.md`.
5. A cada ~500 mãos, `leaks.md` é refeito: onde o EV perdido se concentra, ranking de categorias e o que estudar.

## Colunas de `erros.csv`
`categoria` = o spot (ex.: "Facing 3bet BTN", "Defesa BB vs SB", "4bet bluff"). `causa` = o padrão do erro (ex.: "fold demais", "call demais", "ignorou blocker", "ignorou stack curto"). Manter poucos valores fixos para dar para contar.

## Treinos
Dois treinos separados: `early_mid` (fase Early e Mid) e `late` (fase Late). A coluna `treino` guarda qual foi. Não misturar os dois na análise de leaks.

## Colunas de `erros.csv` (uma linha por blunder)
- Spot: `treino`, `cenario` (RFI, Facing RFI, Facing 3bet), `hero_pos`, `vilao_pos`, `mao` (classe, ex.: A3o), `naipes` (ex.: As3h).
- Mesa: `hero_bb`, `hero_ko`, `vilao_bb`, `vilao_ko` (bounty em $), `pote_bb`.
- Decisão: `minha_acao`, `acao_certa`, `freq_solver_mao` (frequência % do solver para a mão), `ev_perdido_bb`.
- Torneio: `torneio`, `restantes`, `pagos`, `pct_field`, `media_bb`, `arvore_id`.
- Análise: `categoria` e `causa` (`fold_demais`, `call_demais`, `open_demais`, `shove_demais`, `limp_demais`).
- "Facing 3bet" inclui spots em que o hero abriu e levou 3bet ou shove (a ação "vs ALL IN" da lista).
- Mãos "Hand N (...)" no torneio são mãos salvas do Trainer, sem dados de torneio completos.

## Risk Premium (RP)
- `early_mid`: RP não é lido (pesa pouco).
- `late`: ler o RP de cada blunder na matriz do painel (linha do hero contra o vilão e o inverso) e gravar em `rp_hero_vs_vilao` e `rp_vilao_vs_hero` (%). O RP muda os ranges de call e fold, então entra na análise de leaks do late.

## Como ler a sessão (barato)
1. Chrome aberto na sessão, em "Estudar". No topo, Estatísticas, depois clicar em Blunder: a lista fica só com os blunders.
2. Ler uma por uma por JavaScript numa chamada só (clicar na linha, ler o painel), sem print. Print só se algo na tela não vier em texto.
3. A janela de Estatísticas também mostra a config da sessão (cenários, RNG, dificuldade). Conferir o RNG: a 247 estava RNG OFF.

## Nomes de sessão e notas
- `sessao`: `early_mid-01`, `late-01`... (a numeração do Trainer muda quando entram sessões novas, então não usar).
- RFI no late: `rp_hero_vs_vilao` guarda o RP do hero contra cada seat atrás (ex.: `BTN:2.2 SB:2.3 BB:2.1`). Nos spots com vilão, é o número do hero contra o vilão, e `rp_vilao_vs_hero` o inverso.
- Mãos com 🎲 no Trainer são sorteadas (RNG) e vêm sem % do field, restantes e pagos (colunas em branco).
- Config da sessão late-01: a lista mostrava "RNG GTO" e Close Decisions, a janela de Estatísticas mostrava "RNG OFF · Normal". Não bate; conferir com o dono.

## Tags específicas e relatório (`analisar.py`)
Rodar `python analisar.py` (ou `python analisar.py late`) nesta pasta. O script grava no CSV, sem mexer no resto, quatro colunas derivadas e imprime o ranking por treino:
- `erro_tipo`: ação tomada > ação certa, em tipos (FOLD, CALL, LIMP, OPEN, 3BET, 4BET, SHOVE). Ex.: `FOLD>CALL`.
- `faixa_stack`: stack efetivo (menor entre hero e vilão): <=10, 10-15, 15-20, 20-30, 30-50, 50+ bb.
- `familia_mao`: par baixo/médio/alto, Ax suited/off, Kx suited/off, broadway, conectadas suited, Qx/Jx/Tx, baixas.
- `spot`: hero vs vilão | cenário | faixa de stack. É o tema de estudo (ex.: `SB vs BTN | Facing RFI | 10-15bb`).
Cortes do relatório: posição+cenário, spot, tipo de erro, família de mão e faixa de stack. Só tirar conclusão com n >= 5 por spot. Early_mid e late nunca se misturam.

## Causas (`causa`)
`fold_demais`, `call_demais` (pagou onde devia foldar), `passivo_demais` (pagou onde devia subir ou dar all-in), `open_demais`, `limp_demais`, `3bet_demais`, `4bet_demais`, `shove_demais` (all-in onde devia foldar ou pagar) e `agressao_errada` (subiu ou deu all-in, mas o certo era outra agressão: tamanho ou tipo).
