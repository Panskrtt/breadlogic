"""BreadLogic - API Flask untuk SPK Toko Roti UMKM."""
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

from methods import id3, regression, saw, smoothing

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DIST = ROOT / "frontend" / "dist"

app = Flask(__name__, static_folder=None)


def _num(lst):
    return [float(v) for v in lst]


@app.errorhandler(ValueError)
def _bad_request(e):
    return jsonify(error=str(e)), 400


@app.errorhandler(KeyError)
@app.errorhandler(TypeError)
def _bad_payload(e):
    return jsonify(error="Format data tidak valid."), 400


@app.get("/api/datasets")
def datasets():
    baca = lambda nama: (DATA / nama).read_text(encoding="utf-8").strip()
    return jsonify(penjualan=baca("penjualan_promo.csv"),
                   produk=baca("produk_saw.csv"),
                   id3=baca("kondisi_toko_id3.csv"))


@app.post("/api/regresi")
def api_regresi():
    d = request.get_json(force=True)
    p = d.get("prediksi")
    return jsonify(regression.hitung(_num(d["x"]), _num(d["y"]), None if p in (None, "") else float(p)))


@app.post("/api/smoothing")
def api_smoothing():
    d = request.get_json(force=True)
    return jsonify(smoothing.hitung(_num(d["data"]), float(d["alpha"])))


@app.post("/api/saw")
def api_saw():
    d = request.get_json(force=True)
    items = [{"nama": i["nama"], "penjualan": float(i["penjualan"]),
              "margin": float(i["margin"]), "stok": float(i["stok"])} for i in d["items"]]
    if any(i["stok"] <= 0 for i in items):
        raise ValueError("Sisa stok harus lebih dari 0.")
    return jsonify(saw.hitung(items, _num(d["bobot"])))


@app.post("/api/id3")
def api_id3():
    d = request.get_json(force=True)
    return jsonify(id3.hitung(d["header"], d["rows"], d.get("kasus")))


@app.get("/", defaults={"path": ""})
@app.get("/<path:path>")
def frontend(path):
    """Sajikan hasil build React bila tersedia (mode produksi)."""
    if not DIST.exists():
        return jsonify(pesan="Jalankan frontend dengan 'npm run dev' atau 'npm run build'."), 404
    target = DIST / path
    return send_from_directory(DIST, path if path and target.is_file() else "index.html")


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)
