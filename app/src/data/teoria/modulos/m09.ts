import type { CardCode } from "@/data/mod15"
import type { AbaT, AcaoT, MaoEx, ModuloTeoria } from "@/data/teoria/tipos"

interface SizeRiver {
  size: string
  cor: "claro" | "vermelho" | "verde"
  valor: string
  valorMaos?: MaoEx[]
  bluff: string
  bluffMaos?: MaoEx[]
  extra?: AcaoT[]
}

function river(
  id: string,
  nome: string,
  criterio: string,
  cartas: CardCode[],
  rotulo: string,
  sizes: SizeRiver[],
  regra?: string
): AbaT {
  return {
    id,
    nome,
    criterio,
    blocos: sizes.map((s, i) => ({
      cartas: i === 0 ? cartas : undefined,
      rotulo: i === 0 ? rotulo : undefined,
      grupo: sizes.length > 1 ? s.size : undefined,
      etiqueta: { texto: s.size, cor: s.cor },
      acoes: [
        {
          nome: "Bet por valor",
          cor: "verde" as const,
          texto: s.valor,
          maos: s.valorMaos,
        },
        {
          nome: "Bet de bluff",
          cor: "amarelo" as const,
          texto: s.bluff,
          maos: s.bluffMaos,
        },
        ...(s.extra ?? []),
      ],
    })),
    nota: regra,
  }
}

const m09: ModuloTeoria = {
  slug: "bet-check-bet",
  tema: "Bet Check Bet",
  nome: "Bet Check Bet",
  spot: "Pote single raised · river · bet no flop, check no turn e bet no river",
  tags: ["River", "Range capado", "Value e bluff"],
  videos: [{ id: "_3RgKL4j8RE" }],
  secoes: [
    {
      tipo: "lista",
      titulo: "Em 30 segundos",
      itens: [
        "A linha: bet no flop, check no turn e bet no river. Os dois ranges chegam ao river com limitações.",
        "BTN capado: chega sem os top pairs fortes e as mãos melhores, então o valor dele vai de second pair para cima.",
        "BB capado: quando dá check no river, também perde parte das mãos fortes que deveriam apostar.",
        "Alvo do bluff: qual mão eu quero fazer foldar, a minha mão bloqueia essa mão e ela tem função no range de bluff?",
        "Mão fraca não é motivo: nunca blefe só porque a mão é fraca.",
        "Sizes: o size depende do que o river mudou. Blank usa B70. Carta alta nova, flush, sequência alta ou dobra usam B100 para a polarização, e o B70 fica para as mãos médias.",
        "Blefe sem par: nos rivers dinâmicos vai de B100, inclusive 9 high e low cards. Ficam em check A-high, terceiro par ou pior e os blefes proibidos da lista abaixo.",
        "Valor relativo: não é a força absoluta da mão, é a força contra o range que chega ao river.",
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Por que os ranges chegam capados",
      itens: [
        {
          titulo: "BTN",
          textos: [
            "Bet no flop e check no turn.",
            "Perde parte das mãos fortes que continuariam apostando o turn.",
            "Chega capado de top pairs fortes e mãos melhores.",
            "No river, o valor é de second pair ou melhor.",
          ],
        },
        {
          titulo: "BB",
          textos: [
            "Check no flop, call, check no turn e check no river.",
            "Muitas mãos fortes deveriam apostar o river: top pair, second pair e melhores.",
            "Quando dá check, o range perde parte das mãos fortes.",
          ],
        },
      ],
    },
    {
      tipo: "abas",
      titulo: "O que fazer em cada river",
      intro:
        "Cada dinâmica tem sizes, range de valor e range de bluff próprios. As mãos marcadas como aula são dos exercícios.",
      abas: [
        river(
          "blank",
          "Blank",
          "O river não muda a distribuição. Só existe um size. O alvo do bluff é o Ax, então evite blefar com Ax.",
          ["Qs", "2c", "5h", "6d", "Tc"],
          "Q-2-5-6-T: river blank (aula)",
          [
            {
              size: "B70",
              cor: "verde",
              valor:
                "Second pair ou melhor, conforme a regra do board. O segundo par do flop só vira valor quando vêm blanks depois. Terceiro par não pertence ao range de valor.",
              valorMaos: [{ nome: "Second pair", cartas: ["Jh", "Th"] }],
              bluff:
                "Qx ou pior e mãos que atacam o Ax. Pares não viram blefe: preserve o showdown.",
              bluffMaos: [{ nome: "K9 de ouros (aula)", cartas: ["Kd", "9d"] }],
              extra: [
                {
                  nome: "Check",
                  cor: "branco",
                  texto:
                    "Ax não blefa: bloqueia exatamente o range que você quer fazer foldar.",
                  maos: [{ nome: "A9 (aula)", cartas: ["Ac", "9s"] }],
                },
              ],
            },
          ]
        ),
        river(
          "ax",
          "Dinâmico Ax",
          "Quando bate um ás no river, o Ax vira valor. O alvo do bluff muda para Kx e pares médios, e não o Ax. Não blefe automaticamente com Ax ou Kx.",
          ["6c", "As", "Ks", "2d", "Ad"],
          "6-A-K-2-A: o ás dobra no river (aula)",
          [
            {
              size: "B70",
              cor: "verde",
              valor:
                "Top pair com kicker abaixo de T. Com flush possível no board, top pair usa B70 mesmo com kicker alto. Na aula, 88 aposta por valor: o valor é relativo ao range do adversário (dúvida aberta com o coach).",
              valorMaos: [{ nome: "88 (aula)", cartas: ["8h", "8c"] }],
              bluff: "Sem blefe neste size: o blefe sem par vai de B100.",
            },
            {
              size: "B100",
              cor: "vermelho",
              valor: "Top pair com kicker T ou maior, e mãos melhores.",
              bluff:
                "Blefe sem par, como Q high ou menor. Evite blefar com Ax e Kx, porque eles bloqueiam o range que você quer atacar.",
              bluffMaos: [{ nome: "Q high", cartas: ["Qh", "Jh"] }],
            },
          ]
        ),
        river(
          "flush",
          "Dinâmico flush",
          "Rivers dinâmicos permitem mais polarização, e as mãos mais fortes usam sizes maiores. Os bluffs de B100 precisam de blockers relevantes.",
          ["Ks", "9d", "4d", "2c", "7d"],
          "K-9-4-2-7: o flush de ouros completa (ilustrativo)",
          [
            {
              size: "B70",
              cor: "verde",
              valor:
                "Top pair que deu check no turn e os 5 melhores second pairs ou melhor.",
              valorMaos: [
                { nome: "Top pair", cartas: ["Kc", "Qc"] },
                { nome: "Second pair", cartas: ["Ah", "9c"] },
              ],
              bluff: "Sem blefe neste size: o blefe sem par vai de B100.",
            },
            {
              size: "B100",
              cor: "vermelho",
              valor: "Dois pares ou melhor que acertaram o river, e flushes.",
              valorMaos: [
                { nome: "Flush", cartas: ["Ad", "5d"] },
                { nome: "Dois pares", cartas: ["7c", "4c"] },
              ],
              bluff:
                "Blefe sem par: bons blockers do flush e broadways com o naipe do board. Com três do naipe no board o trainer manda B100 mesmo sem blocker; o blocker é exigido quando o flush já está completo no board.",
              bluffMaos: [{ nome: "Broadway com ♦", cartas: ["Jd", "Ts"] }],
            },
          ]
        ),
        river(
          "highcard",
          "Dinâmico high card",
          "Na aula, o T conta como broadway: a classificação segue a guideline, e não só a carta isolada. Ajuste do professor: o blefe sem par, inclusive low cards, vai de B100.",
          ["5d", "Qc", "As", "7d", "Ks"],
          "5-Q-A-7-K: carta alta no river (aula)",
          [
            {
              size: "B70",
              cor: "verde",
              valor: "Second pair.",
              valorMaos: [{ nome: "Second pair", cartas: ["Kh", "Th"] }],
              bluff: "Sem blefe neste size: o blefe sem par vai de B100.",
            },
            {
              size: "B100",
              cor: "vermelho",
              valor: "Top pair ou melhor.",
              valorMaos: [{ nome: "Top pair", cartas: ["Ah", "Jd"] }],
              bluff: "Blefe sem par: broadways, 9 high e low cards.",
              bluffMaos: [
                { nome: "T6 de paus (aula)", cartas: ["Tc", "6c"] },
                { nome: "Low cards", cartas: ["4h", "3h"] },
              ],
            },
          ]
        ),
        river(
          "sequencia",
          "Dinâmico sequência",
          "Os blockers têm papel importante nos bluffs de size alto.",
          ["9s", "8d", "3c", "2h", "6c"],
          "9-8-3-2-6: a sequência completa (ilustrativo)",
          [
            {
              size: "B70",
              cor: "verde",
              valor:
                "Top pair, second pair e dois pares. Com quatro cartas para sequência no board, um par isolado fica em check (no trainer, até o top pair), e os dois melhores dois pares ou melhor vão de B70. Com flush possível, só dois pares que cobram dois pares piores ou melhor.",
              valorMaos: [
                { nome: "Top pair", cartas: ["Ah", "9h"] },
                { nome: "Second pair", cartas: ["Kc", "8c"] },
                { nome: "Dois pares", cartas: ["9h", "8h"] },
              ],
              bluff:
                "Blefe sem blocker da sequência (Q high, por exemplo). Visto no trainer com 9♦Q♣ em 2-4-7-6-3 (o exemplo da carta usa outro board).",
              bluffMaos: [{ nome: "Q high", cartas: ["Qh", "Jh"] }],
            },
            {
              size: "B100",
              cor: "vermelho",
              valor: "Sequências ou melhor.",
              valorMaos: [{ nome: "Sequência", cartas: ["7h", "5h"] }],
              bluff: "Blefe sem par autorizado: blockers da sequência.",
              bluffMaos: [{ nome: "Blocker do 7", cartas: ["Kc", "7c"] }],
            },
          ]
        ),
        river(
          "dobra",
          "Dinâmico dobra de carta",
          "Quando a carta dobra, o size maior fica polarizado: valor muito forte e blefes sem par. Se o board já está duplamente dobrado (K-Q-K-Q-7), a carta isolada no river é blank, sem POT.",
          ["Ks", "9d", "4c", "2h", "9c"],
          "K-9-4-2-9: o 9 dobra no river (ilustrativo)",
          [
            {
              size: "B70",
              cor: "verde",
              valor: "Top pair e second pair.",
              valorMaos: [
                { nome: "Top pair", cartas: ["Ah", "Kd"] },
                { nome: "Second pair", cartas: ["Ah", "4h"] },
              ],
              bluff: "Sem blefe neste size: o blefe sem par vai de B100.",
            },
            {
              size: "B100",
              cor: "vermelho",
              valor:
                "Trincas próprias ou melhor: uma carta na mão com o par do board. Trinca do board feita no river: blefe com broadway vai de B100 e low cards conectadas fazem check.",
              valorMaos: [{ nome: "Trinca", cartas: ["Th", "9h"] }],
              bluff: "Blefe sem par: broadways e low cards.",
              bluffMaos: [
                { nome: "Broadway", cartas: ["Jh", "Th"] },
                { nome: "Low cards", cartas: ["6h", "5h"] },
              ],
            },
          ]
        ),
      ],
    },
    {
      tipo: "lista",
      titulo: "Ficam em check",
      itens: [
        "A-high: fica em check. Única exceção: B100 (ou all-in proporcional) quando a carta alta do river cria sequência alta e completa flush ao mesmo tempo, e o próprio ás bloqueia o naipe do flush. Só sequência, só flush ou flush que já existia não autorizam.",
        "Pares: não viram blefe, preserve o showdown.",
        "Offsuit com flush completado: precisa do blocker do naipe do flush para blefar.",
        "K-high em board A-high: não blefa.",
        "Q-high em board K-high: não blefa.",
        "Terceiro par ou pior: fica em check.",
      ],
    },
    {
      tipo: "lista",
      titulo: "Stack, all-in e flush de quatro cartas",
      itens: [
        "Stack: o treino atual é com 40 BB.",
        "All-in proporcional: quando o valor da aposta passa de 50% do stack, converta para all-in. Exatamente 50% não aciona.",
        "Quatro cartas do mesmo naipe: na linha descontínua, a aposta de flush é com flush em 9 ou maior. Se o 8 e o 9 do naipe estão juntos no board, o mínimo passa a flush em 7. Se só um deles está no board, continua em 9.",
        "Linha contínua Bet Bet Bet: o mínimo não se estende, e lá é flush em K ou A.",
        "POT: B100 nas mudanças de carta alta, novo flush, sequência alta ou nova dobra do river. Conexão baixa isolada não autoriza POT.",
      ],
    },
    {
      tipo: "lista",
      titulo: "Regras de bolso",
      itens: [
        "Ranges capados: blefe nessas linhas.",
        "Alvo do bluff: defina antes de escolher a mão.",
        "Blocker depende do alvo: se quer fazer o Ax foldar, evite blefar com Ax. Se quer fazer o Kx foldar, evite blefar com Kx.",
        "Top pair e second pair: podem ser value bet, porque a força é relativa ao range que chega ao river.",
        "Rivers dinâmicos: têm mais divisão de sizes.",
        "B100 de bluff: nos dinâmicos o blefe sem par vai de B100 (ajuste do professor), com blockers quando a dinâmica pede.",
        "Size: depende do que o river mudou. Blank é B70, e carta alta nova, flush, sequência alta ou dobra são B100.",
        "B70: para mãos médias e para bluffs que atacam os folds naturais.",
        "Valor: não é a força absoluta da mão, é definido contra o range do adversário.",
      ],
    },
  ],
}

export default m09
