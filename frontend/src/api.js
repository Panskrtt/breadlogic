export async function api(path, body) {
  const opt = body
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    : undefined;
  const res = await fetch("/api" + path, opt);
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Terjadi kesalahan pada server.");
  return json;
}

// Parse teks CSV sederhana menjadi array baris (tanpa baris kosong).
export const parseCsv = (text) =>
  text.split("\n").map((l) => l.split(",").map((c) => c.trim())).filter((r) => r.some(Boolean));

export const fmt = (v, d = 4) => Number(v).toFixed(d);
