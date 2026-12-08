// Inteiro uniforme em [0, n), sem viés de módulo (amostragem por rejeição).
export function randomInt(n: number): number {
  const limite = Math.floor(0x100000000 / n) * n
  const a = new Uint32Array(1)
  do {
    window.crypto.getRandomValues(a)
  } while (a[0] >= limite)
  return a[0] % n
}

// O número do RNG que o trainer mostra: de 1 a 100.
export function rng(): number {
  return randomInt(100) + 1
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Sorteia as mãos do treino, sem repetir nenhuma: se `n` for maior que o pool, devolve o pool
// inteiro uma vez. `n` 0 também é o pool inteiro. Com `grupo`, mãos do mesmo grupo (por exemplo,
// o mesmo board) são espalhadas na fila, para não virem em seguida.
export function sortearMaos<T>(
  pool: T[],
  n: number,
  grupo?: (x: T) => string
): T[] {
  let fila = shuffle(pool)
  if (grupo) fila = espalhar(fila, grupo)
  return n && n < fila.length ? fila.slice(0, n) : fila
}

// Mantém a ordem sorteada, mas pula mãos cujo grupo apareceu nas últimas posições.
function espalhar<T>(fila: T[], grupo: (x: T) => string): T[] {
  const janela = Math.min(3, new Set(fila.map(grupo)).size - 1)
  const resto = [...fila]
  const saida: T[] = []
  while (resto.length > 0) {
    const recentes = saida.slice(-janela).map(grupo)
    const k = resto.findIndex((x) => !recentes.includes(grupo(x)))
    saida.push(resto.splice(k < 0 ? 0 : k, 1)[0])
  }
  return saida
}

export interface ItemSessao {
  sid: string
  tipo: string
  bucket: number
  rng: number
  resp: string
  esperado: string
  ok: boolean
  // Detalhes da questão, para a lista "Ver erros" (sessões antigas não têm).
  board?: string[]
  hero?: string[]
  classe?: string
  porque?: string
  nota?: string
}

export interface Sessao {
  id: number
  modulo: string
  total: number
  acertos: number
  itens: ItemSessao[]
  levar: boolean
}

export interface Ultimo {
  to: string
  label: string
  verbo?: string
}
