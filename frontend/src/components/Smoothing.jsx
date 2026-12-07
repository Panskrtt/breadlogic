import { useState } from "react";
import { api, parseCsv, fmt } from "../api.js";
import { Panel, DataBox, Error } from "./Panel.jsx";

export default function Smoothing({ initial }) {
  const [text, setText] = useState(initial);
  const [alpha, setAlpha] = useState("0.7");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");

  const run = async () => {
    try {
      const data = parseCsv(text).slice(1).map((r) => r[2]);
      setRes(await api("/smoothing", { data, alpha }));
      setErr("");
    } catch (e) { setErr(e.message); setRes(null); }
  };

  return (
    <Panel id="m2" no="02" title="Exponential Smoothing" desc="Ramalan penjualan periode berikutnya. Data penjualan diambil dari kolom ketiga.">
      <DataBox label="Dataset (CSV)" value={text} onChange={setText} />
      <label>Alpha (0 - 1)</label>
      <input type="number" step="0.1" min="0.1" max="0.9" value={alpha} onChange={(e) => setAlpha(e.target.value)} />
      <button onClick={run}>Hitung</button>
      <Error msg={err} />
      {res && (
        <div className="out">
          <table>
            <thead><tr><th>Periode</th><th>Aktual</th><th>Ramalan</th></tr></thead>
            <tbody>
              {res.baris.map((b) => <tr key={b.t}><td>{b.t}</td><td>{b.aktual}</td><td>{fmt(b.ramalan, 2)}</td></tr>)}
              <tr><td>{res.baris.length + 1}</td><td>-</td><td><b>{fmt(res.ramalan_berikutnya, 2)}</b></td></tr>
            </tbody>
          </table>
          <p>MAPE = <b>{fmt(res.mape, 2)}%</b></p>
        </div>
      )}
    </Panel>
  );
}
