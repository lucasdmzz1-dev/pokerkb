import {
  POTE_FLOP,
  fmt,
  r2,
  type AcaoRiver,
  type Passo,
  type SituacaoRiver,
} from "@/data/pratRiver"

// Módulo 18 (XC e Play River): o BTN abre, o BB (herói) paga, dá check-call no flop, o
// turn termina em check-check e o herói age primeiro no river (linha XC-XX-B).
// As mãos 1 a 6 e os exercícios 7 e 8 vêm de `theory/18-XC-Play-River/04-Exercicios.md`
// (boards e naipes lidos no vídeo da aula). Os boards dos exercícios 9 e 10 não têm
// naipe na teoria e são ilustrativos.

const PRIMEIRA: AcaoRiver[] = [
  "CHECKCALL",
  "CHECKFOLD",
  "B25",
  "B40",
  "B70",
  "B100",
]
const ENFRENTA: AcaoRiver[] = ["CALL", "FOLD"]

function xc(c: number, efetivo = 40) {
  return {
    pote: r2(POTE_FLOP * (1 + 2 * c)),
    stack: r2(efetivo - 2 - POTE_FLOP * c),
    c,
  }
}

function passos(c: number, bet?: number): Passo[] {
  const p: Passo[] = [
    { nome: "BTN", acao: "Raise 2" },
    { nome: "SB", acao: "Fold" },
    { nome: "BB", acao: "Call" },
    { rua: "Flop" },
    { nome: "BB", acao: "Check" },
    { nome: "BTN", acao: `Bet ${fmt(POTE_FLOP * c)}` },
    { nome: "BB", acao: "Call" },
    { rua: "Turn" },
    { nome: "BB", acao: "Check" },
    { nome: "BTN", acao: "Check" },
    { rua: "River" },
  ]
  if (bet !== undefined) {
    p.push({ nome: "BB", acao: "Check" })
  }
  return p
}

function primeira(
  base: Omit<
    SituacaoRiver,
    "heroPos" | "vilaoPos" | "pote" | "stack" | "passos" | "acaoVilao" | "acoes"
  >,
  c: number,
  efetivo = 40
): SituacaoRiver {
  const { pote, stack } = xc(c, efetivo)
  return {
    ...base,
    heroPos: "BB",
    vilaoPos: "BTN",
    pote,
    stack,
    passos: passos(c),
    acaoVilao: "",
    acoes: PRIMEIRA,
  }
}

function enfrenta(
  base: Omit<
    SituacaoRiver,
    "heroPos" | "vilaoPos" | "pote" | "stack" | "passos" | "acaoVilao" | "acoes"
  >,
  c: number
): SituacaoRiver {
  const { pote, stack } = xc(c)
  const bet = r2((pote * 2) / 3)
  return {
    ...base,
    heroPos: "BB",
    vilaoPos: "BTN",
    pote,
    stack: r2(stack),
    passos: passos(c, bet),
    acaoVilao: `Bet ${fmt(bet)}`,
    acoes: ENFRENTA,
  }
}

// Variações das mãos da aula: em cada board, outras mãos da mesma categoria que o
// instrutor cita (todos os A-x em pote, K-x em B25, bluff com 6-x, 4-x em check-call...).
// Cada linha é [id, mão, resposta, classe, porque, também aceita].
type Linha = [string, [string, string], AcaoRiver, string, string, AcaoRiver[]?]

function lote(
  tipo: string,
  board: string[],
  c: number,
  efetivo: number,
  ilustrativo: boolean,
  linhas: Linha[]
): SituacaoRiver[] {
  return linhas.map(([id, hero, certa, classe, porque, aceita]) =>
    primeira(
      {
        id,
        tipo,
        board,
        hero,
        certa,
        aceita,
        classe,
        porque,
        ilustrativo: ilustrativo || undefined,
      },
      c,
      efetivo
    )
  )
}

const variacoes18: SituacaoRiver[] = [
  // Mão 1 (A-6-K-Q-9): o BTN está capado e o T-J fez sequência.
  ...lote("Sequência", ["Ad", "6c", "Kh", "Qs", "9d"], 1 / 3, 40, false, [
    [
      "v1-a1",
      ["Ac", "3h"],
      "B100",
      "Top pair",
      "todos os A-x vão em pote: o range do BTN está capado e o top pair virou o nuts.",
    ],
    [
      "v1-a2",
      ["Ah", "7s"],
      "B100",
      "Top pair",
      "todos os A-x vão em pote, mesmo com kicker ruim. Não é mão de bloco.",
    ],
    [
      "v1-a3",
      ["As", "4h"],
      "B100",
      "Top pair",
      "o top pair é a mão para pôr o máximo de fichas contra esse range capado.",
    ],
    [
      "v1-k1",
      ["Ks", "3d"],
      "B25",
      "Second pair",
      "o K-x aposta B25 em frequência muito alta e extrai de Q-x e 9-x.",
    ],
    [
      "v1-k2",
      ["Kd", "2c"],
      "B25",
      "Second pair",
      "second pair é valor: aposta baixo e extrai de pares médios e de A-x.",
    ],
    [
      "v1-k3",
      ["Kc", "5s"],
      "B25",
      "Second pair",
      "o K-x aposta B25. O pote só vale para os A-x.",
    ],
    [
      "v1-b1",
      ["6s", "2s"],
      "B100",
      "Bluff com 6-x",
      "sem bluff natural (o T-J fez sequência), o 6-x blefa em pote e ataca 9-x e Q-x.",
    ],
    [
      "v1-b2",
      ["6h", "3h"],
      "B100",
      "Bluff com 6-x",
      "o bluff vem do 6-x, sempre em pote.",
    ],
    [
      "v1-b3",
      ["6d", "4s"],
      "B100",
      "Bluff com 6-x",
      "sem bluff natural, o par baixo vira bluff no size alto.",
    ],
    [
      "v1-f1",
      ["8h", "7h"],
      "B100",
      "Float com backdoor",
      "os floats com backdoor blefam em pote e atacam 9-x e Q-x.",
    ],
    [
      "v1-f2",
      ["8c", "7c"],
      "B100",
      "Float com backdoor",
      "float com backdoor de flush: bluff em pote.",
    ],
    [
      "v1-f3",
      ["8d", "7d"],
      "B100",
      "Float com backdoor",
      "float com backdoor de flush: bluff em pote.",
    ],
    [
      "v1-q1",
      ["Qd", "8d"],
      "CHECKCALL",
      "Third pair",
      "o Q-x passa a ser mais check-call.",
    ],
    [
      "v1-q2",
      ["Qh", "4c"],
      "CHECKCALL",
      "Third pair",
      "o Q-x passa a ser mais check-call.",
    ],
    [
      "v1-q3",
      ["Qc", "7d"],
      "CHECKCALL",
      "Third pair",
      "o Q-x passa a ser mais check-call.",
    ],
  ]),
  // Mão 2 (7-9-K-J-6): quase não há bluff natural, o par vira bluff.
  ...lote("Sequência", ["7d", "9s", "Kh", "Jc", "6c"], 0.25, 40, false, [
    [
      "v2-p3",
      ["2d", "2c"],
      "B100",
      "Par baixo sem bluff natural",
      "bluff de par é sempre no size mais alto.",
    ],
    ["v2-k1", ["Ks", "4s"], "B100", "Top pair", "K-x ou melhor aposta pote."],
    ["v2-k2", ["Kd", "3c"], "B100", "Top pair", "K-x ou melhor aposta pote."],
    ["v2-k3", ["Ks", "2c"], "B100", "Top pair", "K-x ou melhor aposta pote."],
    ["v2-j1", ["Jd", "4d"], "B25", "Second pair", "o J-x aposta B25."],
    ["v2-j2", ["Jh", "3h"], "B25", "Second pair", "o J-x aposta B25."],
    ["v2-j3", ["Js", "2s"], "B25", "Second pair", "o J-x aposta B25."],
  ]),
  // Mão 3 (9-Q-6-3-Q): muitos bluffs disponíveis, o size alto pode passar do pote.
  ...lote("Dobra", ["9d", "Qd", "6h", "3h", "Qh"], 0.4, 40, false, [
    [
      "v3-q1",
      ["Qs", "8c"],
      "B100",
      "Trinca com muitos draws bustados",
      "há muitos bluffs disponíveis, então o valor toma call e o size alto é pote ou mais.",
    ],
    [
      "v3-q2",
      ["Qc", "4s"],
      "B100",
      "Trinca com muitos draws bustados",
      "a dama aposta alto, e aqui o alto é muito alto.",
    ],
    [
      "v3-q3",
      ["Qs", "2c"],
      "B100",
      "Trinca com muitos draws bustados",
      "a dama aposta alto: dá para passar do pote.",
    ],
  ]),
  // Mão 4 (J-Q-4-J-3): na dobra, trinca vai no alto e o resto no baixo.
  ...lote("Dobra", ["Jd", "Qc", "4d", "Jh", "3s"], 0.5, 40, false, [
    [
      "v4-t1",
      ["Jc", "7h"],
      "B100",
      "Trinca",
      "na dobra, o que vira trinca vai no size alto.",
    ],
    [
      "v4-t2",
      ["Js", "5h"],
      "B100",
      "Trinca",
      "na dobra, o que vira trinca vai no size alto.",
    ],
    [
      "v4-t3",
      ["Jc", "2c"],
      "B100",
      "Trinca",
      "na dobra, o que vira trinca vai no size alto.",
    ],
    [
      "v4-q1",
      ["Qs", "7c"],
      "B25",
      "Q-x",
      "o que não é trinca vai no size baixo: o Q-x extrai de 55 a TT e de A high. O B40 também serve.",
      ["B40"],
    ],
    [
      "v4-q2",
      ["Qh", "6d"],
      "B25",
      "Q-x",
      "o Q-x faz bloco: na dobra simples o top pair usa B25, e o B40 também serve.",
      ["B40"],
    ],
    [
      "v4-q3",
      ["Qd", "5h"],
      "B25",
      "Q-x",
      "o Q-x extrai de pares menores e de A high, no size baixo.",
      ["B40"],
    ],
    [
      "v4-b1",
      ["Kd", "Td"],
      "B100",
      "Flush draw bustado",
      "bluff ruim vai em pote: flush draw bustado e K-T.",
    ],
    ["v4-b2", ["Kh", "Ts"], "B100", "K-T", "bluff ruim vai em pote."],
    [
      "v4-b3",
      ["Td", "8d"],
      "B100",
      "Flush draw bustado",
      "bluff ruim vai em pote: T high ou maior ataca poucas mãos.",
    ],
    [
      "v4-l1",
      ["6c", "5c"],
      "B25",
      "Bluff de low cards",
      "o bluff de low cards ataca mais mãos e vai no size baixo.",
    ],
    [
      "v4-l2",
      ["8c", "7c"],
      "B25",
      "Bluff de low cards",
      "9 high ou menor faz foldar muitas mãos: size baixo.",
    ],
    [
      "v4-l3",
      ["7h", "5s"],
      "B25",
      "Bluff de low cards",
      "9 high ou menor faz foldar muitas mãos: size baixo.",
    ],
    [
      "v4-l4",
      ["9s", "8h"],
      "B25",
      "Bluff de 9 high",
      "9 high ou menor vai no size baixo.",
    ],
    [
      "v4-c1",
      ["5s", "4s"],
      "CHECKCALL",
      "4-x",
      "4-x com kicker que não bloqueia bluff paga, de 4-2 a 4-8.",
    ],
    [
      "v4-c2",
      ["4c", "6h"],
      "CHECKCALL",
      "4-x",
      "4-x com kicker que não bloqueia bluff paga, de 4-2 a 4-8.",
    ],
    [
      "v4-c3",
      ["4s", "7s"],
      "CHECKCALL",
      "4-x",
      "4-x com kicker que não bloqueia bluff paga, de 4-2 a 4-8.",
    ],
    ["v4-f1", ["Ac", "9h"], "CHECKFOLD", "A high", "o A-9 off é check-fold."],
    [
      "v4-f2",
      ["Ah", "8c"],
      "CHECKFOLD",
      "A high",
      "A high sem par é check-fold.",
    ],
    [
      "v4-f3",
      ["Tc", "4c"],
      "CHECKFOLD",
      "4-x que bloqueia bluff",
      "o 4-9 e o 4-T são péssimos calls: bloqueiam o que o BTN blefa.",
    ],
    [
      "v4-f4",
      ["4h", "9h"],
      "CHECKFOLD",
      "4-x que bloqueia bluff",
      "o 9 é carta que o BTN blefa: o 4-9 é péssimo call.",
    ],
  ]),
  // Mão 6 (J-6-T-3-5): blank. Os J-x vão all-in com 18bb, e o botão de all-in não existe aqui.
  ...lote("Blank", ["Jh", "6d", "Ts", "3c", "5c"], 1 / 3, 18, false, [
    [
      "v6-t1",
      ["Tc", "8h"],
      "B25",
      "Second pair no blank",
      "todos os T-x apostam B25: é mão boa, não absoluta.",
    ],
    [
      "v6-t2",
      ["Th", "2h"],
      "B25",
      "Second pair no blank",
      "todos os T-x apostam B25: extraem de pares médios e de A-x.",
    ],
    [
      "v6-t3",
      ["Td", "7c"],
      "B25",
      "Second pair no blank",
      "todos os T-x apostam B25.",
    ],
    [
      "v6-b1",
      ["9h", "8h"],
      "B25",
      "9 high",
      "no blank, o bluff de 9 high ou menor vai no B25.",
    ],
    [
      "v6-b2",
      ["9d", "2d"],
      "B25",
      "9 high",
      "no blank, o bluff de 9 high ou menor vai no B25.",
    ],
    [
      "v6-b3",
      ["8s", "2s"],
      "B25",
      "8 high",
      "no blank, o bluff de 9 high ou menor vai no B25.",
    ],
    [
      "v6-q1",
      ["Qh", "9c"],
      "B100",
      "Q high",
      "no blank, o bluff de J high e Q high vai no size alto.",
    ],
    [
      "v6-q2",
      ["Qd", "8h"],
      "B100",
      "Q high",
      "no blank, o bluff de J high e Q high vai no size alto.",
    ],
    [
      "v6-q3",
      ["Qs", "2d"],
      "B100",
      "Q high",
      "no blank, o bluff de J high e Q high vai no size alto.",
    ],
    ["v6-c1", ["6h", "2h"], "CHECKCALL", "6-x", "6-2, 6-4, 6-7 e 6-8 pagam."],
    ["v6-c2", ["6s", "7c"], "CHECKCALL", "6-x", "6-2, 6-4, 6-7 e 6-8 pagam."],
    ["v6-c3", ["6c", "8h"], "CHECKCALL", "6-x", "6-2, 6-4, 6-7 e 6-8 pagam."],
    [
      "v6-f1",
      ["9d", "6c"],
      "CHECKFOLD",
      "6-9",
      "o 9 é carta que o BTN blefa: o 6-9 é fold.",
    ],
  ]),
  // Guideline por runout. Os boards a partir daqui são ilustrativos, só a regra vem da aula.
  ...lote(
    "High card no turn",
    ["Qd", "5c", "2h", "Ks", "8d"],
    1 / 3,
    40,
    true,
    [
      [
        "v7-1",
        ["Kc", "7h"],
        "B100",
        "Top pair",
        "top pairs ou melhor vão no size alto, que com a high card no turn é o pote.",
      ],
      [
        "v7-4",
        ["Jc", "3c"],
        "B100",
        "J high",
        "bluff de high cards, menos A high, vai no size alto.",
      ],
      [
        "v7-5",
        ["9s", "7c"],
        "B25",
        "9 high",
        "bluff de 9 high ou menor vai no size baixo.",
      ],
    ]
  ),
  ...lote(
    "High card no river",
    ["Qd", "5c", "2h", "8s", "Kd"],
    1 / 3,
    40,
    true,
    [
      [
        "v8-1",
        ["Kc", "7h"],
        "B70",
        "Top pair",
        "com a high card no river o size alto desce para B70.",
      ],
      [
        "v8-4",
        ["Jc", "3c"],
        "B70",
        "J high",
        "bluff de J high e Q high vai no size alto, que aqui é B70.",
      ],
      [
        "v8-5",
        ["9s", "7c"],
        "B40",
        "9 high",
        "bluff de 9 high ou menor vai no size baixo, que aqui é B40.",
      ],
    ]
  ),
  ...lote(
    "Sequência de low cards",
    ["Qs", "8d", "7c", "5h", "6s"],
    1 / 3,
    40,
    true,
    [
      [
        "v9-4",
        ["9c", "2d"],
        "B100",
        "Sequência feita",
        "o BTN tem poucas sequências quando ela vem de low cards: a sequência vai no B100 e os dois pares no B25.",
      ],
      [
        "v9-5",
        ["4c", "2d"],
        "B100",
        "Sequência feita",
        "o BTN tem poucas sequências quando ela vem de low cards: a sequência vai no B100 e os dois pares no B25.",
      ],
      [
        "v9-6",
        ["9h", "Kd"],
        "B100",
        "Sequência feita",
        "o BTN tem poucas sequências quando ela vem de low cards: a sequência vai no B100 e os dois pares no B25.",
      ],
      [
        "v9-7",
        ["4d", "Jc"],
        "B100",
        "Sequência feita",
        "o BTN tem poucas sequências quando ela vem de low cards: a sequência vai no B100 e os dois pares no B25.",
      ],
    ]
  ),
  // Q-9-2-T-J (aula, ilustrativo): a sequência vem de Broadway. O BTN tem muito K-x, então só
  // o K aposta por valor (B100) e o 8 vai de check-call.
  ...lote(
    "Sequência de Broadway",
    ["Qd", "9c", "2s", "Th", "Jc"],
    1 / 3,
    40,
    true,
    [
      [
        "v10-1",
        ["Ks", "4c"],
        "B100",
        "Sequência no K",
        "quando a sequência vem de Broadway o BTN tem muito K-x: só o K aposta por valor, em B100.",
      ],
      [
        "v10-2",
        ["Kh", "3d"],
        "B100",
        "Sequência no K",
        "quando a sequência vem de Broadway o BTN tem muito K-x: só o K aposta por valor, em B100.",
      ],
      [
        "v10-5",
        ["Kd", "6s"],
        "B100",
        "Sequência no K",
        "quando a sequência vem de Broadway o BTN tem muito K-x: só o K aposta por valor, em B100.",
      ],
      [
        "v10-6",
        ["Kc", "5h"],
        "B100",
        "Sequência no K",
        "quando a sequência vem de Broadway o BTN tem muito K-x: só o K aposta por valor, em B100.",
      ],
    ]
  ),
]

// As 25 mãos do estudo guiado do time (solver com correções do professor). Aqui o
// coach só distingue check de bet, então o botão é CHECK e não check-call ou check-fold.
// Os pots da ferramenta usam outro modelo de ante e de flop; o da prática segue o do site.
const ACOES_COACH: AcaoRiver[] = ["CHECK", "B25", "B40", "B70", "B100"]

function coach(
  id: string,
  tipo: string,
  board: string[],
  hero: [string, string],
  certa: AcaoRiver,
  classe: string,
  porque: string,
  rngSplit?: SituacaoRiver["rng"]
): SituacaoRiver {
  return {
    ...primeira(
      { id, tipo, board, hero, certa, classe, porque, rng: rngSplit },
      0.5
    ),
    acoes: ACOES_COACH,
  }
}

const FLUSH_UM_PAR =
  "quatro cartas do mesmo naipe têm prioridade: mão com apenas um par fica em check."
const DOBRA_SIMPLES =
  "dobra simples no board: a força relativa da mão define o size. Os pares abaixo do segundo par ficam em check."
const PAR_ABAIXO =
  "par abaixo da faixa de valor preserva showdown: não é air e não vira blefe automaticamente."
const RIVER_B40 =
  "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker e mesmo com draws bustados."
const SECOND_PAIR =
  "correção final do professor: second pairs sempre usam o menor size da situação (B25), qualquer kicker e mesmo com draws bustados."

const coach18: SituacaoRiver[] = [
  coach(
    "t01-flush-air",
    "Flush",
    ["Td", "6h", "8d", "Qc", "Kd"],
    ["7h", "5s"],
    "B25",
    "Air sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "t02-second-pair",
    "High card no river",
    ["6h", "4d", "Qd", "Ac", "Kh"],
    ["2d", "Kd"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "t03-flush-par",
    "Flush",
    ["6c", "9c", "3c", "Th", "4c"],
    ["4s", "7h"],
    "CHECK",
    "Um par",
    FLUSH_UM_PAR
  ),
  coach(
    "t04-trinca-flush",
    "Flush",
    ["Tc", "Kc", "Ac", "Td", "3c"],
    ["8d", "Th"],
    "B25",
    "Trinca em board dobrado com quatro do mesmo naipe",
    "trinca é o mínimo de valor confirmado nesse board: 50% B25 e 50% check.",
    { ate: 50, acao: "B25", senao: "CHECK" }
  ),
  coach(
    "t05-flush-par",
    "Flush",
    ["Ad", "6d", "9d", "5d", "Ts"],
    ["4s", "6s"],
    "CHECK",
    "Um par",
    FLUSH_UM_PAR
  ),
  coach(
    "t06-dobra",
    "Dobra",
    ["7s", "2d", "8c", "9c", "9s"],
    ["Qs", "2h"],
    "CHECK",
    "Dois pares com a dobra do board",
    DOBRA_SIMPLES
  ),
  coach(
    "t07-blank-par",
    "Blank",
    ["Td", "3d", "Th", "8c", "5h"],
    ["2s", "2d"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "t08-dobra",
    "Dobra",
    ["3c", "Ks", "Qs", "3s", "Ah"],
    ["7d", "Qc"],
    "CHECK",
    "Segundo par na dobra",
    DOBRA_SIMPLES
  ),
  // O estudo justifica o check pelo corte de kicker J, que parecia equívoco (deixaria só o
  // Q-J). O áudio do coach (12/11/2026) dá outro motivo: o ás no river é carta muito ruim
  // e a estratégia vai para bet muito alto ou check. Por isso a explicação aqui é a do áudio.
  coach(
    "t09-third-pair",
    "High card no river",
    ["Kd", "Qc", "7h", "5h", "As"],
    ["Td", "Qs"],
    "CHECK",
    "Third pair em board com ás no river",
    "o kicker T está abaixo do J, então esse third pair fica fora dos melhores third pairs, que compõem o B25. O ás no river também é uma carta muito ruim para o BB: a estratégia tende a ir para um bet muito alto ou check."
  ),
  coach(
    "t10-trinca",
    "Dobra",
    ["9s", "6d", "4c", "4s", "7d"],
    ["Ts", "4h"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "t11-high-card",
    "High card no river",
    ["2h", "4c", "2d", "5d", "Tc"],
    ["6h", "Kh"],
    "B70",
    "Bluff sem par",
    "o bluff sem par com high card alta vai no size alto, que aqui é B70."
  ),
  coach(
    "t12-dobra",
    "Dobra",
    ["Ks", "8d", "5d", "Qc", "Qh"],
    ["5h", "8s"],
    "CHECK",
    "Dois pares abaixo da dobra do board",
    DOBRA_SIMPLES
  ),
  coach(
    "t13-trinca",
    "Dobra",
    ["9c", "Ks", "Ad", "9h", "7c"],
    ["9d", "2d"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "t14-second-pair",
    "Blank",
    ["6s", "2h", "Ah", "4s", "7c"],
    ["Js", "7h"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "t15-sequencia",
    "Sequência",
    ["5d", "Ts", "4h", "2h", "6s"],
    ["2d", "3d"],
    "B100",
    "Sequência com quatro cartas abertas, sem flush",
    "sequência para cima ou mão superior: 50% B100 e 50% B40. Sem check neste split.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "t16-dobra-tp",
    "Dobra",
    ["5h", "Jh", "3c", "Th", "5d"],
    ["8h", "Jc"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "t17-flush-dois-pares",
    "Flush",
    ["2d", "As", "Ad", "5d", "6d"],
    ["Kh", "2s"],
    "CHECK",
    "Dois pares em board dobrado com quatro do mesmo naipe",
    "dois pares e as demais mãos fora do range de aposta ficam em check."
  ),
  coach(
    "t18-flush-par",
    "Flush",
    ["3d", "7h", "6s", "Js", "Ts"],
    ["Kc", "3s"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "t19-dobra",
    "Dobra",
    ["8c", "5s", "4c", "8s", "2c"],
    ["4h", "Ah"],
    "CHECK",
    "Dois pares abaixo da dobra do board",
    DOBRA_SIMPLES
  ),
  coach(
    "t20-flush-par",
    "Flush",
    ["As", "Ts", "7s", "3c", "Qd"],
    ["5s", "3d"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "t21-flush-par",
    "Flush",
    ["Qd", "6s", "Ah", "8h", "Th"],
    ["6h", "4s"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "t22-sequencia-flush",
    "Sequência",
    ["Tc", "9s", "7d", "Js", "Qs"],
    ["Kd", "8d"],
    "B40",
    "Sequência feita com flush possível",
    "quatro cartas para sequência no river com flush possível: a mão feita aposta por valor em B40."
  ),
  coach(
    "t23-a-high",
    "Dobra",
    ["Kd", "2s", "5c", "Ks", "3c"],
    ["8d", "Ah"],
    "CHECK",
    "A high em board dobrado",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "t24-dois-pares",
    "Blank",
    ["7c", "3c", "Ks", "9d", "2d"],
    ["2s", "7s"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto, e dois pares reais usam B100."
  ),
  coach(
    "t25-flush-top-pair",
    "Flush",
    ["5c", "Ad", "4h", "2d", "Qd"],
    ["6d", "As"],
    "CHECK",
    "Top pair com quatro para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  // Boards mais difíceis (dobra, flush e second pair em boards novos). Só entram mãos
  // cuja categoria já foi corrigida pelo professor nos estudos acima: mesma regra, outro board.
  coach(
    "n1-trinca",
    "Dobra",
    ["Js", "8d", "3h", "3s", "6c"],
    ["3d", "Ah"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "n2-trinca",
    "Dobra",
    ["Qh", "7s", "7c", "2d", "9h"],
    ["7d", "Kc"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "n3-trinca",
    "Dobra",
    ["Ac", "5h", "5d", "Td", "8s"],
    ["5s", "Kd"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "n4-full",
    "Dobra",
    ["Ks", "8d", "8c", "Kh", "4s"],
    ["8h", "2c"],
    "B100",
    "Full house",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "n5-tp-dobra",
    "Dobra",
    ["Qs", "9h", "4c", "4d", "2h"],
    ["Qc", "8d"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "n6-second-pair",
    "Blank",
    ["Kc", "9d", "4s", "Th", "2c"],
    ["Tc", "6d"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n7-second-pair",
    "Blank",
    ["Jc", "7d", "4h", "2s", "9c"],
    ["9d", "Ah"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n8-dois-pares",
    "Blank",
    ["Kd", "8c", "5h", "2s", "9d"],
    ["8d", "5s"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto, e dois pares reais usam B100."
  ),
  coach(
    "n10-flush-par",
    "Flush",
    ["Kh", "9h", "4c", "2h", "6h"],
    ["4d", "7s"],
    "CHECK",
    "Um par",
    FLUSH_UM_PAR
  ),
  coach(
    "n11-flush-par",
    "Flush",
    ["8s", "Qs", "3d", "5s", "9s"],
    ["3h", "Kd"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  // Mãos 26 a 50 do trainer (BB XC-XX-B, as que o dono mandou em 26/11/2026). Os naipes
  // foram lidos pela cor das cartas nos prints.
  coach(
    "t26-trinca-board",
    "Dobra",
    ["2s", "6s", "6h", "6c", "Tc"],
    ["3d", "Js"],
    "B100",
    "Trinca do board com kicker J",
    "trinca ou melhor usa B100. A trinca de 6 está no board e você joga com o J de kicker."
  ),
  coach(
    "t27-dois-pares-flush",
    "Flush",
    ["3h", "7h", "Ad", "Kh", "8s"],
    ["7s", "3s"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto, e dois pares reais usam B100."
  ),
  coach(
    "t28-sequencia-dobra",
    "Flush",
    ["2d", "3d", "6d", "Ks", "2h"],
    ["4d", "5s"],
    "B100",
    "Sequência em board dobrado",
    "trinca ou melhor usa B100, com a reserva de check-raise. A melhor sequência possível aposta 50% e dá check 50%, para buscar o check-raise se o vilão apostar.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "t30-k-high-ases",
    "Flush",
    ["Ac", "Qc", "Tc", "As", "9h"],
    ["7d", "Ks"],
    "CHECK",
    "K high com A no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para sequência. Fora disso, check."
  ),
  coach(
    "t31-j-high",
    "High card no river",
    ["5c", "2d", "3d", "2s", "Kh"],
    ["9d", "Jh"],
    "B70",
    "Bluff sem par",
    "J high ou Q high sem par blefa no size alto, que aqui é B70."
  ),
  coach(
    "t32-par-baixo",
    "High card no river",
    ["2d", "6s", "7h", "Th", "Qd"],
    ["2s", "5d"],
    "CHECK",
    "Par abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "t33-flush-q",
    "Flush",
    ["5c", "5d", "2c", "Jc", "Th"],
    ["Qc", "4c"],
    "B100",
    "Flush com a dama do naipe",
    "os melhores flushes, com carta própria A, K ou Q do naipe, apostam 50% B100 e dão check 50%, para buscar o check-raise se o vilão apostar.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "t34-sequencia",
    "Sequência",
    ["7c", "8s", "Tc", "5s", "6d"],
    ["9h", "8d"],
    "B100",
    "Sequência com quatro cartas abertas, sem flush",
    "sequência para cima ou mão superior: 50% B100 e 50% B40. Sem check nesse split.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "t35-flush-air",
    "Flush",
    ["Tc", "7s", "3c", "Ac", "6c"],
    ["9d", "Js"],
    "B25",
    "Air sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "t36-sequencia-par",
    "Sequência",
    ["4h", "5d", "2d", "3c", "5h"],
    ["Qs", "2c"],
    "CHECK",
    "Fora do ranking da sequência",
    "a sequência ficou possível no turn e o B40 é o único size no river. Quarto ou quinto par e as demais mãos fora do ranking ficam em check."
  ),
  coach(
    "t37-flush-par",
    "Flush",
    ["4d", "Qd", "Ad", "8d", "3c"],
    ["3h", "5c"],
    "CHECK",
    "Um par",
    FLUSH_UM_PAR
  ),
  coach(
    "t39-third-pair",
    "Blank",
    ["Td", "Tc", "Ks", "9c", "4h"],
    ["9s", "Qs"],
    "B25",
    "Third pair",
    "os melhores third pairs têm kicker J ou maior e compõem o B25, sem completar draws do board."
  ),
  coach(
    "t41-flush-k",
    "Flush",
    ["8c", "7c", "3c", "5c", "Qs"],
    ["8s", "Kc"],
    "B100",
    "Flush com o rei do naipe",
    "os melhores flushes, com carta própria A, K ou Q do naipe, apostam 50% B100 e dão check 50%, para buscar o check-raise se o vilão apostar.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "t42-top-pair-dobra",
    "Dobra",
    ["As", "5s", "5d", "Qs", "3h"],
    ["Ah", "2d"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "t45-top-pair-flush",
    "Flush",
    ["Tc", "7c", "Jh", "6c", "3h"],
    ["Jc", "Qh"],
    "B100",
    "Top pair",
    "top pair usa o size alto, B100, nesse board."
  ),
  coach(
    "t50-flush-air",
    "Flush",
    ["Tc", "7c", "8c", "8h", "7h"],
    ["5h", "Jd"],
    "B25",
    "Air sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 29/11/2026: RNG 1 a 50 aposta B70, 51 a 100 dá check.
  coach(
    "u1-ultimo-par",
    "Flush",
    ["Tc", "9d", "8c", "Td", "Qc"],
    ["Kd", "8d"],
    "B70",
    "Último par com sequência e flush possíveis",
    "quatro cartas para a sequência no river com flush possível: o último par ou pocket abaixo dele blefa B70 em 50%. Com RNG de 1 a 50, B70. De 51 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "u29-air-sequencia",
    "Sequência",
    ["Ts", "8c", "9c", "8s", "Jh"],
    ["4c", "6h"],
    "B40",
    "Air sem par com quatro cartas abertas",
    "quatro cartas abertas para a sequência no river, sem flush possível: a mão sem par próprio blefa B40."
  ),
  coach(
    "u32-third-pair",
    "Flush",
    ["8h", "Jh", "Tc", "2h", "3d"],
    ["4d", "8d"],
    "CHECK",
    "Third pair abaixo do kicker J",
    "third pair abaixo de kicker J está fora dos melhores third pairs: fica em check."
  ),
  coach(
    "u33-k-high-blocker",
    "Flush",
    ["2h", "6s", "Qh", "Ac", "3h"],
    ["Kh", "8c"],
    "B100",
    "K high com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100. O K♥ é o blocker."
  ),
  coach(
    "u34-flush-par",
    "Flush",
    ["8s", "5d", "6d", "Jd", "9d"],
    ["4c", "4s"],
    "CHECK",
    "Um par",
    FLUSH_UM_PAR
  ),
  coach(
    "u35-trinca",
    "Blank",
    ["7h", "7d", "9c", "2h", "3d"],
    ["8s", "7s"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "u36-dois-pares-dobra",
    "Flush",
    ["6c", "Kh", "4h", "Kd", "Jh"],
    ["8d", "6d"],
    "CHECK",
    "Par com a dobra do board",
    DOBRA_SIMPLES
  ),
  coach(
    "u37-a-high",
    "Flush",
    ["3d", "5s", "4c", "Jc", "7c"],
    ["8d", "As"],
    "B40",
    "A high com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: air sem par próprio, inclusive A high, blefa B40."
  ),
  coach(
    "u38-flush",
    "Flush",
    ["6s", "9d", "Js", "5s", "3s"],
    ["7c", "8s"],
    "B100",
    "Flush e sequência",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "u39-second-pair",
    "Flush",
    ["3d", "6d", "5d", "2h", "8c"],
    ["6s", "Qs"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "u40-trinca-sequencia",
    "Flush",
    ["4h", "4c", "2c", "Ac", "5d"],
    ["4s", "6h"],
    "CHECK",
    "Trinca com quatro cartas para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "u45-t-high",
    "High card no river",
    ["7c", "5c", "5s", "3h", "Ah"],
    ["8c", "Ts"],
    "B70",
    "T high sem par",
    "T high sem par usa o size alto, que aqui é B70, conforme as considerações finais do guideline."
  ),
  coach(
    "u46-nuts-turn",
    "High card no river",
    ["4d", "5s", "6c", "9c", "Ks"],
    ["7d", "8s"],
    "B70",
    "Sequência que já era nuts no turn",
    "já era nuts no turn: 75% bet e 25% check para buscar o check-raise se o vilão apostar. Com RNG de 1 a 75, B70. De 76 a 100, check.",
    { ate: 75, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "r01-9-high",
    "Blank",
    ["Qc", "Jh", "Kh", "5d", "7s"],
    ["9d", "6h"],
    "B25",
    "9 high sem par",
    "9 high ou menor sem par blefa no size baixo, B25."
  ),
  coach(
    "r04-segundo-par-b40",
    "Sequência",
    ["5d", "7s", "8s", "6c", "Qd"],
    ["Ah", "8c"],
    "B40",
    "Segundo par com a sequência possível no turn",
    "a sequência ficou possível no turn e o B40 é o único size no river. O segundo par usa B40 sempre."
  ),
  coach(
    "r08-flush-abaixo-nuts",
    "Flush",
    ["6c", "Js", "Jc", "9c", "8c"],
    ["Kc", "6s"],
    "B25",
    "Flush abaixo do nut flush em board dobrado",
    "board dobrado com quatro cartas do mesmo naipe: o flush abaixo do nut flush aposta B25 em 100%. Quanto mais alto o flush dentro do grupo, maior a frequência."
  ),
  coach(
    "u47-full",
    "Dobra",
    ["4d", "Ts", "6d", "4h", "6s"],
    ["6h", "8c"],
    "B100",
    "Full house",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "u48-bluff-naipe",
    "Flush",
    ["Kd", "2d", "5d", "Kh", "8c"],
    ["9d", "Th"],
    "B100",
    "Bluff com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u30-cinco-naipe",
    "Flush",
    ["4h", "Jh", "Th", "Ah", "6h"],
    ["9d", "Qd"],
    "B40",
    "Cinco do naipe no board, sem melhorar o flush",
    "cinco cartas do mesmo naipe no board: a mão não melhora o flush comunitário e usa apenas B40 para blefar."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u31-flush-a",
    "Flush",
    ["6c", "5d", "Qd", "Td", "5s"],
    ["8d", "Ad"],
    "B100",
    "Flush com o A do naipe em dobra simples",
    "melhores flushes, com carta própria A, K ou Q do naipe, apostam 50% B100 e dão check 50%, para buscar o check-raise se o vilão apostar.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u33-dois-pares-sequencia",
    "Sequência",
    ["Th", "Jc", "Qd", "5c", "Kh"],
    ["Qh", "5h"],
    "CHECK",
    "Dois pares com quatro cartas abertas para a sequência",
    "quatro cartas abertas para a sequência no river, sem flush possível: pares e demais mãos fora do range de aposta ficam em check."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u38-trinca-board-ases",
    "Dobra",
    ["As", "2s", "Ac", "Ah", "Ts"],
    ["6c", "8c"],
    "B100",
    "Trinca de ases do board",
    "trinca ou melhor usa B100. A trinca de ases está no board e a mão joga com ela."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u-full-high-card",
    "High card no river",
    ["5d", "7h", "7s", "8s", "Jc"],
    ["7d", "8d"],
    "B70",
    "Full house com high card no river",
    "trincas ou melhor pertencem ao valor de size alto, que no high card no river é B70."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u-flush-abaixo-k",
    "Flush",
    ["5d", "4s", "7s", "Js", "3s"],
    ["5s", "Th"],
    "B40",
    "Flush abaixo de K com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: o flush abaixo de K aposta B40."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026. Confirma que o second pair usa o menor size da situação.
  coach(
    "u17-segundo-par-hc-river",
    "High card no river",
    ["7h", "2d", "9d", "4h", "Js"],
    ["6s", "9s"],
    "B40",
    "Second pair com high card no river",
    "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-turn-1",
    "High card no turn",
    ["Qd", "5c", "2h", "Ks", "8d"],
    ["Qc", "9h"],
    "B25",
    "Second pair com high card no turn",
    "correção final do professor: second pairs sempre usam o menor size da situação (B25), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-turn-2",
    "High card no turn",
    ["Qd", "5c", "2h", "Ks", "8d"],
    ["Qs", "4h"],
    "B25",
    "Second pair com high card no turn",
    "correção final do professor: second pairs sempre usam o menor size da situação (B25), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-turn-3",
    "High card no turn",
    ["Qd", "5c", "2h", "Ks", "8d"],
    ["Qh", "6c"],
    "B25",
    "Second pair com high card no turn",
    "correção final do professor: second pairs sempre usam o menor size da situação (B25), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-river-1",
    "High card no river",
    ["Qd", "5c", "2h", "8s", "Kd"],
    ["Qc", "9h"],
    "B40",
    "Second pair com high card no river",
    "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-river-2",
    "High card no river",
    ["Qd", "5c", "2h", "8s", "Kd"],
    ["Qs", "4h"],
    "B40",
    "Second pair com high card no river",
    "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "q-river-3",
    "High card no river",
    ["Qd", "5c", "2h", "8s", "Kd"],
    ["Qh", "6c"],
    "B40",
    "Second pair com high card no river",
    "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker e mesmo com draws bustados."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 30/11/2026.
  coach(
    "u22-top-pair-dois-pares-board",
    "Dobra",
    ["2c", "2s", "6s", "6c", "Jd"],
    ["Jc", "5c"],
    "B25",
    "Top pair em board com dois pares",
    "board dobrado: trincas ganham prioridade no valor alto. Top pair ou overpair usa o size baixo, B25."
  ),
  // Mão do trainer do time (BB XC-XX-B, revisão dos erros), enviada em 02/12/2026.
  coach(
    "r02-air-sem-blocker",
    "Flush",
    ["7s", "As", "8s", "4c", "Qd"],
    ["Jh", "Th"],
    "B25",
    "Air sem blocker do flush",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  // Mão do trainer do time (BB XC-XX-B, revisão dos erros), enviada em 02/12/2026.
  coach(
    "r05-sequencia-baixa-flush",
    "Sequência",
    ["8d", "Ad", "Ts", "Jd", "9s"],
    ["7c", "Td"],
    "B40",
    "Sequência baixa com quatro cartas e flush possível",
    "quatro cartas para a sequência no river com flush possível: a mão feita aposta por valor em B40. O 7-x vai mais para o B40, e o Q (sequência no topo) vai mais para o size alto."
  ),
  // Mão do trainer do time (BB XC-XX-B), enviada em 11/12/2026.
  coach(
    "r03-sequencia-turn-b40",
    "Sequência",
    ["3s", "6d", "4s", "5h", "Qc"],
    ["7d", "Jc"],
    "B40",
    "Sequência feita, com a sequência possível desde o turn",
    "a sequência ficou possível no turn e o B40 é o único size no river, mesmo com high card no river. Sequência: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  // Mãos do trainer do time (BB XC-XX-B, treino contínuo), enviadas em 11/12/2026.
  coach(
    "w01-segundo-par-hc-river",
    "High card no river",
    ["8c", "9s", "2c", "6h", "Ks"],
    ["Qd", "9h"],
    "B40",
    "Second pair com high card no river",
    RIVER_B40
  ),
  coach(
    "w02-air-sem-blocker",
    "Flush",
    ["7s", "Th", "4d", "7d", "Jd"],
    ["8h", "5c"],
    "B25",
    "Air sem blocker do flush",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "w03-par-baixo",
    "Flush",
    ["9h", "Jd", "Td", "Qd", "As"],
    ["6d", "Tc"],
    "CHECK",
    "Par baixo, abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "w04-k-high-sem-naipe",
    "Flush",
    ["Th", "4c", "Ah", "7h", "6s"],
    ["Kd", "Jd"],
    "CHECK",
    "K high sem carta do naipe do flush",
    "K high ou A high precisa também de uma carta do naipe do flush para blefar no size alto. Sem ela, check."
  ),
  coach(
    "w05-segundo-par",
    "Blank",
    ["5s", "Qh", "8c", "4c", "9s"],
    ["As", "9c"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "w06-j-high-dobra",
    "Dobra",
    ["6h", "2c", "3h", "As", "2s"],
    ["Js", "5h"],
    "B100",
    "J high na dobra",
    "T high ou maior blefa B100, excluindo A high."
  ),
  coach(
    "w08-terceiro-par",
    "Flush",
    ["4s", "5s", "2h", "6s", "7h"],
    ["5h", "Ad"],
    "CHECK",
    "Terceiro par com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "w11-a-high",
    "Flush",
    ["5c", "7h", "2c", "9c", "8s"],
    ["Ad", "Tc"],
    "B40",
    "A high com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: air sem par próprio, inclusive A high, blefa B40."
  ),
  coach(
    "w12-sequencia-river",
    "Sequência",
    ["8h", "9d", "Ts", "7d", "Jc"],
    ["Qh", "5h"],
    "B70",
    "Sequência feita só no river",
    "a sequência ficou possível no river, então os sizes são B40 e B70. Com a sequência: 50% B70, 25% B40 e 25% check. Com RNG de 1 a 50, B70. De 51 a 75, B40. De 76 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK", ate2: 75, acao2: "B40" }
  ),
  coach(
    "w13-pocket-baixo",
    "Flush",
    ["6h", "Tc", "8c", "9d", "Jc"],
    ["2c", "2h"],
    "B70",
    "Pocket pair abaixo do último par",
    "quatro cartas para a sequência no river com flush possível: o último par ou pocket abaixo dele blefa B70 em 50%. Com RNG de 1 a 50, B70. De 51 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "w14-top-pair-flush",
    "Flush",
    ["Jd", "3s", "9d", "8d", "2c"],
    ["4h", "Js"],
    "B100",
    "Top pair",
    "top pair usa o size alto, B100, nesse board."
  ),
  coach(
    "w15-j-high",
    "Blank",
    ["Kd", "7c", "Qs", "8c", "2s"],
    ["9h", "Jh"],
    "B100",
    "J high sem par",
    "J high ou Q high sem par blefa no size alto: B100."
  ),
  coach(
    "w16-bluff-naipe",
    "Flush",
    ["Qd", "4d", "Js", "Kc", "7d"],
    ["8s", "Td"],
    "B100",
    "Sem par com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "w17-k-high-a-board",
    "Flush",
    ["5c", "4h", "Ac", "6d", "9c"],
    ["Th", "Kh"],
    "CHECK",
    "K high com A no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "w18-terceiro-par-sequencia",
    "Sequência",
    ["3s", "7h", "9d", "Js", "Tc"],
    ["5d", "9s"],
    "CHECK",
    "Terceiro par com quatro cartas para a sequência",
    "quatro cartas para a sequência no river: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "w19-trinca",
    "Dobra",
    ["Jh", "7s", "Tc", "7c", "5s"],
    ["6c", "7d"],
    "B100",
    "Trinca",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "w20-top-pair",
    "Blank",
    ["2s", "4h", "Kc", "3h", "Jd"],
    ["Kd", "Qs"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  // Mãos do trainer do time (BB XC-XX-B, treino contínuo), segundo lote de 11/12/2026.
  coach(
    "z01-top-pair",
    "Blank",
    ["Kd", "2h", "5c", "6c", "Qs"],
    ["4h", "Ks"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "z02-segundo-par",
    "Blank",
    ["Ad", "9h", "Kc", "6s", "3s"],
    ["Kd", "7c"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "z03-top-pair",
    "Blank",
    ["5s", "Qh", "4c", "Ts", "3c"],
    ["Qc", "Kd"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "z04-par-baixo-dobra",
    "Dobra",
    ["6s", "8c", "4h", "9h", "9d"],
    ["3s", "4s"],
    "CHECK",
    "Par baixo na dobra",
    PAR_ABAIXO
  ),
  coach(
    "z05-terceiro-par-flush",
    "Flush",
    ["6h", "7d", "4c", "Tc", "2c"],
    ["6d", "Kh"],
    "CHECK",
    "Terceiro par com flush possível",
    "third pair fica fora da faixa de valor desta interação, mesmo com K de kicker."
  ),
  coach(
    "z06-segundo-par-flush",
    "Flush",
    ["Jc", "Tc", "8c", "Kh", "6h"],
    ["Js", "Qc"],
    "B25",
    "Second pair com flush possível",
    SECOND_PAIR
  ),
  coach(
    "z07-segundo-par",
    "Blank",
    ["Ad", "6d", "Jh", "3s", "5s"],
    ["8c", "Jc"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "z08-full-duas-dobras",
    "Dobra",
    ["5c", "6d", "5s", "2s", "6c"],
    ["7d", "5d"],
    "B100",
    "Full house com duas dobras no board",
    "duas dobras no board: B100 é o único size de aposta. Trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "z09-underpair-flush",
    "Flush",
    ["2c", "7d", "4s", "Ad", "Qd"],
    ["3d", "3c"],
    "CHECK",
    "Par baixo, abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "z10-a-high-dobra",
    "Dobra",
    ["2c", "2d", "5c", "Th", "3d"],
    ["Ac", "9d"],
    "CHECK",
    "A high em board dobrado",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "z11-top-pair",
    "Blank",
    ["Kc", "4d", "2s", "Jh", "Td"],
    ["3h", "Kd"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "z13-par-baixo-flush",
    "Flush",
    ["9c", "Qc", "3h", "7s", "4c"],
    ["6c", "3d"],
    "CHECK",
    "Par baixo, abaixo da faixa de valor",
    PAR_ABAIXO
  ),
  coach(
    "z14-segundo-par-sequencia-flush",
    "Flush",
    ["Jd", "7c", "3d", "4d", "6h"],
    ["9d", "7h"],
    "CHECK",
    "Segundo par com quatro cartas para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "z15-full-house",
    "Dobra",
    ["Th", "Tc", "5s", "3c", "2s"],
    ["2d", "2c"],
    "B100",
    "Full house",
    "trinca ou melhor usa B100, com a reserva de check-raise das mãos selecionadas."
  ),
  coach(
    "z16-segundo-par",
    "Blank",
    ["As", "5s", "3d", "Kh", "8h"],
    ["Kd", "9d"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "z17-trinca-reserva",
    "Dobra",
    ["3h", "8d", "8s", "Qs", "5d"],
    ["8h", "Kd"],
    "B100",
    "Trinca com reserva de check-raise",
    "trincas ou melhor pertencem ao valor de size alto. Reserva de mão forte: 50% B100 e 50% check, para buscar o check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z18-quadra-river",
    "Dobra",
    ["4s", "Jh", "6s", "Ts", "4d"],
    ["4c", "4h"],
    "B100",
    "Quadra que virou nuts no river",
    "virou nuts no river: 50% B100 e 50% check, para buscar o check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z19-trinca-reserva",
    "Dobra",
    ["2c", "8d", "9c", "7d", "2d"],
    ["2h", "Kc"],
    "B100",
    "Trinca com reserva de check-raise",
    "trincas ou melhor pertencem ao valor de size alto. Reserva de mão forte: 50% B100 e 50% check, para buscar o check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  // Mãos do trainer do time (BB XC-XX-B, treino contínuo), terceiro lote de 11/12/2026.
  coach(
    "k02-nine-high-dobra",
    "Dobra",
    ["6c", "Kc", "Ts", "Jd", "Ks"],
    ["4c", "9c"],
    "B25",
    "9 high sem par na dobra",
    "9 high ou menor sem par blefa B25."
  ),
  coach(
    "k03-top-pair-dobra-flush",
    "Flush",
    ["3h", "Qd", "2h", "7h", "3c"],
    ["5c", "Qc"],
    "B25",
    "Top pair na dobra com flush possível",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "k04-par-baixo",
    "Flush",
    ["4d", "8d", "6d", "2c", "Tc"],
    ["Kc", "4h"],
    "CHECK",
    "Par baixo com K de kicker",
    PAR_ABAIXO
  ),
  coach(
    "k05-segundo-par-flush",
    "Flush",
    ["9h", "3d", "2d", "5d", "Js"],
    ["6d", "9c"],
    "B25",
    "Second pair com flush possível",
    SECOND_PAIR
  ),
  coach(
    "k06-q-high-dobra",
    "Dobra",
    ["Tc", "9h", "Td", "5s", "2h"],
    ["Qc", "6c"],
    "B100",
    "Q high sem par na dobra",
    "J high ou Q high sem par blefa no size alto: B100."
  ),
  coach(
    "k07-k-high-a-board",
    "Blank",
    ["6c", "9h", "Jd", "Ad", "8s"],
    ["Ks", "Qh"],
    "CHECK",
    "K high com A no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "k08-flush-nuts-river",
    "Flush",
    ["Qs", "7s", "Js", "9d", "4s"],
    ["As", "7c"],
    "B100",
    "Flush do A que virou nuts no river",
    "trincas ou melhor pertencem ao valor de size alto. Virou nuts no river: 50% B100 e 50% check, para buscar o check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "k09-dois-pares-river",
    "Flush",
    ["Js", "As", "2s", "Kc", "8c"],
    ["Ad", "8d"],
    "B25",
    "Dois pares formados no river com flush possível",
    "dois pares formados no river apostam B25 para proteger o range do size baixo."
  ),
  coach(
    "k10-top-pair-sequencia-flush",
    "Flush",
    ["2s", "Kd", "9s", "Ts", "Jd"],
    ["Kh", "6h"],
    "CHECK",
    "Top pair com quatro cartas para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "k11-bluff-naipe",
    "Flush",
    ["5c", "4s", "2d", "Kc", "Jc"],
    ["3s", "Tc"],
    "B100",
    "Sem par com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "k12-trinca-sequencia-flush",
    "Flush",
    ["8d", "7s", "7d", "9d", "6c"],
    ["7h", "Ks"],
    "CHECK",
    "Trinca com quatro cartas para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "k13-a-high-quatro-naipe",
    "Dobra",
    ["6h", "5h", "5c", "Qh", "Jh"],
    ["Tc", "Ac"],
    "CHECK",
    "A high em board dobrado com quatro do naipe",
    "board dobrado com quatro cartas do mesmo naipe: dois pares e demais mãos fora do range de aposta ficam em check."
  ),
  coach(
    "k14-top-pair",
    "Blank",
    ["8h", "Js", "3c", "7d", "2h"],
    ["4s", "Jc"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "k15-eight-high-dobra",
    "Dobra",
    ["6h", "7s", "2d", "Kc", "Kh"],
    ["8s", "5c"],
    "B25",
    "8 high sem par na dobra",
    "9 high ou menor sem par blefa B25."
  ),
  coach(
    "k17-k-high-dobra",
    "Dobra",
    ["Ts", "2c", "Td", "7h", "8s"],
    ["9s", "Ks"],
    "B100",
    "K high sem par na dobra",
    "J high ou Q high sem par blefa no size alto: B100."
  ),
  coach(
    "k19-segundo-par",
    "Blank",
    ["Qd", "5s", "4c", "Ah", "8c"],
    ["Qh", "2c"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  // Mãos do trainer do time (BB XC-XX-B, treino contínuo), quarto lote de 11/12/2026.
  coach(
    "m01-a1",
    "Flush",
    ["4c", "Ts", "8c", "Kc", "Jh"],
    ["6h", "5h"],
    "B25",
    "Air sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "m02-a2",
    "Blank",
    ["6s", "Kc", "8h", "Qd", "2h"],
    ["Ad", "9d"],
    "CHECK",
    "A high com K no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m03-a3",
    "Blank",
    ["9h", "Ac", "Th", "4d", "7d"],
    ["Tc", "Jh"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m04-a4",
    "Flush",
    ["8c", "Ac", "8s", "5s", "7s"],
    ["2c", "6c"],
    "B25",
    "Air sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "m05-a5",
    "Dobra",
    ["9d", "5h", "4c", "Jh", "4d"],
    ["5c", "7s"],
    "CHECK",
    "Third pair na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "m06-a6",
    "Flush",
    ["Ts", "Qs", "Ac", "3d", "7s"],
    ["Qc", "5s"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m07-a7",
    "Flush",
    ["4h", "9c", "7c", "Tc", "3h"],
    ["Td", "Jd"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "m08-a8",
    "Blank",
    ["6d", "Ks", "4c", "8d", "9c"],
    ["Js", "6c"],
    "CHECK",
    "Par baixo",
    PAR_ABAIXO
  ),
  coach(
    "m09-a9",
    "Flush",
    ["2c", "Qd", "5d", "9s", "Ad"],
    ["Ac", "9c"],
    "B25",
    "Dois pares formados no river",
    "dois pares formados no river apostam B25 para proteger o range do size baixo."
  ),
  coach(
    "m10-a10",
    "Flush",
    ["3c", "7d", "Th", "4c", "Jc"],
    ["Ts", "As"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m11-b1",
    "Blank",
    ["7h", "2s", "5h", "8s", "3c"],
    ["8h", "9s"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "m12-b2",
    "Flush",
    ["4c", "2s", "6s", "Js", "8c"],
    ["Kc", "2c"],
    "CHECK",
    "Par baixo",
    PAR_ABAIXO
  ),
  coach(
    "m13-b3",
    "Dobra",
    ["5h", "Jc", "9h", "4s", "5d"],
    ["Qs", "9s"],
    "CHECK",
    "Segundo par na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "m14-b4",
    "Flush",
    ["Ts", "Ah", "2h", "8d", "6h"],
    ["7h", "Tc"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m15-b5",
    "Flush",
    ["4c", "8s", "6d", "9s", "2s"],
    ["4h", "6s"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto; dois pares reais usam B100."
  ),
  coach(
    "m16-b6",
    "Dobra",
    ["9s", "7c", "6d", "7d", "Qs"],
    ["6s", "5s"],
    "CHECK",
    "Par baixo",
    PAR_ABAIXO
  ),
  coach(
    "m17-b7",
    "Blank",
    ["Qh", "4c", "2c", "Kd", "6h"],
    ["Th", "Ac"],
    "CHECK",
    "A high com K no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m18-b8",
    "Dobra",
    ["Jc", "7h", "Td", "6c", "Th"],
    ["6h", "8s"],
    "CHECK",
    "Par baixo na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "m19-b9",
    "Flush",
    ["3h", "2c", "Kc", "9d", "9c"],
    ["Ac", "5h"],
    "CHECK",
    "A high na dobra",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m20-c1",
    "Flush",
    ["7c", "Ts", "5s", "8s", "Qs"],
    ["Th", "4s"],
    "B100",
    "Flush abaixo do nut sem sequência no board",
    "flush próprio: trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "m21-c2",
    "Dobra",
    ["2c", "2h", "8s", "Ks", "Kh"],
    ["As", "3d"],
    "CHECK",
    "A high em duas dobras",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m22-c3",
    "Flush",
    ["7h", "Ac", "3h", "4d", "5h"],
    ["Ah", "9d"],
    "CHECK",
    "Top pair com quatro cartas para a sequência e flush possível",
    "quatro cartas para a sequência no river com flush possível: fora dos grupos de aposta deste spot."
  ),
  coach(
    "m23-c4",
    "Blank",
    ["7h", "Jc", "2c", "6d", "3d"],
    ["Jd", "Tc"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "m24-c5",
    "Dobra",
    ["8h", "9c", "9s", "9h", "As"],
    ["7d", "Ts"],
    "B100",
    "Trinca no board com A de kicker",
    "trincas ou melhor pertencem ao valor de size alto, mesmo com a trinca no board."
  ),
  coach(
    "m25-c7",
    "Flush",
    ["7c", "6d", "2c", "4d", "8c"],
    ["2d", "3d"],
    "B70",
    "Par baixo com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: o último par ou pocket abaixo dele blefa B70 em 50%. Com RNG de 1 a 50, B70. De 51 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "m26-c8",
    "Flush",
    ["6d", "8s", "5s", "7h", "Js"],
    ["9d", "2d"],
    "B40",
    "Sequência não nuts, fechou no turn",
    "sequência própria com quatro cartas para a sequência no river e flush possível: mão feita por valor em B40."
  ),
  coach(
    "m27-c9",
    "Flush",
    ["Kh", "4s", "Ac", "7c", "Qc"],
    ["4d", "Ah"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto; dois pares reais usam B100."
  ),
  coach(
    "m28-c10",
    "Flush",
    ["5s", "Qc", "7s", "Js", "Ks"],
    ["Ad", "5h"],
    "CHECK",
    "Par baixo com quatro do naipe",
    FLUSH_UM_PAR
  ),
  coach(
    "m29-c12",
    "Blank",
    ["Ad", "Th", "4c", "9c", "Jd"],
    ["8h", "Kh"],
    "CHECK",
    "K high com A no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m30-c13",
    "Flush",
    ["Ts", "2c", "3c", "3h", "Ac"],
    ["As", "8s"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "m31-c15",
    "Blank",
    ["Qs", "3c", "Td", "7h", "4d"],
    ["Qh", "4s"],
    "B25",
    "Dois pares formados no river",
    "dois pares formados no river apostam B25 para proteger o range do size baixo."
  ),
  coach(
    "m32-c17",
    "Flush",
    ["Ah", "3s", "8h", "Qh", "Jc"],
    ["Ad", "4h"],
    "B100",
    "Top pair com flush possível",
    "top pair usa size alto: B100."
  ),
  coach(
    "m33-c18",
    "Flush",
    ["4d", "6d", "Jd", "Kc", "5c"],
    ["Js", "Th"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m34-c19",
    "Flush",
    ["5h", "Qd", "2c", "Ah", "Jh"],
    ["4d", "Qs"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "m35-c20",
    "Blank",
    ["Kd", "Jh", "Ah", "8c", "5c"],
    ["Ac", "6h"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "m36-d2",
    "Blank",
    ["Ks", "6d", "Ah", "8c", "4h"],
    ["As", "Td"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "m37-d4",
    "Dobra",
    ["4d", "4s", "4c", "8c", "Ah"],
    ["As", "5d"],
    "B100",
    "Full house",
    "full house: trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "m38-d5",
    "Flush",
    ["9s", "5h", "6h", "8s", "3h"],
    ["7s", "Td"],
    "B70",
    "Melhor sequência com flush possível",
    "quatro cartas para a sequência no river com flush possível: a melhor sequência aposta B70 em 50% e dá check no restante. Com RNG de 1 a 50, B70. De 51 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "m39-d6",
    "Blank",
    ["2c", "Td", "4h", "Kh", "Qs"],
    ["7d", "As"],
    "CHECK",
    "A high com K no board",
    "A high, K high com A no board e Q high com A e K no board só blefam na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "m40-d7",
    "Flush",
    ["3c", "2c", "7d", "7c", "3s"],
    ["Qc", "Kd"],
    "B100",
    "K high com carta do naipe do flush",
    "duas dobras no board, B100 é o único size de aposta. River de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "m41-d9",
    "Dobra",
    ["6d", "9s", "Th", "4s", "Td"],
    ["4c", "6s"],
    "CHECK",
    "Par baixo na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "m42-d11",
    "Blank",
    ["6s", "4h", "9c", "7d", "Qh"],
    ["Jd", "6h"],
    "CHECK",
    "Par baixo",
    PAR_ABAIXO
  ),
  coach(
    "m43-d12",
    "Blank",
    ["9d", "Qc", "6d", "Jh", "2c"],
    ["Qd", "2s"],
    "B25",
    "Dois pares formados no river",
    "dois pares formados no river apostam B25 para proteger o range do size baixo."
  ),
  // Mãos do trainer do time (BB XC-XX-B, treino contínuo), quinto lote de 11/12/2026.
  coach(
    "n01-a2",
    "Blank",
    ["2s", "Kh", "7c", "5d", "Ad"],
    ["2d", "Ah"],
    "B40",
    "Dois pares formados no river",
    "dois pares formados no river apostam B40 para proteger o range do size baixo."
  ),
  coach(
    "n02-a3",
    "Flush",
    ["9h", "7h", "7s", "Ad", "4h"],
    ["Jh", "8s"],
    "B100",
    "J high com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "n03-a4",
    "Flush",
    ["3c", "6c", "8c", "As", "Kh"],
    ["Kc", "Td"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n04-a5",
    "Dobra",
    ["Ks", "Th", "As", "Tc", "5h"],
    ["3d", "Qd"],
    "CHECK",
    "Q high com A e K no board",
    "Q-high com A+K no board só blefa na exceção: flush e sequência juntos, ou quatro cartas para a sequência. Fora disso, check."
  ),
  coach(
    "n05-a6",
    "Flush",
    ["Js", "6h", "8h", "7s", "Th"],
    ["8c", "9h"],
    "B40",
    "Sequência feita no river com flush possível",
    "sequência própria com quatro cartas para a sequência no river e flush possível: mão feita por valor em B40."
  ),
  coach(
    "n06-a8",
    "Flush",
    ["2d", "5c", "Qc", "2c", "9d"],
    ["6c", "3d"],
    "B100",
    "Sem par com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "n07-a9",
    "Flush",
    ["Th", "5h", "9s", "Js", "Qs"],
    ["Jd", "7s"],
    "CHECK",
    "Second pair com quatro cartas para a sequência",
    "quatro cartas para a sequência no river com flush possível: segundo par fica em check, fora dos grupos de aposta deste spot."
  ),
  coach(
    "n08-a10",
    "Blank",
    ["Kc", "2d", "4d", "6s", "7h"],
    ["9d", "Qd"],
    "B100",
    "Q high sem par",
    "J-high ou Q-high sem par blefa no size alto: B100."
  ),
  coach(
    "n09-a12",
    "Blank",
    ["Jc", "3c", "9h", "8s", "Qs"],
    ["2d", "2c"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência abertas no river e sem flush possível: o último par do board ou pocket abaixo dele blefa 50% B100 e dá check em 50%. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "n10-a13",
    "Dobra",
    ["9s", "6c", "9h", "7h", "Jc"],
    ["6h", "7s"],
    "CHECK",
    "Dois pares com third pair na dobra",
    "dois pares próprios: o third pair abaixo de kicker J está fora dos melhores third pairs. Fica em check."
  ),
  coach(
    "n11-a14",
    "Flush",
    ["Th", "8c", "Tc", "Ah", "5h"],
    ["Jc", "3c"],
    "B25",
    "J high em river de flush sem blocker",
    "river de flush: sem blocker para apostar alto, os outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "n12-a15",
    "Dobra",
    ["7d", "4h", "Js", "Jc", "7s"],
    ["Jd", "9c"],
    "B100",
    "Full house",
    "duas dobras no board: B100 é o único size de aposta. Trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "n13-a16",
    "Blank",
    ["7d", "Ts", "4h", "Ks", "Jc"],
    ["6d", "Jd"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n14-a17",
    "Blank",
    ["9d", "8s", "Qs", "6d", "4c"],
    ["Qh", "7c"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "n15-a18",
    "Dobra",
    ["Js", "4c", "2h", "8d", "2d"],
    ["Jh", "3d"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "n16-a19",
    "Dobra",
    ["3c", "2d", "4s", "9h", "9s"],
    ["3d", "3s"],
    "B100",
    "Full house",
    "full house: trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "n17-a20",
    "Blank",
    ["3s", "9d", "6c", "5d", "Ah"],
    ["9s", "8d"],
    "B40",
    "Second pair",
    RIVER_B40
  ),
  coach(
    "n18-b1",
    "Flush",
    ["4h", "Qh", "5d", "9d", "9h"],
    ["Qd", "Jd"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "n19-b2",
    "Blank",
    ["Td", "3s", "6h", "4h", "Jd"],
    ["Qh", "Jh"],
    "B70",
    "Top pair",
    "top pair usa size alto: B70."
  ),
  coach(
    "n20-b3",
    "Flush",
    ["Ad", "7d", "6h", "4c", "6d"],
    ["7s", "5d"],
    "CHECK",
    "Second pair na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "n21-b4",
    "Flush",
    ["Ah", "9d", "7h", "5h", "2s"],
    ["Kh", "6h"],
    "B100",
    "Flush nuts feito no turn",
    "flush próprio que já era nuts no turn: 75% bet e 25% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 75, B100. De 76 a 100, check.",
    { ate: 75, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "n22-b5",
    "Blank",
    ["5s", "4d", "2d", "Qh", "Ks"],
    ["Qd", "2c"],
    "B70",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto; dois pares reais usam B70."
  ),
  coach(
    "n23-b6",
    "Blank",
    ["9h", "5c", "Qs", "Ts", "Jh"],
    ["Jc", "8c"],
    "B40",
    "Sequência para baixo",
    "sequência própria para baixo, quatro cartas para a sequência abertas no river e sem flush possível: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "n24-b7",
    "Flush",
    ["Js", "9s", "8s", "5d", "7d"],
    ["3c", "Jh"],
    "CHECK",
    "Top pair com quatro cartas para a sequência e flush possível",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n25-b8",
    "Blank",
    ["3d", "Qs", "Kd", "8h", "9s"],
    ["Qd", "Jd"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n26-b9",
    "Blank",
    ["Ah", "Jc", "2d", "5c", "3s"],
    ["Ad", "7s"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n27-b10",
    "Blank",
    ["6d", "8h", "9c", "Th", "Qs"],
    ["7s", "2s"],
    "B40",
    "Sequência para baixo",
    "sequência própria para baixo, quatro cartas para a sequência abertas no river e sem flush possível: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "n28-b11",
    "Blank",
    ["4d", "2s", "5h", "9c", "Ah"],
    ["3c", "Qh"],
    "B100",
    "Sequência para cima ou mão superior",
    "sequência para cima ou mão superior, quatro cartas para a sequência abertas no river e sem flush possível: 50% B100 e 50% B40. Com RNG de 1 a 50, B100. De 51 a 100, B40.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "n29-b13",
    "Dobra",
    ["2d", "6h", "5s", "Ac", "2h"],
    ["6s", "9d"],
    "CHECK",
    "Second pair na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "n30-b14",
    "Dobra",
    ["7d", "3c", "7h", "Th", "2s"],
    ["Qd", "3d"],
    "B25",
    "Third pair com kicker Q",
    "melhores third pairs têm kicker J+ e compõem B25, sem completar draws do board."
  ),
  coach(
    "n31-b15",
    "Dobra",
    ["8d", "5c", "9d", "9s", "4s"],
    ["Ah", "8s"],
    "CHECK",
    "Second pair na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "n32-b16",
    "Flush",
    ["3s", "2s", "8d", "5d", "4s"],
    ["6c", "5s"],
    "B40",
    "Sequência feita no river com flush possível",
    "sequência própria com quatro cartas para a sequência no river e flush possível: mão feita por valor em B40."
  ),
  coach(
    "n33-b17",
    "Blank",
    ["Qs", "5c", "8h", "6h", "7s"],
    ["5s", "Js"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência abertas no river e sem flush possível: o último par do board ou pocket abaixo dele blefa 50% B100 e dá check em 50%. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "n34-b18",
    "Flush",
    ["2d", "6d", "4c", "Ad", "5d"],
    ["4d", "8d"],
    "B40",
    "Flush abaixo de K",
    "flush abaixo de K aposta B40."
  ),
  coach(
    "n35-b20",
    "Blank",
    ["5h", "Jd", "6d", "4s", "Ac"],
    ["Jc", "8s"],
    "B40",
    "Second pair",
    RIVER_B40
  ),
  coach(
    "n36-c1",
    "Blank",
    ["Ah", "2s", "Kc", "5d", "4h"],
    ["Kh", "Jc"],
    "CHECK",
    "Second pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n37-c2",
    "Blank",
    ["Kc", "5c", "8d", "4h", "6d"],
    ["Ks", "2h"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n38-c3",
    "Flush",
    ["Jh", "4c", "9c", "Tc", "2d"],
    ["Qc", "Th"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "n39-c4",
    "Blank",
    ["Tc", "9d", "Ks", "8s", "Qc"],
    ["Qh", "4h"],
    "CHECK",
    "Second pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n40-c6",
    "Flush",
    ["7s", "3d", "8d", "9h", "5d"],
    ["Qh", "7d"],
    "CHECK",
    "Third pair com quatro cartas para a sequência e flush possível",
    "terceiro par com quatro cartas para a sequência no river e flush possível: fora dos grupos de aposta deste spot. Check."
  ),
  coach(
    "n41-c7",
    "Blank",
    ["4d", "5s", "6c", "Ad", "Tc"],
    ["3s", "7s"],
    "B100",
    "Sequência feita no flop, não nuts",
    "sequência própria: trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "n42-c8",
    "Blank",
    ["9d", "8c", "7d", "3h", "4s"],
    ["5d", "5c"],
    "CHECK",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência no river: fora dos grupos de aposta deste spot. Check."
  ),
  coach(
    "n43-c9",
    "Blank",
    ["5h", "2s", "7s", "8d", "4c"],
    ["7c", "5c"],
    "CHECK",
    "Dois pares com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "n44-c10",
    "Flush",
    ["9d", "Td", "9s", "7d", "Ah"],
    ["6d", "Th"],
    "CHECK",
    "Second pair na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "n45-c11",
    "Dobra",
    ["5h", "9h", "9c", "Qd", "4c"],
    ["3s", "9s"],
    "B100",
    "Trinca na dobra",
    "trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "n46-c12",
    "Flush",
    ["8s", "6h", "5h", "Tc", "Jh"],
    ["Td", "6c"],
    "B100",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto; dois pares reais usam B100."
  ),
  // Mãos do trainer do time (BB XC-XX-B, aba Estudo), sexto lote de 11/12/2026.
  coach(
    "o01-p01",
    "Dobra",
    ["9d", "Ah", "7d", "7c", "4s"],
    ["3d", "5d"],
    "B25",
    "Sem par, 9 high ou menor",
    "sem par próprio: 9-high ou menor blefa no size baixo, B25."
  ),
  coach(
    "o02-p05",
    "Flush",
    ["7c", "2c", "3h", "Kc", "Ad"],
    ["6s", "5c"],
    "B100",
    "Sem par com carta do naipe do flush",
    "river de flush: blefe elegível com carta do naipe do flush usa B100."
  ),
  coach(
    "o03-p08",
    "Dobra",
    ["6d", "5s", "5c", "Ah", "Qc"],
    ["8h", "5d"],
    "B100",
    "Trinca",
    "trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "o04-p10",
    "Dobra",
    ["Jh", "Tc", "5s", "Ad", "Ts"],
    ["Qh", "9c"],
    "B100",
    "Q high sem par com A no board",
    "Q-high: T-high ou maior blefa no size alto, B100, excluindo A-high."
  ),
  coach(
    "o05-p11",
    "Flush",
    ["Ts", "6s", "2s", "3h", "Qd"],
    ["7c", "Th"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  coach(
    "o06-p13",
    "Blank",
    ["9c", "Kd", "Th", "2d", "6c"],
    ["3s", "Qh"],
    "B100",
    "Q high sem par",
    "J-high ou Q-high sem par blefa no size alto: B100."
  ),
  coach(
    "o07-p14",
    "Flush",
    ["4s", "9s", "Ts", "8c", "8h"],
    ["Tc", "2c"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "o08-p15",
    "Blank",
    ["2h", "5c", "3h", "7c", "4s"],
    ["3d", "9d"],
    "CHECK",
    "Par baixo com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "o09-p16",
    "Blank",
    ["9s", "3h", "7h", "Qd", "5c"],
    ["Jh", "Th"],
    "B100",
    "J high sem par",
    "J-high ou Q-high sem par blefa no size alto: B100."
  ),
  coach(
    "o10-p17",
    "Blank",
    ["Js", "7c", "2d", "6d", "Ah"],
    ["Jd", "9s"],
    "B40",
    "Second pair",
    RIVER_B40
  ),
  coach(
    "o11-p18",
    "Blank",
    ["8s", "7d", "2c", "6d", "Qh"],
    ["8h", "7h"],
    "B70",
    "Dois pares reais",
    "correção final do professor: top pairs ou melhor pertencem ao valor de size alto; dois pares reais usam B70."
  ),
  coach(
    "o12-p20",
    "Dobra",
    ["4c", "6h", "6s", "Kh", "2d"],
    ["7s", "5h"],
    "B25",
    "Sem par, 9 high ou menor",
    "sem par próprio: 9-high ou menor blefa no size baixo, B25."
  ),
  coach(
    "o13-p21",
    "Dobra",
    ["Ts", "3c", "8d", "8s", "Kc"],
    ["6h", "9c"],
    "B40",
    "Sem par, 9 high ou menor",
    "sem par próprio: 9-high ou menor blefa no size baixo, B40."
  ),
  coach(
    "o14-p25",
    "Blank",
    ["6c", "7s", "Tc", "4h", "Qh"],
    ["Jc", "Qd"],
    "B70",
    "Top pair",
    "top pair usa size alto: B70."
  ),
  coach(
    "o15-p26",
    "Blank",
    ["2c", "Kd", "5s", "4h", "3s"],
    ["8c", "Kc"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "o16-p27",
    "Flush",
    ["4s", "Kd", "6s", "Ts", "5h"],
    ["3h", "Kc"],
    "B100",
    "Top pair",
    "top pair usa size alto: B100."
  ),
  coach(
    "o17-p28",
    "Dobra",
    ["9h", "Jd", "Js", "6c", "Ac"],
    ["2s", "As"],
    "B40",
    "Top pair em board dobrado com A no river",
    "board dobrado: trincas ganham prioridade no valor alto. Top pair ou overpair usa o size baixo, B40."
  ),
  coach(
    "o18-p29",
    "Flush",
    ["5h", "6d", "Qs", "3d", "4d"],
    ["9h", "7c"],
    "B40",
    "Sequência feita no river com flush possível",
    "sequência própria com quatro cartas para a sequência no river e flush possível: mão feita por valor em B40."
  ),
  coach(
    "o19-p31",
    "Blank",
    ["4h", "3s", "5d", "6d", "Ks"],
    ["2c", "Kd"],
    "B40",
    "Sequência feita no turn, não nuts",
    "sequência própria com quatro cartas para a sequência já no turn. No river desta interação, B40 é o único size de aposta: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "o20-p32",
    "Flush",
    ["7h", "2h", "4c", "Kh", "4s"],
    ["4h", "Qd"],
    "B100",
    "Trinca na dobra com reserva de check-raise",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "o21-p33",
    "Dobra",
    ["3s", "2s", "9c", "Th", "3d"],
    ["Tc", "4c"],
    "B25",
    "Top pair na dobra",
    "dobra simples no board: top pair ou overpair usa B25."
  ),
  coach(
    "o22-p34",
    "Flush",
    ["8s", "7c", "8c", "5s", "Jc"],
    ["8h", "6s"],
    "B100",
    "Trinca na dobra",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas."
  ),
  coach(
    "o23-p35",
    "Blank",
    ["2c", "3h", "Js", "7s", "Ah"],
    ["Qd", "Jd"],
    "B40",
    "Second pair",
    RIVER_B40
  ),
  coach(
    "o24-p36",
    "Flush",
    ["5c", "7d", "2h", "4d", "8d"],
    ["6d", "Td"],
    "B40",
    "Flush abaixo de K",
    "flush abaixo de K aposta B40."
  ),
  coach(
    "o25-p37",
    "Flush",
    ["9h", "7s", "4h", "Js", "Th"],
    ["5h", "2h"],
    "B40",
    "Flush abaixo de K",
    "flush abaixo de K aposta B40."
  ),
  coach(
    "o26-p38",
    "Blank",
    ["Jc", "Th", "5h", "Kc", "Qd"],
    ["3c", "3s"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência abertas no river e sem flush possível: o último par do board ou pocket abaixo dele blefa 50% B100 e dá check em 50%. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "o27-p39",
    "Flush",
    ["2c", "Th", "9s", "Jh", "9h"],
    ["Ks", "9c"],
    "B100",
    "Trinca na dobra com reserva de check-raise",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "o28-p40",
    "Flush",
    ["4s", "3d", "4h", "Js", "5s"],
    ["4c", "Kh"],
    "B100",
    "Trinca na dobra com reserva de check-raise",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "o29-p41",
    "Flush",
    ["9s", "5s", "3s", "8s", "8c"],
    ["Qs", "6s"],
    "B25",
    "Flush abaixo do nut em board dobrado",
    "flush próprio em board dobrado com quatro cartas do mesmo naipe. Flush abaixo do nut flush: B25 em 100%."
  ),
  coach(
    "o30-p42",
    "Flush",
    ["7c", "4c", "6c", "Jc", "9d"],
    ["7s", "Tc"],
    "B100",
    "Flush",
    "flush próprio: trincas ou melhor pertencem ao valor de size alto."
  ),
  coach(
    "o31-p43",
    "Blank",
    ["8h", "9s", "Td", "3d", "2h"],
    ["8s", "Qc"],
    "B25",
    "Third pair com kicker Q",
    "melhores third pairs têm kicker J+ e compõem B25, sem completar draws do board."
  ),
  coach(
    "o32-p44",
    "Dobra",
    ["8s", "3c", "2d", "8d", "9s"],
    ["6h", "8c"],
    "B70",
    "Trinca na dobra com carta alta no river",
    "trincas ou melhor pertencem ao valor de size alto. Neste board, com a carta alta no river, o size é B70."
  ),
  coach(
    "o33-p45",
    "Blank",
    ["9h", "Ac", "Qd", "Js", "Td"],
    ["4c", "Ah"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "o34-p46",
    "Blank",
    ["Js", "7c", "Ah", "Tc", "8h"],
    ["Ad", "4h"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "top pair com quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "o35-p47",
    "Blank",
    ["6d", "8s", "2h", "Qc", "Ks"],
    ["8c", "Kc"],
    "B40",
    "Dois pares formados no river",
    "dois pares formados no river apostam B40 para proteger o range do size baixo."
  ),
  coach(
    "o36-p48",
    "Dobra",
    ["2h", "4s", "3h", "8c", "2c"],
    ["4c", "Kh"],
    "CHECK",
    "Segundo par na dobra",
    DOBRA_SIMPLES
  ),
  coach(
    "o37-p51",
    "Flush",
    ["6d", "5s", "3c", "7c", "4c"],
    ["6c", "8d"],
    "B40",
    "Sequência abaixo da melhor possível com flush possível",
    "sequência própria no river com flush e sequência possíveis. Sequência abaixo da melhor possível: valor B40."
  ),
  coach(
    "o38-p52",
    "Blank",
    ["Jc", "8c", "3h", "Th", "2s"],
    ["Ts", "7h"],
    "B25",
    "Second pair",
    SECOND_PAIR
  ),
  // Mãos do trainer do time (BB XC-XX-B, sessão de situações difíceis), sétimo lote de 11/12/2026.
  coach(
    "p01-q01",
    "Dobra",
    ["5d", "Ts", "9d", "Ac", "5s"],
    ["5h", "Qs"],
    "B100",
    "Trinca na dobra com reserva de check-raise",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p02-q02",
    "Blank",
    ["4c", "3h", "7s", "Qd", "Js"],
    ["6c", "5d"],
    "B100",
    "Sequência já nuts no turn",
    "sequência própria: trincas ou melhor e overpair pertencem ao valor de size alto. Já era nuts no turn: 75% bet e 25% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 75, B100. De 76 a 100, check.",
    { ate: 75, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p03-q03",
    "Dobra",
    ["5s", "Kd", "9h", "Jh", "9d"],
    ["9s", "Ac"],
    "B100",
    "Trinca na dobra com reserva de check-raise",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p04-q04",
    "Flush",
    ["6d", "3s", "4s", "2d", "As"],
    ["9s", "Ks"],
    "B70",
    "Flush de K com quatro cartas para a sequência",
    "flush próprio com quatro cartas para a sequência no river e flush possível: flush de A ou K aposta B70. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B70. De 51 a 100, check.",
    { ate: 50, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "p05-q05",
    "Flush",
    ["8s", "Js", "6s", "6d", "Ts"],
    ["7h", "5c"],
    "B25",
    "Sem par em board dobrado com quatro do naipe",
    "board dobrado com quatro cartas do mesmo naipe: air sem par próprio usa o size baixo, B25 em 100%."
  ),
  coach(
    "p06-q06",
    "Dobra",
    ["2h", "4c", "2d", "5d", "Ts"],
    ["6h", "Kh"],
    "B70",
    "K high sem par",
    "K-high, J-high ou Q-high sem par blefa no size alto: B70."
  ),
  coach(
    "p07-q07",
    "Blank",
    ["8c", "7s", "6s", "Tc", "Kd"],
    ["3d", "4d"],
    "B40",
    "Sem par com quatro cartas para a sequência no turn",
    "mão sem melhora sobre o board, com quatro cartas para a sequência já no turn: B40 é o único size de aposta. A frequência segue o grupo da mão; não há frequência universal definida."
  ),
  coach(
    "p08-q09",
    "Blank",
    ["6h", "7c", "4s", "Th", "8c"],
    ["8d", "Ad"],
    "CHECK",
    "Second pair com quatro cartas para a sequência",
    "quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two."
  ),
  coach(
    "p09-q10",
    "Flush",
    ["5h", "2h", "As", "Ts", "Qs"],
    ["4h", "Jh"],
    "B25",
    "J high com river de flush",
    "river de flush sem blocker para apostar alto: outros blefes elegíveis usam o size baixo, B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "p10-q11",
    "Dobra",
    ["8c", "Tc", "7s", "9s", "9h"],
    ["Js", "3c"],
    "B40",
    "Sequência feita no turn em board dobrado",
    "sequência própria com quatro cartas para a sequência já no turn: B40 é o único size, sem aplicar a regra da sequência formada apenas no river. 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p11-q13",
    "Blank",
    ["3d", "9h", "4s", "As", "5c"],
    ["2d", "5h"],
    "B100",
    "Sequência para cima (roda) com quatro abertas",
    "sequência própria com quatro cartas para a sequência abertas no river, sem flush possível: sequência para cima ou mão superior usa 50% B100 e 50% B40. Com RNG de 1 a 50, B100. De 51 a 100, B40.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "p12-q14",
    "Flush",
    ["8d", "Ts", "3s", "2c", "Qs"],
    ["7s", "As"],
    "B100",
    "Flush nuts no river",
    "flush próprio: virou nuts no river, trincas ou melhor pertencem ao valor de size alto. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p13-q15",
    "Flush",
    ["Ah", "Kh", "4h", "5h", "5s"],
    ["7h", "4c"],
    "B25",
    "Flush baixo em board dobrado com quatro do naipe",
    "flush próprio em board dobrado com quatro cartas do mesmo naipe: flush abaixo do nut usa B25 em 75% e check em 25%. Quanto mais alto o flush dentro do grupo, maior a frequência. Com RNG de 1 a 75, B25. De 76 a 100, check.",
    { ate: 75, acao: "B25", senao: "CHECK" }
  ),
  coach(
    "p14-q16",
    "Flush",
    ["7h", "Jd", "4d", "5d", "Tc"],
    ["Qd", "Kd"],
    "B100",
    "Flush de K",
    "flush próprio: trincas ou melhor pertencem ao valor de size alto. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p15-q17",
    "Flush",
    ["7d", "3c", "Ac", "4h", "2c"],
    ["8s", "7c"],
    "CHECK",
    "Second pair com quatro para a sequência e flush possível",
    "segundo par com quatro cartas para a sequência no river e flush possível: fora dos grupos de aposta deste spot, 100% check."
  ),
  coach(
    "p16-q18",
    "Dobra",
    ["6c", "2h", "7c", "8h", "6h"],
    ["9s", "Tc"],
    "B100",
    "Sequência nuts no turn em board dobrado",
    "sequência nuts já feita no turn, board dobrado no river: trincas ou melhor pertencem ao valor de size alto. Reserva de mão forte: 50% B100 e 50% check, para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p17-q19",
    "Blank",
    ["Js", "5d", "Qc", "8s", "Td"],
    ["4h", "5s"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência abertas no river e sem flush possível: o último par do board ou pocket abaixo dele blefa 50% B100 e dá check em 50%. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p18-q20",
    "Blank",
    ["8h", "5c", "3h", "2s", "6c"],
    ["7s", "4s"],
    "B100",
    "Sequência para cima ou mão superior",
    "sequência própria com quatro cartas para a sequência abertas no river e sem flush possível: sequência para cima ou mão superior usa 50% B100 e 50% B40. Com RNG de 1 a 50, B100. De 51 a 100, B40.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "p19-q21",
    "Blank",
    ["Tc", "8c", "7h", "9d", "Qh"],
    ["Js", "9s"],
    "B40",
    "Sequência feita, com a sequência possível desde o turn",
    "sequência própria com quatro cartas para a sequência já no turn. No river desta interação, B40 é o único size de aposta: 75% B40 e 25% check. A frequência segue o grupo desta mão, sem aplicar a regra de sequência formada apenas no river. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p20-q22",
    "Dobra",
    ["Ad", "5h", "3s", "7d", "As"],
    ["Ah", "7c"],
    "B100",
    "Full house que virou nuts no river",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Virou nuts no river: 50% bet e 50% check, para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p21-q23",
    "Flush",
    ["8d", "As", "Qs", "Kc", "3s"],
    ["Ad", "7h"],
    "B100",
    "Top pair com flush possível",
    "top pair usa size alto: B100. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p22-q24",
    "Flush",
    ["2h", "3c", "8h", "3h", "6s"],
    ["Th", "As"],
    "B100",
    "A high com carta do naipe do flush",
    "A high, K high ou Q high elegível: flush e sequência completados juntos ou quatro cartas para a sequência, respeitando o blocker do flush quando presente. O size é condicional à aposta e não há frequência universal definida para este grupo: B100."
  ),
  coach(
    "p23-q25",
    "Flush",
    ["6h", "8h", "Jd", "Th", "7s"],
    ["3h", "Js"],
    "CHECK",
    "Top pair com quatro cartas para a sequência e flush possível",
    "top pair com quatro cartas para a sequência no river e flush possível: fora dos grupos de aposta deste spot, 100% check."
  ),
  coach(
    "p24-q26",
    "Blank",
    ["6d", "4s", "7h", "Js", "5d"],
    ["4h", "Qh"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "par baixo com quatro cartas para a sequência abertas no river e sem flush possível: o último par do board ou pocket abaixo dele blefa 50% B100 e dá check em 50%. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p25-q27",
    "Flush",
    ["7s", "4h", "9h", "6c", "3h"],
    ["Ac", "4c"],
    "B40",
    "Quarto par com quatro cartas para a sequência e flush possível",
    "par baixo com quatro cartas para a sequência no river e flush possível: o quarto par blefa B40 em 50%. Com RNG de 1 a 50, B40. De 51 a 100, check.",
    { ate: 50, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p26-q28",
    "Blank",
    ["2d", "3c", "8s", "Kc", "6s"],
    ["5s", "4d"],
    "B100",
    "Sequência que virou nuts no river",
    "sequência própria: trincas ou melhor e overpair pertencem ao valor de size alto. Virou nuts no river: 50% bet e 50% check, para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p27-q29",
    "Flush",
    ["8s", "9s", "Ah", "Js", "6s"],
    ["Ts", "Qs"],
    "B100",
    "Sequência já nuts no turn",
    "sequência própria: trincas ou melhor e overpair pertencem ao valor de size alto. Já era nuts no turn: 75% bet e 25% check, para buscar check-raise se o vilão apostar. Com RNG de 1 a 75, B100. De 76 a 100, check.",
    { ate: 75, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p28-q30",
    "High card no river",
    ["5c", "2d", "3s", "7h", "Jc"],
    ["4h", "6h"],
    "B70",
    "Sequência que já era nuts no turn",
    "sequência própria: trincas ou melhor e overpair pertencem ao valor de size alto. Já era nuts no turn: 75% bet e 25% check, para buscar check-raise se o vilão apostar. Com high card no river o size alto é B70. Com RNG de 1 a 75, B70. De 76 a 100, check.",
    { ate: 75, acao: "B70", senao: "CHECK" }
  ),
  coach(
    "p29-q31",
    "Blank",
    ["Ad", "4s", "Kc", "7c", "2s"],
    ["3s", "5s"],
    "B100",
    "Sequência que virou nuts no river",
    "sequência própria: trincas ou melhor e overpair pertencem ao valor de size alto. Virou nuts no river: 50% bet e 50% check, para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p30-q32",
    "Dobra",
    ["6s", "9s", "8c", "9d", "4c"],
    ["3c", "Tc"],
    "B100",
    "Sem par com T-high ou maior",
    "sem par próprio: T-high ou maior blefa B100, excluindo A-high. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p31-q33",
    "Sequência",
    ["2h", "5h", "6d", "3s", "4d"],
    ["3h", "Ac"],
    "CHECK",
    "Mão sem melhora sobre o board",
    "mão sem melhora sobre o board: a sequência ficou possível no river e é compartilhada pelo board. A mão não melhora a sequência: 100% check."
  ),
  coach(
    "p32-q34",
    "Flush",
    ["Jd", "2c", "4c", "3s", "Kc"],
    ["9c", "Ah"],
    "B100",
    "A high elegível",
    "A high, K high ou Q high elegível: flush e sequência completados juntos ou quatro cartas para a sequência, respeitando o blocker do flush quando presente. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p33-q35",
    "Dobra",
    ["7s", "9h", "8d", "Kd", "Kh"],
    ["Ts", "3d"],
    "B100",
    "Sem par com T-high ou maior",
    "sem par próprio: T-high ou maior blefa B100, excluindo A-high. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p34-q36",
    "Dobra",
    ["4d", "3c", "4h", "Qh", "Qs"],
    ["8d", "5d"],
    "B100",
    "Sem par em board com duas dobras",
    "sem par próprio em board com duas dobras: B100 é o único size de aposta, e os blefes baixos de 9-high ou menos usam B100."
  ),
  coach(
    "p35-q37",
    "Blank",
    ["Qc", "3s", "9d", "6d", "4c"],
    ["5c", "9s"],
    "B25",
    "Second pair",
    "second pair: correção final do professor, second pairs sempre usam o menor size da situação (B25), qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "p36-q38",
    "Flush",
    ["2d", "Tc", "Kc", "5c", "7c"],
    ["9d", "Jd"],
    "B25",
    "J high em river de flush",
    "J high em river de flush: sem blocker para apostar alto, outros blefes elegíveis usam o size baixo B25. Não exigir blocker para o blefe baixo."
  ),
  coach(
    "p37-q39",
    "Flush",
    ["5h", "7h", "3h", "5d", "6h"],
    ["6d", "4d"],
    "B25",
    "Sequência em board dobrado com quatro do naipe",
    "sequência própria em board dobrado com quatro cartas do mesmo naipe: B25 no bucket de 50%. Com RNG de 1 a 50, B25. De 51 a 100, check.",
    { ate: 50, acao: "B25", senao: "CHECK" }
  ),
  coach(
    "p38-q40",
    "High card no river",
    ["7d", "8s", "2h", "5h", "Kc"],
    ["8h", "As"],
    "B40",
    "Second pair com high card no river",
    "second pair: correção final do professor, second pairs sempre usam o menor size da situação. Com high card no river o menor size é B40, qualquer kicker e mesmo com draws bustados."
  ),
  coach(
    "p39-q41",
    "Dobra",
    ["9d", "Js", "Qd", "6c", "6d"],
    ["9h", "Qc"],
    "B25",
    "Dois pares em dobra simples",
    "dois pares próprios em dobra simples no board: a força relativa da mão define o size. Top pair ou overpair usa B25. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p40-q42",
    "Blank",
    ["Td", "9s", "8c", "Js", "3d"],
    ["5h", "Jd"],
    "B40",
    "Top pair com quatro cartas já no turn",
    "top pair com quatro cartas para a sequência já no turn. No river desta interação, B40 é o único size de aposta. A frequência segue o grupo desta mão, sem aplicar a regra de sequência formada apenas no river. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p41-q43",
    "High card no river",
    ["6c", "8c", "Jh", "8d", "Kd"],
    ["2c", "Kc"],
    "B40",
    "Top pair em board dobrado",
    "board dobrado: trincas ganham prioridade no valor alto. Top pair ou overpair usa o size baixo, B40 com high card no river. Um segundo par da mão que não entra na melhor combinação não conta como dois pares reais. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p42-q44",
    "Flush",
    ["3h", "2h", "6h", "7h", "7c"],
    ["2s", "Jc"],
    "CHECK",
    "Par baixo em dobrado com quatro do naipe",
    "par baixo ou underpair em board dobrado com quatro cartas do mesmo naipe: dois pares e demais mãos fora do range de aposta ficam em check. 100% check."
  ),
  coach(
    "p43-q45",
    "High card no river",
    ["7c", "3s", "4s", "7h", "Kc"],
    ["7s", "6h"],
    "B70",
    "Trinca em board dobrado",
    "trincas ou melhor e overpair pertencem ao valor de size alto, que com high card no river é B70. O size é condicional à aposta e não há frequência universal definida para este grupo."
  ),
  coach(
    "p44-q46",
    "Flush",
    ["9d", "4s", "5s", "2c", "As"],
    ["Ts", "4h"],
    "B40",
    "Quarto par com quatro cartas para a sequência e flush possível",
    "par baixo com quatro cartas para a sequência no river e flush possível: o quarto par blefa B40 em 50%. Com RNG de 1 a 50, B40. De 51 a 100, check.",
    { ate: 50, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p45-q47",
    "Sequência",
    ["4h", "6c", "5c", "7s", "7d"],
    ["3s", "Qd"],
    "B40",
    "Sequência com quatro cartas já no turn",
    "quatro cartas para a sequência já estavam no turn. No river, B40 é o único size, com 75% bet e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p46-q48",
    "Sequência",
    ["2d", "8h", "Ts", "Tc", "7d"],
    ["Jc", "9c"],
    "B100",
    "Sequência em board dobrado, reserva de mão forte",
    "dobra simples no board: trinca ou melhor usa B100, com reserva de XR nas mãos selecionadas. Reserva de mão forte: 50% bet e 50% check. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p47-q49",
    "Dobra",
    ["9s", "9d", "7h", "Ts", "9c"],
    ["9h", "6s"],
    "B100",
    "Quadra em board dobrado, reserva de mão forte",
    "quadra é trinca ou melhor: B100 em 50% e check em 50% para buscar check-raise. Com RNG de 1 a 50, B100. De 51 a 100, check. Virou nuts no river.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p48-q50",
    "Dobra",
    ["Qc", "8h", "5c", "Qh", "5h"],
    ["3d", "3c"],
    "B100",
    "Par anulado em duas dobras",
    "duas dobras no board: B100 é o único size de aposta. O par original foi anulado pelos dois pares maiores da mesa; a mão joga o board e usa B100 no grupo de blefes de pares anulados. Sem frequência universal definida."
  ),
  coach(
    "p49-q51",
    "Dobra",
    ["Td", "Kh", "Ac", "3s", "3c"],
    ["Qc", "9d"],
    "CHECK",
    "Q-high em board A-K dobrado",
    "Q-high com A+K no board só blefa em flush + sequência juntos ou quatro cartas para sequência. Fora dessas condições, 100% check."
  ),
  coach(
    "p50-q52",
    "High card no river",
    ["Jc", "4d", "6c", "Ts", "As"],
    ["7s", "5s"],
    "B40",
    "9-high ou menor sem par, high card no river",
    "sem par próprio, 9-high ou menor blefa no size baixo: B40, com high card no river. Size condicional à aposta, sem frequência universal definida."
  ),
  coach(
    "p51-q53",
    "Sequência",
    ["5c", "2s", "4s", "8h", "6c"],
    ["Ks", "3s"],
    "B40",
    "Sequência para baixo com quatro abertas no river",
    "quatro cartas para a sequência abertas no river, sem flush possível. Sequência para baixo: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "p52-q54",
    "Dobra",
    ["7d", "4c", "9h", "9c", "Jc"],
    ["9s", "Kh"],
    "B100",
    "Trinca em board dobrado, reserva de mão forte",
    "dobra simples no board: trinca ou melhor usa B100, com reserva de XR. Reserva de mão forte: 50% bet e 50% check. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p53-q55",
    "Flush",
    ["2s", "8d", "4d", "5d", "7c"],
    ["7d", "Qc"],
    "CHECK",
    "Segundo par com quatro para a sequência e flush possível",
    "segundo par com quatro cartas para a sequência no river e flush possível, fora dos grupos de aposta deste spot: 100% check."
  ),
  coach(
    "p54-q56",
    "Flush",
    ["Qh", "Ad", "Jh", "Tc", "5h"],
    ["6d", "Ah"],
    "CHECK",
    "Top pair com quatro para a sequência e flush possível",
    "top pair com quatro cartas para a sequência no river e flush possível, fora dos grupos de aposta deste spot: 100% check."
  ),
  coach(
    "p55-q57",
    "Dobra",
    ["5s", "3c", "8s", "6d", "5d"],
    ["7s", "4d"],
    "B100",
    "Sequência em board dobrado, B100 fixo",
    "dobra simples no board: a força relativa da mão define o size. Trinca ou melhor usa B100. O painel não mostrou reserva de check, só B100, sem frequência universal definida."
  ),
  coach(
    "p56-q58",
    "Sequência",
    ["Ts", "Jh", "2d", "9h", "8c"],
    ["Jd", "3d"],
    "CHECK",
    "Top pair com quatro cartas para a sequência",
    "quatro cartas para a sequência: segundo par e demais pares simples ficam em check. Dois pares entram no valor quando são top two. 100% check."
  ),
  coach(
    "p57-q59",
    "Dobra",
    ["2c", "5h", "2h", "7d", "5c"],
    ["5d", "3h"],
    "B100",
    "Full house em duas dobras",
    "duas dobras no board: B100 é o único size de aposta. Trincas ou melhor e overpair pertencem ao valor de size alto. Sem frequência universal definida."
  ),
  coach(
    "p58-q60",
    "Dobra",
    ["5c", "3s", "6h", "Kc", "6s"],
    ["3c", "6d"],
    "B100",
    "Full house em board dobrado, B100 fixo",
    "dobra simples no board: trinca ou melhor usa B100, com reserva de XR nas mãos selecionadas. O painel não mostrou reserva de check, só B100, sem frequência universal definida."
  ),
  coach(
    "p59-q61",
    "Sequência",
    ["7h", "3c", "Jc", "8d", "9h"],
    ["Tc", "7c"],
    "B40",
    "Sequência para cima com quatro abertas no river",
    "quatro cartas para a sequência abertas no river, sem flush possível. Sequência para cima ou mão superior: 50% B100 e 50% B40, sem check. Com RNG de 1 a 50, B100. De 51 a 100, B40.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "p60-q62",
    "Flush",
    ["Qd", "3s", "9c", "Ac", "8c"],
    ["Th", "Js"],
    "B100",
    "Sequência própria em board seco com flush possível",
    "sequência própria: trinca ou melhor e overpair pertencem ao valor de size alto. Reserva de mão forte: 50% bet e 50% check para buscar check-raise. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p61-q63",
    "Flush",
    ["Ks", "9c", "8d", "Qc", "8c"],
    ["Ac", "4c"],
    "B100",
    "Flush de A em dobra simples",
    "flush próprio em dobra simples: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "p62-q64",
    "Sequência",
    ["6s", "2c", "5c", "Qh", "4d"],
    ["Kh", "3c"],
    "B100",
    "Sequência para cima ou mão superior (3 em 2-4-5-6)",
    "quatro cartas para a sequência abertas no river, sem flush possível. Sequência para cima ou mão superior: 50% B100 e 50% B40. Com RNG de 1 a 50, B100. De 51 a 100, B40. Diverge de `p51`, que tem a mesma sequência baixa e veio 75% B40 e 25% check (pendência 30).",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "p63-q65",
    "High card no river",
    ["9s", "5h", "8s", "9c", "Qd"],
    ["6c", "Qc"],
    "B40",
    "Top pair em board dobrado com high card no river",
    "board dobrado: trincas ganham prioridade no valor alto. Top pair ou overpair usa o size baixo, que com high card no river (Q) é B40. Um segundo par da mão que não entra na melhor combinação não conta como dois pares reais."
  ),
  coach(
    "p64-q66",
    "Flush",
    ["5h", "6s", "4s", "7s", "3s"],
    ["3h", "Ts"],
    "B40",
    "Flush abaixo de A, K e Q",
    "river com flush e sequência possíveis. Flush abaixo da faixa A/K/Q: valor no B40. Size condicional à aposta, sem frequência universal definida."
  ),
  coach(
    "p65-q67",
    "Blank",
    ["Td", "8s", "9h", "7h", "2s"],
    ["Tc", "Ac"],
    "B40",
    "Top pair com quatro cartas já no turn",
    "quatro cartas para a sequência já estavam no turn. No river, B40 é o único size de aposta. A frequência segue o grupo da mão, sem aplicar a regra de sequência formada apenas no river."
  ),
  coach(
    "p66-q68",
    "Dobra",
    ["7d", "6d", "2s", "6c", "7c"],
    ["9c", "6s"],
    "B100",
    "Full house em duas dobras",
    "duas dobras no board: B100 é o único size de aposta. Trincas ou melhor e overpair pertencem ao valor de size alto. Sem frequência universal definida."
  ),
  coach(
    "p67-q69",
    "Flush",
    ["Ks", "Qs", "As", "9d", "Js"],
    ["Kh", "6s"],
    "CHECK",
    "Segundo par com quatro para a sequência e flush possível",
    "segundo par com quatro cartas para a sequência no river e flush possível, fora dos grupos de aposta deste spot: 100% check."
  ),
  coach(
    "p68-q70",
    "Flush",
    ["Ts", "Jc", "6s", "7c", "8c"],
    ["Td", "Qh"],
    "CHECK",
    "Segundo par com quatro para a sequência e flush possível",
    "segundo par com quatro cartas para a sequência no river e flush possível, fora dos grupos de aposta deste spot: 100% check."
  ),
  coach(
    "p69-q71",
    "Flush",
    ["Td", "6d", "Qd", "Th", "8d"],
    ["3c", "3s"],
    "CHECK",
    "Par baixo em dobrado com quatro do naipe",
    "par baixo (underpair) em board dobrado com quatro cartas do mesmo naipe. Dois pares e demais mãos fora do range de aposta ficam em check: 100% check."
  ),
  // Mãos do trainer (BB XC-XX-B, blind test do módulo 18), confirmadas pelo painel do exercício em dezembro de 2026.
  coach(
    "z20-seq-quatro-naipe",
    "Flush",
    ["3s", "4s", "2c", "As", "Js"],
    ["5h", "7c"],
    "B100",
    "Sequência própria com quatro do naipe na mesa",
    "sequência própria (roda A-2-3-4-5) pertence ao valor de size alto, mesmo com quatro cartas do naipe na mesa e sem carta do naipe na mão: 100% B100, sem split. Só esse exemplo confirmado pelo painel."
  ),
  coach(
    "z21-terceiro-par-turn",
    "Sequência",
    ["9h", "Ts", "Ks", "Jd", "3s"],
    ["6s", "Td"],
    "B40",
    "Terceiro par com quatro cartas para a sequência já no turn",
    "quatro cartas para a sequência já estavam no turn: no river B40 é o único size de aposta. A frequência segue o grupo desta mão: 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "z22-jhigh-duas-dobras",
    "Dobra",
    ["7h", "Th", "As", "7d", "Ah"],
    ["9d", "Jd"],
    "B100",
    "J-high em duas dobras sem carta do naipe",
    "duas dobras no board: B100 é o único size de aposta. River de flush: sem blocker para apostar alto, outros blefes elegíveis usam o size único B100. Não exigir blocker para o blefe baixo. Não há frequência universal definida para este grupo."
  ),
  coach(
    "z23-par-anulado-k",
    "Dobra",
    ["4h", "3c", "Ah", "Ad", "4d"],
    ["3s", "Kh"],
    "CHECK",
    "Par anulado, K-high em duas dobras",
    "duas dobras no board: o par original foi anulado pelos dois pares maiores da mesa; não é terceiro par de valor. A carta própria restante só participa como kicker. A exceção de showdown de A-high e equivalentes é preservada: 100% check nesta textura."
  ),
  coach(
    "z24-seq-nuts-dobra-flush",
    "Dobra",
    ["Td", "Jh", "Qh", "Ah", "Ac"],
    ["Kc", "5s"],
    "B100",
    "Sequência própria em dobrado com quatro seguidas e flush possível",
    "sequência própria: trincas ou melhor / overpair pertencem ao valor de size alto. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z25-trinca-kicker-a",
    "Dobra",
    ["9c", "Kh", "7c", "2h", "9s"],
    ["9h", "Ad"],
    "B100",
    "Trinca na dobra com reserva de check-raise (kicker A)",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z26-dois-pares-proprios",
    "Dobra",
    ["4c", "2s", "5h", "3s", "5c"],
    ["3h", "4s"],
    "B40",
    "Dois pares próprios com quatro cartas para a sequência já no turn",
    "quatro cartas para a sequência já estavam no turn. No river desta interação, B40 é o único size de aposta. A frequência segue o grupo desta mão, sem aplicar a regra de sequência formada apenas no river. Não há frequência universal definida para este grupo."
  ),
]

export const situacoes18: SituacaoRiver[] = [
  // As seis mãos da aula.
  primeira(
    {
      id: "x1-a5",
      tipo: "Sequência",
      board: ["Ad", "6c", "Kh", "Qs", "9d"],
      hero: ["As", "5c"],
      certa: "B100",
      classe: "Top pair com kicker ruim",
      porque:
        "o range do BTN está capado, então o top pair vira o nuts e vai no size alto, mesmo com kicker ruim. Não é mão de bloco.",
    },
    1 / 3
  ),
  primeira(
    {
      id: "x2-55",
      tipo: "Sequência",
      board: ["7d", "9s", "Kh", "Jc", "6c"],
      hero: ["5s", "5h"],
      certa: "B100",
      classe: "Par baixo sem bluff natural",
      porque:
        "os draws do flop fizeram sequência e quase não há bluff natural. O 55 vira o bluff, no size alto, e ataca 6-x, 7-x e 9-x.",
    },
    0.25
  ),
  primeira(
    {
      id: "x3-q7",
      tipo: "Dobra",
      board: ["9d", "Qd", "6h", "3h", "Qh"],
      hero: ["Qc", "7s"],
      certa: "B100",
      classe: "Trinca com muitos draws bustados",
      porque:
        "há muitos bluffs disponíveis, então o valor toma mais call. O size alto é o pote e pode passar dele.",
    },
    0.4
  ),
  primeira(
    {
      id: "x4-q8",
      tipo: "Dobra",
      board: ["Jd", "Qc", "4d", "Jh", "3s"],
      hero: ["Qd", "8h"],
      certa: "B25",
      aceita: ["B40"],
      classe: "Top pair do flop na dobra",
      porque:
        "o Q-8 extrai de 55 a TT e de A high, então aposta baixo. Os J-x vão no pote. Na dobra simples o top pair usa o size baixo, B25. O B40 também serve, como na aula.",
    },
    0.5
  ),
  primeira(
    {
      id: "x6-t4",
      tipo: "Blank",
      board: ["Jh", "6d", "Ts", "3c", "5c"],
      hero: ["Td", "4d"],
      certa: "B25",
      classe: "Second pair no blank",
      porque:
        "o T-x extrai de pares médios e de A-x e aposta baixo, porque é mão boa e não absoluta. Com J-x, all-in (BTN com 18bb).",
    },
    1 / 3,
    18
  ),
  // Exercício 7: qual 6-x paga contra o bet de 2/3 do BTN.
  ...(
    [
      ["x7-64", ["6h", "4s"], "CALL", "Third pair com kicker baixo"],
      ["x7-69", ["6s", "9c"], "FOLD", "Third pair com kicker que ele blefa"],
      ["x7-6q", ["6h", "Qd"], "FOLD", "Third pair com kicker que ele blefa"],
      ["x7-a6", ["As", "6h"], "CALL", "Third pair com kicker ás"],
    ] as [string, [string, string], AcaoRiver, string][]
  ).map(([id, hero, certa, classe]) =>
    enfrenta(
      {
        id,
        tipo: "Enfrenta o bet: blank",
        board: ["Jh", "6d", "Ts", "3c", "5c"],
        hero,
        certa,
        classe,
        porque:
          certa === "CALL"
            ? "contra o range capado o call vem de mãos que desbloqueiam os bluffs do BTN. Par com kicker baixo ou com ás paga."
            : "a dama e o 9 são cartas que o BTN blefa: o par com esse kicker bloqueia os bluffs que você quer que ele tenha.",
      },
      1 / 3
    )
  ),
  // Exercício 8: qual 4-x paga na dobra.
  ...(
    [
      ["x8-42", ["4s", "2h"], "CALL", "Third pair com kicker baixo"],
      ["x8-48", ["4h", "8s"], "CALL", "Third pair com kicker baixo"],
      ["x8-a4", ["As", "4h"], "CALL", "Third pair com kicker ás"],
      ["x8-49", ["4s", "9h"], "FOLD", "Third pair com kicker que ele blefa"],
      ["x8-4t", ["4h", "Ts"], "FOLD", "Third pair com kicker que ele blefa"],
      ["x8-a9", ["As", "9h"], "FOLD", "A high sem par"],
    ] as [string, [string, string], AcaoRiver, string][]
  ).map(([id, hero, certa, classe]) =>
    enfrenta(
      {
        id,
        tipo: "Enfrenta o bet: dobra",
        board: ["Jd", "Qc", "4d", "Jh", "3s"],
        hero,
        certa,
        classe,
        porque:
          id === "x8-a9"
            ? "o A-9 off não tem par e não paga: é check-fold."
            : certa === "CALL"
              ? "qualquer par é candidato ao call, principalmente com kicker que não bloqueia os bluffs do BTN."
              : "o 9 e o T são cartas que o BTN blefa: o par com esse kicker é péssimo para pagar.",
      },
      0.5
    )
  ),
  // Exercícios 9 e 10: o size muda com a ordem da high card e com a sequência.
  ...variacoes18,
  ...coach18,
  // Mãos do trainer (BB XC-XX-B, teste às cegas do guia), dias 14 a 16/12/2026, confirmadas pelo painel e registradas na pendência.
  coach(
    "z28-second-pair-flush-high-nova",
    "Flush",
    ["2d", "7s", "3s", "4s", "8c"],
    ["Qc", "7h"],
    "B25",
    "Second pair com flush possível e high card nova no river",
    "second pair com três cartas do mesmo naipe na mesa: o degrau da high card nova não vale, fica no size baixo, B25."
  ),
  coach(
    "z29-seq-broadway-dobrado",
    "Dobra",
    ["Qc", "Qd", "Jd", "As", "8s"],
    ["Tc", "Kd"],
    "B100",
    "Sequência própria em dobrado, reserva de mão forte",
    "sequência própria em board dobrado: reserva de mão forte, 50% bet e 50% check. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z30-second-pair-dobrado-high-nova",
    "Dobra",
    ["4h", "3c", "5d", "3d", "Ks"],
    ["5h", "6s"],
    "B40",
    "Second pair em dobrado com high card nova no river",
    "correção final do professor: second pairs sempre usam o menor size da situação (B40), qualquer kicker."
  ),
  coach(
    "z31-roda-para-cima",
    "Sequência",
    ["5s", "9c", "Ah", "2d", "4s"],
    ["3s", "5c"],
    "B100",
    "Sequência para cima (roda com uma só carta que fecha)",
    "sequência para cima ou mão superior: 50% B100 e 50% B40. Com RNG de 1 a 50, B100. De 51 a 100, B40.",
    { ate: 50, acao: "B100", senao: "B40" }
  ),
  coach(
    "z32-seq-dobrado-high-nova",
    "Dobra",
    ["3h", "2h", "4s", "3d", "Kc"],
    ["As", "5c"],
    "B70",
    "Sequência própria em dobrado com high card nova no river",
    "sequência própria: size alto único, B70, sem split. Só um exemplo, e é a roda: confirmar com o coach se vale para toda sequência."
  ),
  coach(
    "z33-seq-nuts-antes-river",
    "Sequência",
    ["7c", "5s", "6d", "Qs", "3h"],
    ["9c", "8h"],
    "B100",
    "Sequência própria que já era nuts antes do river",
    "quatro cartas para a sequência abertas no river, sem flush possível. Nuts em valor alto, com a reserva de Check para XR. Já era nuts no turn: 75% bet e 25% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 75, B100. De 76 a 100, check.",
    { ate: 75, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z34-seq-dobrado-tres-naipe",
    "Dobra",
    ["Qs", "4h", "5c", "3s", "5s"],
    ["7s", "6c"],
    "B100",
    "Sequência própria em dobrado com três do naipe",
    "dobra simples no board: trinca ou melhor usa B100, com a reserva de XR das mãos selecionadas. Reserva de mão forte: 50% bet e 50% check para buscar check-raise se o vilão apostar. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  // Mãos do blind test de 19 a 21/12/2026 registradas pelo guia, sem print do painel do trainer (confirmar quando o painel aparecer).
  coach(
    "z35-k-high-dobrado-tres-naipe",
    "Dobra",
    ["3d", "8s", "4d", "5s", "3s"],
    ["Qd", "Kc"],
    "B25",
    "K high sem carta do naipe em dobrado com três do naipe",
    "pelo guia, sem painel: bluff sem blocker em dobrado com três do naipe usa o size baixo, B25. O A high é a exceção e dá check."
  ),
  coach(
    "z36-t-high-dobra",
    "Dobra",
    ["7d", "4c", "6c", "Ad", "As"],
    ["Ts", "5h"],
    "B100",
    "Sem par com T high em dobrado",
    "pelo guia, sem painel: sem par com T high ou maior em dobrado sem flush e sem quatro seguidas é bluff grande, B100 fixo."
  ),
  coach(
    "z37-par-baixo-seq-river",
    "Sequência",
    ["Qs", "5c", "8h", "6h", "7s"],
    ["5s", "Js"],
    "B100",
    "Par baixo com quatro cartas para a sequência",
    "pelo guia, sem painel: par baixo com quatro seguidas formadas só no river funciona como bluff, 50% B100 e 50% check. Com RNG de 1 a 50, B100. De 51 a 100, check.",
    { ate: 50, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z38-seq-nuts-flop",
    "Blank",
    ["8d", "Js", "9s", "5h", "4c"],
    ["Tc", "Qc"],
    "B100",
    "Sequência que já era nuts antes do river",
    "pelo guia, sem painel: sequência que já era a melhor antes do river, 75% bet e 25% check para buscar check-raise. Com RNG de 1 a 75, B100. De 76 a 100, check.",
    { ate: 75, acao: "B100", senao: "CHECK" }
  ),
  coach(
    "z39-top-pair-dobrado-tres-naipe",
    "Dobra",
    ["3s", "2s", "7s", "Ad", "3h"],
    ["Ah", "5d"],
    "B25",
    "Top pair na dobra com flush possível",
    "pelo guia, sem painel: dobra simples no board, top pair é mão média e usa o size baixo, B25 fixo."
  ),
  coach(
    "z40-top-pair-dobra",
    "Dobra",
    ["9s", "4h", "7h", "7s", "3c"],
    ["9c", "Ks"],
    "B25",
    "Top pair na dobra",
    "pelo guia, sem painel: dobra simples no board, top pair é mão média e usa o size baixo, B25 fixo. O par da mesa não conta como dois pares seus."
  ),
  coach(
    "z41-seq-dobrado-seq-river",
    "Dobra",
    ["4h", "5s", "7c", "4d", "6c"],
    ["3s", "4c"],
    "B40",
    "Sequência com quatro seguidas fechadas no river em board dobrado",
    "pelo guia, sem painel: sequência não nuts em dobrado com quatro seguidas, 75% B40 e 25% check. Com RNG de 1 a 75, B40. De 76 a 100, check.",
    { ate: 75, acao: "B40", senao: "CHECK" }
  ),
  coach(
    "z42-quinto-par-turn",
    "Sequência",
    ["Th", "7c", "6s", "9s", "Jc"],
    ["6d", "5c"],
    "CHECK",
    "Quinto par com quatro cartas para a sequência já no turn",
    "pelo guia, sem painel: quarto e quinto par com quatro seguidas já no turn ficam em check, sem split."
  ),
  coach(
    "z43-full-house-dobra",
    "Dobra",
    ["Td", "3h", "4h", "8s", "3c"],
    ["Th", "3d"],
    "B100",
    "Full house em dobrado",
    "pelo guia, sem painel: full house em board dobrado é B100 fixo, sem split. A exceção é o full house que virou nuts no river, 50/50."
  ),
]
