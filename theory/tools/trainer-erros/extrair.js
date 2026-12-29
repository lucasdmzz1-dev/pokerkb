// Extrai os blunders da sessão aberta em "Estudar" no 4BET Trainer.
// Pré-requisito: Estatísticas (janela) -> clicar em "Blunder" (a lista fica só com blunders) -> fechar a janela.
// Rodar com a ferramenta de JavaScript do Chrome (Claude in Chrome), na página /play/<id>?review=1.
// Sai uma linha por blunder em window.__x (campos separados por ¦). Ler em fatias de ~8 linhas:
//   window.__x.slice(0,8).join('\n')   (a ferramenta corta respostas longas, ~1.500 caracteres)
// Salvar as linhas num raw.txt e rodar: python ingerir.py raw.txt SESSAO TREINO DATA
// RP = true no treino late (lê o Risk Premium; vira 2 campos a mais por linha).
const RP = false;
const S = {'rgb(82, 82, 82)':'s','rgb(128, 16, 0)':'h','rgb(0, 89, 179)':'d','rgb(1, 128, 1)':'c'}; // naipes: espadas, copas, ouros, paus
const PR = /^(UTG1|UTG|MP|LJ|HJ|CO|BTN|SB|BB)$/;
const order = ['UTG','UTG1','MP','LJ','HJ','CO','BTN','SB','BB'];
// Blunder = ícone ⚠ vermelho escuro rgb(220,38,38). (✘ vermelho claro é Erro; ⚠ amarelo é Impreciso.)
const ic = [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /^[✘✓⚠]+$/.test(e.textContent.trim())
  && e.getBoundingClientRect().top > 20 && getComputedStyle(e).color === 'rgb(220, 38, 38)');
const res = [];
for (const e of ic) {
  const row = e.parentElement;
  const leaves = [...row.querySelectorAll('*')].filter(x => x.children.length === 0);
  const si = leaves.findIndex(x => x.textContent.trim() === '★');   // cartas vêm depois da estrela (antes pode haver 🎲 + número)
  const cards = leaves.slice(si + 1).filter(x => /^[AKQJT2-9]$/.test(x.textContent.trim())).slice(0, 2).map(x => {
    let p = x; for (let k = 0; k < 3; k++) { const b = getComputedStyle(p).backgroundColor; if (S[b]) return x.textContent.trim() + S[b]; p = p.parentElement; }
    return x.textContent.trim() + '?'; }).join('');
  row.click(); await new Promise(r => setTimeout(r, 350));
  const t = document.querySelector('main').innerText.replace(/\t/g, '').replace(/\n+/g, ' | ');
  const g = (re, i = 1) => { const m = t.match(re); return m ? m[i] : ''; };
  const act = row.innerText.replace(/\s+/g, ' ').replace(/^.*★ /, '').replace(/ ACAO CORRETA.*/, '');
  // Na lista, a ordem das posições é "hero vilão" (nos casos com 'vs'); sem 'vs' só vem o hero.
  let ps = act.split(' ').filter(x => PR.test(x)); ps = act.includes(' vs ') ? ps.slice(-2) : ps.slice(-1);
  const seats = Object.fromEntries([...t.matchAll(/(?:^| )(UTG1|UTG|MP|LJ|HJ|CO|BTN|SB|BB) \| \(\$([\d.,]+)\)/g)].map(m => [m[1], m[2]]));  // bounty por assento
  const tk = t.slice(t.indexOf('| RP |') + 6).split(' | ').map(x => x.trim()).filter(x => x !== '');
  let i = 0; const hdr = []; const stk = {};   // stack em bb por posição (cabeçalho da matriz de RP)
  while (PR.test(tk[i]) && /^[\d.]+$/.test(tk[i + 1]) && !hdr.includes(tk[i])) { hdr.push(tk[i]); stk[tk[i]] = tk[i + 1]; i += 2; }
  const mat = {};
  while (i < tk.length && PR.test(tk[i]) && Object.keys(mat).length < hdr.length) {
    const p = tk[i]; i += 2; const v = [];
    while (i < tk.length && /%$/.test(tk[i])) { v.push(tk[i].replace('%', '')); i++; }
    mat[p] = v; }
  const rp = (a, b) => { if (!mat[a]) return ''; const k = hdr.filter(x => x !== a).indexOf(b); return k >= 0 ? mat[a][k] : ''; };
  const h = ps[0], v = ps.length > 1 ? ps[1] : '';
  let rpv = '', rpr = '';
  if (RP) { if (v) { rpv = rp(h, v); rpr = rp(v, h); } else { rpv = hdr.filter(x => order.indexOf(x) > order.indexOf(h)).map(b => b + ':' + rp(h, b)).join(' '); } }
  const vi = t.indexOf('VIEW SOLVER SOLUTION');   // frequência do solver para a MÃO (o número depois do rótulo, não o antes)
  const mix = [...t.slice(vi, vi + 300).matchAll(/(?:([\d.]+)% \| )?(ALL IN|RAISE [\d.]+|CALL|FOLD) \| ([\d.]+)% \| ([+-][\d.]+)%/g)]
    .filter(m => +m[3] > 0).map(m => m[2] + ' ' + m[3]).join(' / ');
  const ev = (t.match(/BLUNDER \| (.*?) \| \$EV \| ([-\d.]+) \| ACAO CORRETA \| (.*?) \| \$EV \| ([-\d.]+)/) || []);
  const fields = [res.length, cards, act.replace(/^\S+ \S+ /, '').replace(/ BB( |$)/g, '$1'), h, v, stk[h] || '', seats[h] || '', stk[v] || '', seats[v] || '',
    g(/Pot: ([\d.]+) BB/), mix, ev[2], ev[4], g(/% LEFT \| ([\d.]+)%/), g(/LEFT \| ([\d,]+) \//) || g(/SEMI FT · (\d+) LEFT/), g(/PLACES PAID \| ([\d,]+)/),
    g(/MÉDIA \| ([\d.]+)/), g(/\| ID \| (\d+)/), g(/4BET \| (.*?) \| [AKQJT2-9] \|/).slice(0, 20)];
  if (RP) fields.push(rpv, rpr);
  // Fase da mesa (último campo): FT = "FINAL TABLE", SEMI FT = "SEMI FT · N LEFT"; vazio = demais mãos.
  fields.push(/\| FINAL TABLE \|/.test(t) ? 'FT' : /SEMI FT · \d+ LEFT/.test(t) ? 'SEMI FT' : '');
  res.push(fields.join('¦'));
}
window.__x = res;
res.length + ' blunders'
