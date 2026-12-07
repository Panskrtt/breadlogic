import { useState } from "react";
import { api, parseCsv, fmt } from "../api.js";
import { Panel, DataBox, Error } from "./Panel.jsx";

export default function Regresi({ initial }) {
  const [text, setText] = useState(initial);
  const [pred, setPred] = useState("4");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");

  const run = async () => {
    try {
      const rows = parseCsv(text).slice(1);
      setRes(await api("/regresi", { x: rows.map((r) => r[1]), y: rows.map((r) => r[2]), prediksi: pred }));
      setErr("");
    } catch (e) { setErr(e.message); setRes(null); }
  };

  return (
    <Panel id="m1" no="01" title="Korelasi & Regresi Linear" desc="Seberapa kuat biaya promo memengaruhi penjualan? Kolom: bulan, biaya promo, penjualan.">
      <DataBox label="Dataset (CSV)" value={text} onChange={setText} />
      <label>Prediksi untuk biaya promo (juta Rp)</label>
      <input type="number" step="0.1" value={pred} onChange={(e) => setPred(e.target.value)} />
      <button onClick={run}>Hitung</button>
      <Error msg={err} />
      {res && (
        <div className="out">
          <table>
            <thead><tr><th>Mean X</th><th>Mean Y</th><th>Sxy</th><th>Sxx</th><th>Syy</th></tr></thead>
            <tbody><tr><td>{fmt(res.mean_x)}</td><td>{fmt(res.mean_y)}</td><td>{fmt(res.sxy)}</td><td>{fmt(res.sxx)}</td><td>{fmt(res.syy)}</td></tr></tbody>
          </table>
          <p>r = <b>{fmt(res.r)}</b> (hubungan {res.kategori}), R² = {fmt(res.r2)}</p>
          <p>Persamaan: Y = {fmt(res.a, 2)} + {fmt(res.b, 2)}X</p>
          {res.prediksi !== null && <p>Prediksi penjualan untuk promo {pred} juta = <b>{fmt(res.prediksi, 1)} unit</b></p>}
        </div>
      )}
    </Panel>
  );
}
