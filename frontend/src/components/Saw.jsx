import { useState } from "react";
import { api, parseCsv, fmt } from "../api.js";
import { Panel, DataBox, Error } from "./Panel.jsx";

export default function Saw({ initial }) {
  const [text, setText] = useState(initial);
  const [bobot, setBobot] = useState("0.5,0.3,0.2");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");

  const run = async () => {
    try {
      const items = parseCsv(text).slice(1).map((r) => ({ nama: r[0], penjualan: r[1], margin: r[2], stok: r[3] }));
      setRes(await api("/saw", { items, bobot: bobot.split(",").map((v) => v.trim()) }));
      setErr("");
    } catch (e) { setErr(e.message); setRes(null); }
  };

  return (
    <Panel id="m3" no="03" title="Simple Additive Weighting" desc="Peringkat prioritas restock. C1 penjualan (benefit), C2 margin (benefit), C3 sisa stok (cost).">
      <DataBox label="Dataset (CSV)" value={text} onChange={setText} />
      <label>Bobot C1, C2, C3 (total = 1)</label>
      <input value={bobot} onChange={(e) => setBobot(e.target.value)} />
      <button onClick={run}>Hitung</button>
      <Error msg={err} />
      {res && (
        <div className="out">
          <table>
            <thead><tr><th>Peringkat</th><th className="l">Produk</th><th>R1</th><th>R2</th><th>R3</th><th>Nilai V</th></tr></thead>
            <tbody>
              {res.hasil.map((h) => (
                <tr key={h.nama}><td>{h.peringkat}</td><td className="l">{h.nama}</td>
                  <td>{fmt(h.r[0])}</td><td>{fmt(h.r[1])}</td><td>{fmt(h.r[2])}</td><td><b>{fmt(h.v)}</b></td></tr>
              ))}
            </tbody>
          </table>
          <p>Prioritas restock: <b>{res.terbaik}</b></p>
        </div>
      )}
    </Panel>
  );
}
