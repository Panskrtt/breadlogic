"""Simple Additive Weighting. Kriteria: penjualan (benefit), margin (benefit), stok (cost)."""


def hitung(items, bobot):
    if len(items) < 2 or len(bobot) != 3:
        raise ValueError("Minimal 2 produk dan 3 bobot.")
    if abs(sum(bobot) - 1) > 1e-6:
        raise ValueError("Total bobot harus sama dengan 1.")
    kolom = [[it[k] for it in items] for k in ("penjualan", "margin", "stok")]
    mx0, mx1, mn2 = max(kolom[0]), max(kolom[1]), min(kolom[2])
    hasil = []
    for it in items:
        r = [it["penjualan"] / mx0, it["margin"] / mx1, mn2 / it["stok"]]
        hasil.append({"nama": it["nama"], "r": r, "v": sum(w * v for w, v in zip(bobot, r))})
    hasil.sort(key=lambda h: h["v"], reverse=True)
    for i, h in enumerate(hasil, 1):
        h["peringkat"] = i
    return {"hasil": hasil, "terbaik": hasil[0]["nama"]}
