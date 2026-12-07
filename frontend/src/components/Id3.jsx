import { useState } from "react";
import { api, parseCsv, fmt } from "../api.js";
import { Panel, DataBox, Error } from "./Panel.jsx";

function Node({ node, attr, val }) {
  if (node.leaf) return <li><span className="k">{attr} = {val}</span> <span className="leaf">→ {node.leaf} ({node.n})</span></li>;
  return (
    <li>
      {attr && <span className="k">{attr} = {val}</span>}
      <span className="q"> {attr ? "→ " : ""}{node.attr}?</span>
      <ul>{Object.entries(node.kids).map(([v, k]) => <Node key={v} node={k} attr={node.attr} val={v} />)}</ul>
    </li>
  );
}

export default function Id3({ initial }) {
  const [text, setText] = useState(initial);
  const [kasus, setKasus] = useState("Weekend,Hujan,Tidak");
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");

  const run = async () => {
    try {
      const [header, ...rows] = parseCsv(text);
      setRes(await api("/id3", { header, rows, kasus: kasus.split(",").map((s) => s.trim()) }));
      setErr("");
    } catch (e) { setErr(e.message); setRes(null); }
  };

  return (
    <Panel id="m4" no="04" title="Pohon Keputusan ID3" desc="Kapan toko ramai? Baris pertama header, kolom terakhir adalah kelas.">
      <DataBox label="Dataset (CSV)" value={text} onChange={setText} height={180} />
      <label>Kasus baru (nilai atribut berurutan)</label>
      <input value={kasus} onChange={(e) => setKasus(e.target.value)} />
      <button onClick={run}>Bangun Pohon</button>
      <Error msg={err} />
      {res && (
        <div className="out">
          <p>Entropy awal = <b>{fmt(res.entropy_awal)}</b></p>
          <pre>{res.log.map((l) =>
            `${"  ".repeat(l.level)}Entropy=${fmt(l.entropy)} | ${Object.entries(l.gains).map(([a, g]) => `Gain(${a})=${fmt(g)}`).join(", ")} → pilih ${l.pilih}`
          ).join("\n")}</pre>
          <ul className="tree"><Node node={res.tree} /></ul>
          <p>Prediksi kasus baru: <b>{res.prediksi ?? "tidak ditemukan di pohon"}</b></p>
        </div>
      )}
    </Panel>
  );
}
