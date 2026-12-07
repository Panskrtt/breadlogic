"""Single Exponential Smoothing: F(t+1) = alpha*Y(t) + (1-alpha)*F(t)."""


def hitung(data, alpha):
    n = len(data)
    if n < 3:
        raise ValueError("Data minimal 3 periode.")
    if not 0 < alpha < 1:
        raise ValueError("Alpha harus di antara 0 dan 1.")
    f = [data[0]]
    for t in range(1, n):
        f.append(alpha * data[t - 1] + (1 - alpha) * f[t - 1])
    nxt = alpha * data[-1] + (1 - alpha) * f[-1]
    mape = sum(abs(data[t] - f[t]) / data[t] for t in range(1, n)) / (n - 1) * 100
    return {
        "baris": [{"t": t + 1, "aktual": data[t], "ramalan": f[t]} for t in range(n)],
        "ramalan_berikutnya": nxt, "mape": mape, "alpha": alpha,
    }
