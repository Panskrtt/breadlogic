import { useEffect, useState } from "react";
import { api, parseCsv } from "./api.js";
import Regresi from "./components/Regresi.jsx";
import Smoothing from "./components/Smoothing.jsx";
import Saw from "./components/Saw.jsx";
import Id3 from "./components/Id3.jsx";

export default function App() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [tema, setTema] = useState(() => {
    try { return localStorage.getItem("tema") || "dark"; } catch { return "dark"; }
  });

  useEffect(() => {
    document.documentElement.dataset.t = tema;
    try { localStorage.setItem("tema", tema); } catch { /* abaikan */ }
  }, [tema]);

  useEffect(() => { api("/datasets").then(setData).catch((e) => setErr(e.message)); }, []);

  const datasets = data ? [
    { no: "01", name: "Penjualan & Promo", text: data.penjualan, icon: "↗" },
    { no: "02", name: "Produk SAW", text: data.produk, icon: "◆" },
    { no: "03", name: "Kondisi Toko", text: data.id3, icon: "◈" },
  ] : [];

  return (
    <div className="wrap">
      <header>
        <div className="logo"><i />BreadLogic</div>
        <button id="tg" onClick={() => setTema(tema === "dark" ? "light" : "dark")}>
          {tema === "dark" ? "☀ Mode Terang" : "☾ Mode Gelap"}
        </button>
      </header>
      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> BreadLogic Analytics</span>
          <h1>Keputusan Cerdas<br /><span>untuk Toko Roti UMKM</span></h1>
          <p>Korelasi &amp; regresi, exponential smoothing, SAW, dan pohon keputusan ID3 dalam satu workspace analitik yang cepat dan intuitif.</p>
          <nav><a href="#datasets">Dataset</a><a href="#m1">01 Regresi</a><a href="#m2">02 Smoothing</a><a href="#m3">03 SAW</a><a href="#m4">04 ID3</a></nav>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="bread-core"><span>BL</span></div>
        </div>
      </div>
      {err && <p className="err">Tidak dapat terhubung ke backend: {err}. Pastikan Flask berjalan di port 5001.</p>}
      {data && (
        <section id="datasets" className="dataset-overview">
          <div className="section-heading">
            <div>
              <span className="badge">SUMBER DATA</span>
              <h2>Dataset yang tersedia</h2>
            </div>
            <span className="live-status"><i /> Data ilustrasi aktif</span>
          </div>
          <div className="dataset-grid">
            {datasets.map((item) => {
              const rows = parseCsv(item.text);
              return (
                <article className="dataset-card" key={item.no}>
                  <div className="dataset-icon">{item.icon}</div>
                  <div>
                    <span>DATASET {item.no}</span>
                    <h3>{item.name}</h3>
                    <p>{Math.max(rows.length - 1, 0)} baris · {Math.max(rows[0]?.length || 0, 0)} kolom</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      {data && (
        <>
          <Regresi initial={data.penjualan} />
          <Smoothing initial={data.penjualan} />
          <Saw initial={data.produk} />
          <Id3 initial={data.id3} />
        </>
      )}
      <footer>BreadLogic · Tugas Soal 1 · data ilustrasi</footer>
    </div>
  );
}
