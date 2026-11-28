"""Marca cada blunder de erros.csv com tags específicas e imprime o ranking de spots.
Uso: python analisar.py            (atualiza as colunas de tag e mostra o relatório)
     python analisar.py late       (relatório só do treino late)
Nunca mistura early_mid e late. Só olhar padrões com n >= 5."""
import csv, sys, collections

R = "23456789TJQKA"
def acao(txt, cen):
    t = (txt or "").upper()
    if t.startswith("FOLD"): return "FOLD"
    if t.startswith("CALL"): return "LIMP" if cen == "RFI" else "CALL"
    if t.startswith("ALL IN") or "4BET SHOVE" in t: return "SHOVE"
    if t.startswith("RAISE"):
        return {"RFI": "OPEN", "Facing RFI": "3BET", "Facing 3bet": "4BET"}.get(cen, "RAISE")
    return "?"

def faixa(b):
    for lim, nome in ((10, "<=10bb"), (15, "10-15bb"), (20, "15-20bb"), (30, "20-30bb"), (50, "30-50bb")):
        if b <= lim: return nome
    return "50bb+"

def familia(m):
    a, b = m[0], m[1]
    if a == b:
        i = R.index(a)
        return "par_alto(TT+)" if i >= R.index("T") else "par_medio(77-99)" if i >= R.index("7") else "par_baixo(22-66)"
    s = m.endswith("s")
    hi, lo = (a, b) if R.index(a) > R.index(b) else (b, a)
    suf = "_suited" if s else "_off"
    if hi == "A": return "Ax" + suf
    if hi == "K": return "Kx" + suf
    if R.index(lo) >= R.index("T"): return "broadway" + suf
    gap = R.index(hi) - R.index(lo)
    if s and gap <= 2: return "conectadas_suited"
    return ("Qx/Jx/Tx" if R.index(hi) >= R.index("T") else "baixas") + suf

rows = list(csv.DictReader(open("erros.csv", encoding="utf-8")))
novas = ["erro_tipo", "faixa_stack", "familia_mao", "spot"]
cols = [c for c in rows[0].keys() if c not in novas]
for r in rows:
    cen = r["cenario"]
    nums = [float(x) for x in (r["hero_bb"], r["vilao_bb"]) if x]
    eff = min(nums) if nums else None
    r["erro_tipo"] = f'{acao(r["minha_acao"], cen)}>{acao(r["acao_certa"], cen)}'
    r["faixa_stack"] = faixa(eff) if eff is not None else "n/d"
    r["familia_mao"] = familia(r["mao"])
    vs = f' vs {r["vilao_pos"]}' if r["vilao_pos"] else ""
    r["spot"] = f'{r["hero_pos"]}{vs} | {cen} | {r["faixa_stack"]}'
csv.DictWriter(open("erros.csv", "w", newline="", encoding="utf-8"), fieldnames=cols + novas, lineterminator="\n").writeheader()
w = csv.DictWriter(open("erros.csv", "a", newline="", encoding="utf-8"), fieldnames=cols + novas, lineterminator="\n")
w.writerows(rows)

alvo = sys.argv[1] if len(sys.argv) > 1 else None
for treino in sorted({r["treino"] for r in rows}):
    if alvo and treino != alvo: continue
    sub = [r for r in rows if r["treino"] == treino]
    ev = sum(float(r["ev_perdido_bb"]) for r in sub)
    print(f"\n===== {treino}: {len(sub)} blunders, EV perdido {ev:.2f}bb =====")
    cortes = {
        "Posição do hero + cenário": lambda r: f'{r["hero_pos"]} | {r["cenario"]}',
        "Spot (hero vs vilão | cenário | stack)": lambda r: r["spot"],
        "Tipo de erro (minha>certa)": lambda r: f'{r["cenario"]} | {r["erro_tipo"]}',
        "Família de mão": lambda r: r["familia_mao"],
        "Faixa de stack": lambda r: r["faixa_stack"],
    }
    for nome, fn in cortes.items():
        c = collections.defaultdict(lambda: [0, 0.0])
        for r in sub:
            k = fn(r); c[k][0] += 1; c[k][1] += float(r["ev_perdido_bb"])
        print(f"\n-- {nome} --")
        for k, (n, e) in sorted(c.items(), key=lambda x: (-x[1][0], -x[1][1]))[:8]:
            print(f"{n:3d}x  {e:5.2f}bb  {k}")
