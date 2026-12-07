export type AcaoDelayed = "Check" | "B40" | "B70" | "B100"
export type PosDelayed = "UTG1" | "HJ" | "CO"
export type TipoDelayed =
  | "seco-q"
  | "seco-a"
  | "seco-k"
  | "seco-q8"
  | "a-k-q"
  | "equity"
  | "flush"
  | "seq4"
  | "dobra-q"

// Módulo 19 (Delayed C-Bet Turn OOP): o herói abre de posição inicial com 40bb, o BTN
// paga, o flop termina em check-check e o herói age primeiro no turn. Pote de 6,5 bb
// (open de 2,5 bb) e stack de 37,5 bb atrás.
export const ABERTURA = 2.5
export const POTE_TURN = 6.5
export const STACK_TURN = 37.5

export interface TurnDelayed {
  nome: string
  board: string[]
  estrategia: string
}

export const BOARDS_DELAYED: Record<TipoDelayed, TurnDelayed> = {
  "seco-q": {
    nome: "Q-high seco",
    board: ["Qs", "7d", "4c", "3h"],
    estrategia:
      "Board seco: o bluff tem pouca equity, então o size é B100 e só os três melhores top pairs (AQ, KQ, QJ) apostam por valor.",
  },
  "seco-a": {
    nome: "A-high seco",
    board: ["As", "7d", "2c", "3h"],
    estrategia:
      "Board seco: o size é B100 e só os melhores Ax apostam por valor. O Ax fraco dá check.",
  },
  "seco-k": {
    nome: "K-high seco",
    board: ["Ks", "7d", "2c", "3h"],
    estrategia:
      "Board seco: o size é B100. Os melhores Kx apostam por valor e QJ e QT blefam, com blocker e overcards.",
  },
  "seco-q8": {
    nome: "Q-high baixo",
    board: ["Qs", "4d", "8c", "3h"],
    estrategia:
      "Board seco com dama: o size é B100 e só os melhores Qx apostam por valor. O Qx fraco dá check.",
  },
  "a-k-q": {
    nome: "Broadway A-K-Q",
    board: ["As", "Kd", "Qc", "4h"],
    estrategia:
      "Board de Broadway: o size é B100 e AJ e AT apostam por valor. O Ax baixo sem draw dá check.",
  },
  equity: {
    nome: "Muita equity",
    board: ["Qs", "9d", "2c", "8s"],
    estrategia:
      "Board com flush draw e duas pontas: muita equity direta no range de bluff, então o size é B70. Todos os top pairs apostam e o bluff é só de equity.",
  },
  flush: {
    nome: "Flush completo",
    board: ["Ks", "8s", "3d", "2s"],
    estrategia:
      "Flush completo: o size é B40, para apostar mais mãos. Os melhores top pairs apostam por valor e as mãos sem valor dão check.",
  },
  seq4: {
    nome: "Sequência de quatro",
    board: ["7h", "6d", "5c", "4s"],
    estrategia:
      "Sequência de quatro cartas: o size é B40. Dois pares ou melhor apostam, e o 7x já aposta porque o vilão tem poucos dois pares.",
  },
  "dobra-q": {
    nome: "Dobra a dama",
    board: ["Qs", "Jd", "5c", "Qd"],
    estrategia:
      "O turn dobrou a dama: o size é o pote e todos os Qx apostam por valor.",
  },
}

export interface SituacaoDelayed {
  id: string
  tipo: TipoDelayed
  pos: PosDelayed
  hero: [string, string]
  certa: AcaoDelayed
  classe: string
  porque: string
}

// Cada mão vem de uma classe que a aula cita (ver theory/19-Delayed-CBet-Turn/10-Exemplos-Pratica.md).
// Os naipes dos boards não foram ditos na aula: foram escolhidos para combinar com o tipo.
export const situacoesDelayed: SituacaoDelayed[] = [
  // Q-high seco (Qs 7d 4c 3h)
  {
    id: "sq-kjs",
    tipo: "seco-q",
    pos: "CO",
    hero: ["Ks", "Js"],
    certa: "B100",
    classe: "Bluff polar",
    porque:
      "o kx bloqueia o valor do vilão e desbloqueia o kx que ele dá check atrás, e o k♠ é do naipe do board.",
  },
  {
    id: "sq-k9s",
    tipo: "seco-q",
    pos: "CO",
    hero: ["Kh", "9h"],
    certa: "B100",
    classe: "Bluff polar",
    porque: "o k9 é kx com blocker e equity, e não é ax, que é o auto-fold.",
  },
  {
    id: "sq-kto",
    tipo: "seco-q",
    pos: "CO",
    hero: ["Kd", "Tc"],
    certa: "B100",
    classe: "Bluff polar",
    porque: "o kt bloqueia o valor do vilão e aposta o size alto como bluff.",
  },
  {
    id: "sq-qq",
    tipo: "seco-q",
    pos: "UTG1",
    hero: ["Qh", "Qc"],
    certa: "Check",
    classe: "Top set",
    porque:
      "com o size alto ela bloqueia o que paga, então dá check e ganha no river contra o blefe do vilão.",
  },
  {
    id: "sq-aq",
    tipo: "seco-q",
    pos: "HJ",
    hero: ["Ah", "Qd"],
    certa: "B100",
    classe: "Valor",
    porque: "o aq é um dos três melhores top pairs.",
  },
  {
    id: "sq-kq",
    tipo: "seco-q",
    pos: "HJ",
    hero: ["Kc", "Qd"],
    certa: "B100",
    classe: "Valor",
    porque: "o kq é um dos três melhores top pairs.",
  },
  {
    id: "sq-qjs",
    tipo: "seco-q",
    pos: "UTG1",
    hero: ["Qh", "Jh"],
    certa: "B100",
    classe: "Valor",
    porque: "o qj é um dos três melhores top pairs.",
  },
  {
    id: "sq-a5",
    tipo: "seco-q",
    pos: "CO",
    hero: ["Ad", "5d"],
    certa: "Check",
    classe: "Ax sem draw",
    porque:
      "o ax é o auto-fold do vilão, não tem blocker nem equity e guarda o bluff para o river.",
  },
  {
    id: "sq-q9s",
    tipo: "seco-q",
    pos: "CO",
    hero: ["Qd", "9d"],
    certa: "Check",
    classe: "Qx fraco",
    porque: "top pair fraco fica fora do grupo de valor do size alto.",
  },
  // A-high seco (As 7d 2c 3h)
  {
    id: "sa-ak",
    tipo: "seco-a",
    pos: "HJ",
    hero: ["Ah", "Kd"],
    certa: "B100",
    classe: "Valor",
    porque: "o ak está entre os melhores ax.",
  },
  {
    id: "sa-aq",
    tipo: "seco-a",
    pos: "UTG1",
    hero: ["Ad", "Qc"],
    certa: "B100",
    classe: "Valor",
    porque: "o aq está entre os melhores ax.",
  },
  {
    id: "sa-a9s",
    tipo: "seco-a",
    pos: "CO",
    hero: ["Ad", "9d"],
    certa: "Check",
    classe: "Ax fraco",
    porque: "o ax fraco não está entre os melhores ax e dá check.",
  },
  // K-high seco (Ks 7d 2c 3h)
  {
    id: "sk-kq",
    tipo: "seco-k",
    pos: "HJ",
    hero: ["Kh", "Qd"],
    certa: "B100",
    classe: "Valor",
    porque: "o kq está entre os melhores kx.",
  },
  {
    id: "sk-qjs",
    tipo: "seco-k",
    pos: "CO",
    hero: ["Qd", "Jd"],
    certa: "B100",
    classe: "Bluff polar",
    porque: "o qj tem blocker e overcards para blefar o size alto.",
  },
  {
    id: "sk-qts",
    tipo: "seco-k",
    pos: "CO",
    hero: ["Qc", "Tc"],
    certa: "B100",
    classe: "Bluff polar",
    porque: "o qt tem blocker e overcards para blefar o size alto.",
  },
  {
    id: "sk-k5s",
    tipo: "seco-k",
    pos: "CO",
    hero: ["Kd", "5d"],
    certa: "Check",
    classe: "Kx fraco",
    porque: "top pair com kicker fraco dá check.",
  },
  {
    id: "sk-55",
    tipo: "seco-k",
    pos: "CO",
    hero: ["5h", "5c"],
    certa: "Check",
    classe: "Par baixo",
    porque: "par baixo dá check.",
  },
  // Q-high baixo (Qs 4d 8c 3h)
  {
    id: "sb-aq",
    tipo: "seco-q8",
    pos: "HJ",
    hero: ["Ah", "Qd"],
    certa: "B100",
    classe: "Valor",
    porque: "o aq está entre os melhores qx.",
  },
  {
    id: "sb-q9s",
    tipo: "seco-q8",
    pos: "CO",
    hero: ["Qd", "9d"],
    certa: "Check",
    classe: "Qx fraco",
    porque: "o qx fraco dá check.",
  },
  // Broadway A-K-Q (As Kd Qc 4h)
  {
    id: "akq-aj",
    tipo: "a-k-q",
    pos: "HJ",
    hero: ["Ad", "Jd"],
    certa: "B100",
    classe: "Valor",
    porque: "o aj aposta por valor.",
  },
  {
    id: "akq-at",
    tipo: "a-k-q",
    pos: "HJ",
    hero: ["Ah", "Th"],
    certa: "B100",
    classe: "Valor",
    porque: "o at aposta por valor.",
  },
  {
    id: "akq-a5",
    tipo: "a-k-q",
    pos: "CO",
    hero: ["Ah", "5s"],
    certa: "Check",
    classe: "Ax baixo sem draw",
    porque: "o ax baixo sem draw não aposta o turn e vira check-call.",
  },
  // Muita equity (Qs 9d 2c 8s)
  {
    id: "eq-kjs",
    tipo: "equity",
    pos: "CO",
    hero: ["Ks", "Js"],
    certa: "B70",
    classe: "Bluff de equity",
    porque: "flush draw, gutshot e overcards.",
  },
  {
    id: "eq-a5s",
    tipo: "equity",
    pos: "CO",
    hero: ["As", "5s"],
    certa: "B70",
    classe: "Bluff de equity",
    porque: "flush draw com o ás e equity direta.",
  },
  {
    id: "eq-aq",
    tipo: "equity",
    pos: "HJ",
    hero: ["Ah", "Qh"],
    certa: "B70",
    classe: "Valor",
    porque: "todos os top pairs apostam o b70.",
  },
  {
    id: "eq-kq",
    tipo: "equity",
    pos: "HJ",
    hero: ["Kc", "Qd"],
    certa: "B70",
    classe: "Valor",
    porque: "todos os top pairs apostam o b70.",
  },
  {
    id: "eq-a9s",
    tipo: "equity",
    pos: "CO",
    hero: ["Ah", "9h"],
    certa: "Check",
    classe: "Second pair",
    porque:
      "second pair fora de posição quase nunca aposta em board carregado.",
  },
  {
    id: "eq-a4s",
    tipo: "equity",
    pos: "CO",
    hero: ["Ah", "4h"],
    certa: "Check",
    classe: "Ax baixo sem draw",
    porque: "o ax baixo sem draw não blefa o turn.",
  },
  // Flush completo (Ks 8s 3d 2s)
  {
    id: "fl-kq",
    tipo: "flush",
    pos: "HJ",
    hero: ["Kh", "Qd"],
    certa: "B40",
    classe: "Valor",
    porque: "melhor top pair: o size baixo aposta mais mãos.",
  },
  {
    id: "fl-ak",
    tipo: "flush",
    pos: "UTG1",
    hero: ["Ah", "Kd"],
    certa: "B40",
    classe: "Valor",
    porque: "melhor top pair: o size baixo aposta mais mãos.",
  },
  {
    id: "fl-t9s",
    tipo: "flush",
    pos: "CO",
    hero: ["Th", "9h"],
    certa: "Check",
    classe: "Sem valor",
    porque: "não tem valor nem equity para apostar.",
  },
  // Sequência de quatro (7h 6d 5c 4s)
  {
    id: "sq4-a7s",
    tipo: "seq4",
    pos: "CO",
    hero: ["As", "7s"],
    certa: "B40",
    classe: "Valor",
    porque: "o vilão tem poucos dois pares, então o 7x já aposta.",
  },
  {
    id: "sq4-j8s",
    tipo: "seq4",
    pos: "CO",
    hero: ["Js", "8s"],
    certa: "B40",
    classe: "Sequência",
    porque: "sequência feita aposta o size baixo.",
  },
  // Dobra a dama (Qs Jd 5c Qd)
  {
    id: "dq-q9s",
    tipo: "dobra-q",
    pos: "CO",
    hero: ["Qh", "9h"],
    certa: "B100",
    classe: "Valor",
    porque: "o turn dobrou a dama e todos os qx apostam o pote.",
  },
  {
    id: "dq-aq",
    tipo: "dobra-q",
    pos: "HJ",
    hero: ["Ah", "Qc"],
    certa: "B100",
    classe: "Valor",
    porque: "o turn dobrou a dama e todos os qx apostam o pote.",
  },
  {
    id: "dq-kq",
    tipo: "dobra-q",
    pos: "HJ",
    hero: ["Kc", "Qh"],
    certa: "B100",
    classe: "Valor",
    porque: "o turn dobrou a dama e todos os qx apostam o pote.",
  },
]
