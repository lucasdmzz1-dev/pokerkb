"""Grava no erros.csv os blunders lidos do Trainer e roda o relatório.

Uso:
  python ingerir.py raw.txt SESSAO TREINO DATA
Exemplos:
  python ingerir.py raw.txt early_mid-07 early_mid 2026-12-01
  python ingerir.py raw.txt late-04 late 2026-12-01          (linhas com RP: 21 campos)
  python ingerir.py raw.txt drill_E2-01 drill_E2 2026-12-01

raw.txt vem de extrair.js: uma linha por blunder, campos separados por "¦":
  idx¦cartas¦acao¦hero¦vilao¦hero_bb¦hero_ko¦vilao_bb¦vilao_ko¦pote¦freq_solver¦ev_minha¦ev_certa¦
  pct_field¦restantes¦pagos¦media¦arvore_id¦torneio[¦rp_hero_vs_vilao¦rp_vilao_vs_hero]¦fase
fase: FT, SEMI FT ou vazio (linhas antigas sem o campo também entram).
Rodar de novo com a mesma SESSAO substitui as linhas dela (não duplica).
"""
import csv, re, sys, subprocess, collections

raw_path, SESSAO, TREINO, DATA = sys.argv[1:5]
O = ['UTG', 'UTG1', 'MP', 'LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB']
R = "23456789TJQKA"


def cls(c):
    a, b = c[0], c[2]
    if a == b:
        return a + b
    s = c[1] == c[3]
    if R.index(a) < R.index(b):
        a, b = b, a
    return a + b + ('s' if s else 'o')


def agr(x):
    return x.startswith(('RAISE', 'ALL IN'))


def causa(r):
    m = r['minha_acao'].split()[0]
    c = r['acao_certa']
    cen = r['cenario']
    if m == 'FOLD':
        return 'fold_demais'
    if m == 'CALL':
        return 'limp_demais' if cen == 'RFI' else ('passivo_demais' if agr(c) else 'call_demais')
    if agr(c):
        return 'agressao_errada'
    if m == 'ALL':
        return 'shove_demais'
    return 'open_demais' if cen == 'RFI' else ('4bet_demais' if cen == 'Facing 3bet' else '3bet_demais')


old = list(csv.DictReader(open('erros.csv', encoding='utf-8')))
fn = list(old[0].keys())
for c in ('erro_tipo', 'faixa_stack', 'familia_mao', 'spot', 'fase'):
    if c not in fn:
        fn.append(c)
old = [r for r in old if r['sessao'] != SESSAO]
new = []
for l in open(raw_path, encoding='utf-8').read().splitlines():
    if not l.strip():
        continue
    f = l.split('¦')
    assert len(f) in (19, 20, 21, 22), (len(f), l)
    fase = f.pop() if len(f) in (20, 22) else ''
    i, c, act, h, v, hs, hk, vs, vk, pot, mix, evm, evr, left, rest, paid, avg, tid, name = f[:19]
    rpv, rpr = (f[19], f[20]) if len(f) == 21 else ('', '')
    mine = re.search(r'(FOLD|CALL|RAISE [\d.]+|ALL IN [\d.]+)', act).group(1)
    cen = 'RFI' if ' vs ' not in act else ('Facing 3bet' if O.index(h) < O.index(v) else 'Facing RFI')
    top = max([x.strip() for x in mix.split(' / ')], key=lambda x: int(float(x.split()[-1])))
    certa = ' '.join(top.split()[:-1])
    row = dict.fromkeys(fn, '')
    row.update({'data': DATA, 'sessao': SESSAO, 'treino': TREINO, 'cenario': cen, 'hero_pos': h, 'vilao_pos': v,
                'mao': cls(c), 'naipes': c, 'hero_bb': hs, 'hero_ko': hk, 'vilao_bb': vs, 'vilao_ko': vk,
                'pote_bb': pot, 'minha_acao': mine, 'acao_certa': certa, 'freq_solver_mao': mix,
                'veredito': 'BLUNDER', 'ev_perdido_bb': f"{float(evr) - float(evm):.2f}", 'categoria': cen,
                'torneio': name.strip(), 'restantes': rest.replace(',', ''), 'pagos': paid.replace(',', ''),
                'pct_field': left, 'media_bb': avg, 'arvore_id': tid, 'rp_hero_vs_vilao': rpv,
                'rp_vilao_vs_hero': rpr, 'fase': fase})
    row['causa'] = causa(row)
    new.append(row)
rows = old + new
for r in rows:
    r['causa'] = causa(r)
with open('erros.csv', 'w', newline='', encoding='utf-8') as fh:   # fechar antes do analisar.py ler o arquivo
    w = csv.DictWriter(fh, fieldnames=fn, lineterminator='\n')
    w.writeheader()
    w.writerows(rows)
print(f"{SESSAO}: {len(new)} blunders, EV perdido {sum(float(r['ev_perdido_bb']) for r in new):.2f}bb")
print(collections.Counter(x['causa'] for x in new))
subprocess.run([sys.executable, 'analisar.py', TREINO])
