"""Korelasi Pearson dan Regresi Linear Sederhana."""
from math import sqrt


def hitung(x, y, prediksi=None):
    n = len(x)
    if n < 3 or n != len(y):
        raise ValueError("Data X dan Y harus sama panjang (minimal 3).")
    mx, my = sum(x) / n, sum(y) / n
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sxx = sum((a - mx) ** 2 for a in x)
    syy = sum((b - my) ** 2 for b in y)
    if sxx == 0 or syy == 0:
        raise ValueError("Data tidak boleh bernilai konstan.")
    r = sxy / sqrt(sxx * syy)
    b = sxy / sxx
    a = my - b * mx
    kuat = abs(r)
    kategori = ("sangat kuat" if kuat >= .8 else "kuat" if kuat >= .6
                else "sedang" if kuat >= .4 else "lemah")
    return {
        "n": n, "mean_x": mx, "mean_y": my, "sxy": sxy, "sxx": sxx, "syy": syy,
        "r": r, "r2": r * r, "a": a, "b": b, "kategori": kategori,
        "prediksi": None if prediksi is None else a + b * prediksi,
    }
