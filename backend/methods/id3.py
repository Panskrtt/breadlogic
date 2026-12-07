"""Iterative Dichotomiser 3 (pohon keputusan berbasis information gain)."""
from collections import Counter
from math import log2


def entropy(rows):
    total = len(rows)
    return -sum((c / total) * log2(c / total) for c in Counter(r[-1] for r in rows).values())


def gain(rows, i):
    g = entropy(rows)
    for v in {r[i] for r in rows}:
        sub = [r for r in rows if r[i] == v]
        g -= len(sub) / len(rows) * entropy(sub)
    return g


def _mayoritas(rows):
    return Counter(r[-1] for r in rows).most_common(1)[0][0]


def _bangun(rows, atribut, idx, log, depth):
    kelas = {r[-1] for r in rows}
    if len(kelas) == 1 or not idx:
        return {"leaf": _mayoritas(rows), "n": len(rows)}
    gains = {i: gain(rows, i) for i in idx}
    best = max(gains, key=gains.get)
    log.append({"level": depth, "entropy": entropy(rows), "n": len(rows),
                "gains": {atribut[i]: g for i, g in gains.items()}, "pilih": atribut[best]})
    kids = {}
    for v in sorted({r[best] for r in rows}):
        sub = [r for r in rows if r[best] == v]
        kids[v] = _bangun(sub, atribut, [i for i in idx if i != best], log, depth + 1)
    return {"attr": atribut[best], "idx": best, "kids": kids}


def prediksi(tree, kasus):
    node = tree
    while "leaf" not in node:
        node = node["kids"].get(kasus[node["idx"]])
        if node is None:
            return None
    return node["leaf"]


def hitung(header, rows, kasus=None):
    if len(header) < 2 or len(rows) < 2:
        raise ValueError("Dataset minimal 2 kolom dan 2 baris.")
    if any(len(r) != len(header) for r in rows):
        raise ValueError("Jumlah kolom tiap baris harus sama dengan header.")
    atribut, log = header[:-1], []
    tree = _bangun(rows, atribut, list(range(len(atribut))), log, 0)
    out = {"tree": tree, "log": log, "entropy_awal": entropy(rows)}
    if kasus and len(kasus) == len(atribut):
        out["prediksi"] = prediksi(tree, kasus)
    return out
