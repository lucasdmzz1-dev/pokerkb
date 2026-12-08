import { abre, type PosRange } from "@/data/ranges"

export type AcaoDelayed = "Check" | "B40" | "B70" | "B100"
export type PosDelayed = "UTG1" | "HJ" | "CO"
export type TipoDelayed = "seco" | "equity" | "flush" | "seq4" | "dobrado"

// Módulo 19 (Delayed C-Bet Turn OOP): o herói abre de posição inicial com 40bb, o BTN
// paga, o flop termina em check-check e o herói age primeiro no turn. Pote de 6,5 bb
// (open de 2,5 bb) e stack de 37,5 bb atrás. O B100 é o pote; o all-in não entra a 40bb.
export const ABERTURA = 2.5
export const POTE_TURN = 6.5
export const STACK_TURN = 37.5

export const TIPOS_DELAYED: Record<
  TipoDelayed,
  { nome: string; estrategia: string }
> = {
  seco: {
    nome: "Board seco",
    estrategia:
      "Pouca equity no range de bluff (só brocas): o size é B100. Só os três melhores top pairs apostam por valor e o bluff é de equity ou polar, com blocker e sem ser Ax.",
  },
  equity: {
    nome: "Muita equity",
    estrategia:
      "Duas pontas e flush draw dão muita equity direta ao range de bluff: o size é B70. Quase todos os top pairs apostam e o bluff é só de equity.",
  },
  flush: {
    nome: "Flush completo",
    estrategia:
      "Três cartas do naipe no board: o size é B40, para apostar mais mãos. Os melhores top pairs ou melhor apostam por valor e o bluff é só de equity.",
  },
  seq4: {
    nome: "Sequência de quatro",
    estrategia:
      "Quatro cartas de sequência, com uma carta que fecha: o size é B40. Dois pares ou melhor apostam, e o vilão tem poucos dois pares.",
  },
  dobrado: {
    nome: "Board dobrado",
    estrategia:
      "O turn fez par com uma carta do flop: o size é o pote. Dobrou a dama, todos os Qx apostam. Dobrou o segundo par, só a metade dos melhores Jx. O resto dá check.",
  },
}

export interface SituacaoDelayed {
  id: string
  tipo: TipoDelayed
  board: string[]
  pos: PosDelayed
  hero: [string, string]
  certa: AcaoDelayed
  // Outra ação que a aula também aceita.
  aceita?: AcaoDelayed
  classe: string
  porque: string
}

const RANGE: Record<PosDelayed, PosRange> = { UTG1: "EP2", HJ: "HJ", CO: "CO" }
const POSICOES: PosDelayed[] = ["UTG1", "HJ", "CO"]

const cartas = (t: string) => t.split(" ")

// A posição preferida da aula vale se o range do site abre a mão ali; senão, a primeira
// posição inicial que abre. Mão que nenhuma posição abre não entra na Prática.
function s(
  id: string,
  tipo: TipoDelayed,
  board: string,
  hero: string,
  certa: AcaoDelayed,
  classe: string,
  porque: string,
  pref: PosDelayed = "CO",
  aceita?: AcaoDelayed
): SituacaoDelayed[] {
  const mao = cartas(hero) as [string, string]
  const pos = [pref, ...POSICOES.filter((p) => p !== pref)].find((p) =>
    abre(RANGE[p], mao)
  )
  if (!pos) return []
  return [
    {
      id,
      tipo,
      board: cartas(board),
      pos,
      hero: mao,
      certa,
      aceita,
      classe,
      porque,
    },
  ]
}

// Cada mão vem das aulas (A e B, conferidas com os prints do replayer) ou do método de
// decisão do módulo (`theory/19-Delayed-CBet-Turn/11` e `12`). Os naipes dos boards que a
// aula não disse foram escolhidos para combinar com o tipo e conferidos carta a carta.
export const situacoesDelayed: SituacaoDelayed[] = [
  // ----- Aula A -----
  ...s(
    "a01",
    "seco",
    "7d Qh 4c 3h",
    "Ks Th",
    "B100",
    "Bluff polar",
    "o kx não é ax, bloqueia o valor do vilão e tem overcards; melhor ainda com o naipe do board.",
    "UTG1"
  ),
  ...s(
    "a02",
    "seco",
    "As Kd Qh 4h",
    "Ad 7s",
    "Check",
    "Top pair fora do grupo",
    "os três melhores são aj, at e a9 contra capado; o a7 é ax sem equity e sem blocker.",
    "CO"
  ),
  ...s(
    "a03",
    "seco",
    "5s 4d 5h Js",
    "Jc Td",
    "Check",
    "Top pair fora do grupo",
    "os três melhores top pairs são aj, kj e qj; o jt guarda o showdown para o check-call.",
    "HJ"
  ),
  ...s(
    "a04",
    "seco",
    "Qh 3s 3c 5s",
    "Kh Jc",
    "B100",
    "Bluff polar",
    "overcards com blocker do kq e do qj, e sem ser ax.",
    "UTG1"
  ),
  ...s(
    "a05",
    "dobrado",
    "Js Qh 5c Qc",
    "Ad Jc",
    "B100",
    "Dois pares",
    "o turn dobrou a dama: pote com todos os qx e com os melhores jx.",
    "HJ"
  ),
  ...s(
    "a07",
    "flush",
    "Th 6h 7h Kc",
    "Jc Ts",
    "Check",
    "Segundo par",
    "segundo par fora de posição quase nunca aposta, em especial em board carregado.",
    "UTG1"
  ),
  ...s(
    "a08",
    "flush",
    "Jc 3c Ac Ts",
    "As Th",
    "B40",
    "Dois pares",
    "flush completo: os melhores top pairs ou melhor apostam B40.",
    "CO"
  ),
  ...s(
    "a09",
    "dobrado",
    "Jd Kd 4h Jc",
    "Ad Js",
    "B100",
    "Melhor jx",
    "o turn dobrou o segundo par e o aj é o melhor jx: pote.",
    "CO"
  ),
  ...s(
    "a10",
    "dobrado",
    "2h 8d 4s 4d",
    "Kh Jd",
    "B100",
    "Bluff polar",
    "board baixo e pareado, seco: size alto e o kj não é ax, tem overcards e o naipe do board.",
    "CO"
  ),

  // ----- Aula B (prints) -----
  ...s(
    "b01",
    "seq4",
    "5s 7c 4h 3d",
    "Ad Ah",
    "B40",
    "Overpair",
    "o 6 fecha a sequência: overpair aposta B40 porque o vilão tem poucos 6x.",
    "CO"
  ),
  ...s(
    "b02",
    "equity",
    "Ac 7h 9h Jc",
    "As 6d",
    "Check",
    "Ax fraco",
    "em ax conectado nem todo ax aposta: o a6 fica para check-call.",
    "CO"
  ),
  ...s(
    "b03",
    "flush",
    "Qs 6s Ad 4s",
    "Ah 2h",
    "Check",
    "Ax fraco",
    "ax fraco sem o naipe do board não precisa construir pote.",
    "UTG1"
  ),
  ...s(
    "b05",
    "equity",
    "Qh 7c Ts 8c",
    "As 8s",
    "Check",
    "Segundo par",
    "par de 8 fraco, sem draw: nem aposta nem blefa.",
    "CO"
  ),
  ...s(
    "b06",
    "seco",
    "Kc 3h Ts 9h",
    "Qc Qh",
    "Check",
    "Par médio",
    "dama-dama é segundo par abaixo do k: fica no check.",
    "HJ"
  ),
  ...s(
    "b08",
    "dobrado",
    "6s As 8d Ah",
    "Ks Jc",
    "B100",
    "Bluff com naipe",
    "o turn dobrou o ás: pote; o k♠ bloqueia o flush draw do vilão e dá o naipe do river.",
    "CO"
  ),
  ...s(
    "b09",
    "flush",
    "5d Ac 8d 4d",
    "Qh Th",
    "Check",
    "Sem valor",
    "sem ouro, sem draw e sem valor: check e candidata a blefe de river.",
    "CO"
  ),
  ...s(
    "b10",
    "seco",
    "2d 5c Kh 7c",
    "Kd 7d",
    "B100",
    "Dois pares",
    "board seco, só brocas: B100, e dois pares aposta por valor.",
    "CO"
  ),
  ...s(
    "b11",
    "equity",
    "5h Kh 5s As",
    "Ah Jc",
    "B70",
    "Valor",
    "dois flush draws e brocas dão muita equity: B70 e todos os ax apostam.",
    "UTG1"
  ),
  ...s(
    "b12",
    "equity",
    "9h 7s Th Qh",
    "Ac Tc",
    "Check",
    "Segundo par",
    "muito conectado e com três copas: o segundo par dá check.",
    "CO"
  ),
  ...s(
    "b14",
    "seco",
    "Ts 2c Ah 3s",
    "Ks 9s",
    "B100",
    "Bluff de equity",
    "board a-high baixo, só brocas: B100, e o k♠9♠ tem flush draw direto.",
    "CO"
  ),
  ...s(
    "b18",
    "equity",
    "5c 8c 3d 7s",
    "Kc Qs",
    "Check",
    "Só overcards",
    "muita equity no board, mas o kq só tem overcards: check.",
    "HJ"
  ),
  ...s(
    "b19",
    "seco",
    "Qd 4c Jc Ah",
    "Ac Ks",
    "B100",
    "Valor",
    "poucas duas pontas, só brocas: B100, e o ak é o melhor top pair.",
    "HJ"
  ),
  ...s(
    "b20",
    "seco",
    "2c 5h Td 6d",
    "Ac Qd",
    "Check",
    "Ax sem par",
    "o aq é o alvo do bluff e não tem par: check e candidata a blefe de river.",
    "HJ"
  ),
  ...s(
    "b21",
    "dobrado",
    "3s 9d 3c 4d",
    "Qd Th",
    "Check",
    "Close",
    "o qt bloqueia os melhores top pairs do vilão: a teoria aposta, mas a aula dá check.",
    "HJ",
    "B100"
  ),

  // ----- Método de decisão (mãos novas) -----
  ...s(
    "n01",
    "seco",
    "Ks 7d 5c 2h",
    "As Kh",
    "B100",
    "Valor",
    "o ak é o melhor top pair.",
    "UTG1"
  ),
  ...s(
    "n02",
    "seco",
    "Ks 7d 5c 2h",
    "Kd Th",
    "Check",
    "Top pair na borda",
    "os três melhores são ak, kq e kj; o kt fica de fora.",
    "HJ"
  ),
  ...s(
    "n03",
    "seco",
    "Ks 7d 5c 2h",
    "Qd Jd",
    "B100",
    "Bluff polar",
    "não é ax, bloqueia o kq e tem duas overcards.",
    "CO"
  ),
  ...s(
    "n05",
    "equity",
    "As 9d 8c 2h",
    "Ah Qs",
    "B70",
    "Valor",
    "board com muita equity: os top pairs bons apostam B70.",
    "HJ"
  ),
  ...s(
    "n06",
    "equity",
    "As 9d 8c 2h",
    "Ad 6c",
    "Check",
    "Ax fraco",
    "em a-high conectado o ax fraco fica para check-call.",
    "CO"
  ),
  ...s(
    "n07",
    "equity",
    "As 9d 8c 2h",
    "Tc 7c",
    "B70",
    "Bluff de equity",
    "duas pontas direta (6 e j), sem showdown.",
    "CO"
  ),
  ...s(
    "n09",
    "seq4",
    "7h 6d 5c 4s",
    "9c 8c",
    "B40",
    "Sequência",
    "sequência feita aposta o B40.",
    "CO"
  ),
  ...s(
    "n10",
    "dobrado",
    "Qs Jd 5c Jc",
    "Ah Jh",
    "B100",
    "Melhor jx",
    "o turn dobrou o segundo par e o aj é o melhor jx: pote.",
    "HJ"
  ),
  ...s(
    "n11",
    "dobrado",
    "Qs Jd 5c Jc",
    "Jh 6h",
    "Check",
    "Jx na borda",
    "é da metade pior dos jx e fica no check.",
    "CO"
  ),

  // ----- Boards secos: três melhores top pairs e bluffs polares -----
  ...s(
    "sq01",
    "seco",
    "Qs 7d 4c 3h",
    "Ah Qd",
    "B100",
    "Valor",
    "o aq é um dos três melhores top pairs.",
    "HJ"
  ),
  ...s(
    "sq02",
    "seco",
    "Qs 7d 4c 3h",
    "Kc Qd",
    "B100",
    "Valor",
    "o kq é um dos três melhores top pairs.",
    "HJ"
  ),
  ...s(
    "sq03",
    "seco",
    "Qs 7d 4c 3h",
    "Qh Jh",
    "B100",
    "Valor",
    "o qj é um dos três melhores top pairs.",
    "UTG1"
  ),
  ...s(
    "sq04",
    "seco",
    "Qs 7d 4c 3h",
    "Qh Qc",
    "Check",
    "Top set",
    "com o size alto ela bloqueia o que paga: check e cobra no river.",
    "UTG1"
  ),
  ...s(
    "sq05",
    "seco",
    "Qs 7d 4c 3h",
    "Ks Js",
    "B100",
    "Bluff polar",
    "o kx não é ax, bloqueia o valor do vilão e tem o naipe do board.",
    "CO"
  ),
  ...s(
    "sq06",
    "seco",
    "Qs 7d 4c 3h",
    "Kh 9h",
    "B100",
    "Bluff polar",
    "o k9 é kx com blocker e overcards, e não é ax.",
    "CO"
  ),
  ...s(
    "sq07",
    "seco",
    "Qs 7d 4c 3h",
    "Ad 5d",
    "Check",
    "Ax sem draw",
    "o ax é o auto-fold do vilão, sem blocker e sem equity: guarda o blefe para o river.",
    "CO"
  ),
  ...s(
    "sq08",
    "seco",
    "Qs 7d 4c 3h",
    "Qd 9d",
    "Check",
    "Qx fraco",
    "top pair fraco fica fora do grupo do size alto.",
    "CO"
  ),
  ...s(
    "sa01",
    "seco",
    "As 7d 2c 3h",
    "Ah Kd",
    "B100",
    "Valor",
    "o ak está entre os melhores ax.",
    "HJ"
  ),
  ...s(
    "sa02",
    "seco",
    "As 7d 2c 3h",
    "Ad Qc",
    "B100",
    "Valor",
    "o aq está entre os melhores ax.",
    "UTG1"
  ),
  ...s(
    "sa03",
    "seco",
    "As 7d 2c 3h",
    "Ad 9d",
    "Check",
    "Ax fraco",
    "ax fraco fica fora do grupo de valor do B100.",
    "CO"
  ),
  ...s(
    "sk01",
    "seco",
    "Ks 7d 2c 3h",
    "Kh Qd",
    "B100",
    "Valor",
    "o kq está entre os três melhores top pairs.",
    "HJ"
  ),
  ...s(
    "sk02",
    "seco",
    "Ks 7d 2c 3h",
    "Qd Jd",
    "B100",
    "Bluff polar",
    "o qj bloqueia o kq e tem duas overcards, e não é ax.",
    "CO"
  ),
  ...s(
    "sk03",
    "seco",
    "Ks 7d 2c 3h",
    "Qc Tc",
    "B100",
    "Bluff polar",
    "o qt bloqueia o kq e tem duas overcards, e não é ax.",
    "CO"
  ),
  ...s(
    "sk04",
    "seco",
    "Ks 7d 2c 3h",
    "Kd 5d",
    "Check",
    "Kx fraco",
    "top pair com kicker fraco dá check.",
    "CO"
  ),
  ...s(
    "sk05",
    "seco",
    "Ks 7d 2c 3h",
    "5h 5c",
    "Check",
    "Par baixo",
    "par baixo dá check.",
    "CO"
  ),
  ...s(
    "sb01",
    "seco",
    "Qs 4d 8c 3h",
    "Ah Qd",
    "B100",
    "Valor",
    "o aq está entre os melhores qx.",
    "HJ"
  ),
  ...s(
    "sb02",
    "seco",
    "Qs 4d 8c 3h",
    "Qd 9d",
    "Check",
    "Qx fraco",
    "qx fraco fica no check.",
    "CO"
  ),
  ...s(
    "akq01",
    "seco",
    "As Kd Qc 4h",
    "Ad Jd",
    "B100",
    "Valor",
    "o aj aposta por valor.",
    "HJ"
  ),
  ...s(
    "akq02",
    "seco",
    "As Kd Qc 4h",
    "Ah Th",
    "B100",
    "Valor",
    "o at aposta por valor.",
    "HJ"
  ),
  ...s(
    "akq03",
    "seco",
    "As Kd Qc 4h",
    "Ah 5s",
    "Check",
    "Ax baixo sem draw",
    "sem blocker e sem equity: check e candidata a blefe de river.",
    "CO"
  ),

  // ----- Muita equity (B70) -----
  ...s(
    "eq01",
    "equity",
    "Qs 9d 2c 8s",
    "Ks Js",
    "B70",
    "Bluff de equity",
    "flush draw, gutshot e overcards.",
    "CO"
  ),
  ...s(
    "eq02",
    "equity",
    "Qs 9d 2c 8s",
    "As 5s",
    "B70",
    "Bluff de equity",
    "flush draw com o ás e equity direta.",
    "CO"
  ),
  ...s(
    "eq03",
    "equity",
    "Qs 9d 2c 8s",
    "Ah Qh",
    "B70",
    "Valor",
    "todos os top pairs apostam o B70.",
    "HJ"
  ),
  ...s(
    "eq04",
    "equity",
    "Qs 9d 2c 8s",
    "Kc Qd",
    "B70",
    "Valor",
    "todos os top pairs apostam o B70.",
    "HJ"
  ),
  ...s(
    "eq05",
    "equity",
    "Qs 9d 2c 8s",
    "Ah 9h",
    "Check",
    "Second pair",
    "segundo par fora de posição quase nunca aposta em board carregado.",
    "CO"
  ),
  ...s(
    "eq06",
    "equity",
    "Qs 9d 2c 8s",
    "Ah 4h",
    "Check",
    "Ax baixo sem draw",
    "o ax baixo sem draw não blefa o turn.",
    "CO"
  ),

  // ----- Flush completo (B40) -----
  ...s(
    "fl01",
    "flush",
    "Ks 8s 3d 2s",
    "Kh Qd",
    "B40",
    "Valor",
    "melhor top pair: o size baixo aposta mais mãos.",
    "HJ"
  ),
  ...s(
    "fl02",
    "flush",
    "Ks 8s 3d 2s",
    "Ah Kd",
    "B40",
    "Valor",
    "melhor top pair: o size baixo aposta mais mãos.",
    "UTG1"
  ),
  ...s(
    "fl03",
    "flush",
    "Ks 8s 3d 2s",
    "Th 9h",
    "Check",
    "Sem valor",
    "não tem valor nem equity para apostar.",
    "CO"
  ),

  // ----- Sequência de quatro (B40) -----
  ...s(
    "sq4a",
    "seq4",
    "7h 6d 5c 4s",
    "As 7s",
    "B40",
    "Valor",
    "o vilão tem poucos dois pares, então o 7x já aposta.",
    "CO"
  ),
  ...s(
    "sq4b",
    "seq4",
    "7h 6d 5c 4s",
    "Js 8s",
    "B40",
    "Sequência",
    "sequência feita aposta o B40.",
    "CO"
  ),

  // ----- Dobra a dama -----
  ...s(
    "dq01",
    "dobrado",
    "Qs Jd 5c Qd",
    "Qh 9h",
    "B100",
    "Valor",
    "o turn dobrou a dama e todos os qx apostam o pote.",
    "CO"
  ),
  ...s(
    "dq02",
    "dobrado",
    "Qs Jd 5c Qd",
    "Ah Qc",
    "B100",
    "Valor",
    "o turn dobrou a dama e todos os qx apostam o pote.",
    "HJ"
  ),
  ...s(
    "dq03",
    "dobrado",
    "Qs Jd 5c Qd",
    "Kc Qh",
    "B100",
    "Valor",
    "o turn dobrou a dama e todos os qx apostam o pote.",
    "HJ"
  ),
]
