import { useRef, useState } from "react";

export function Panel({ id, no, title, desc, children }) {
  return (
    <section id={id}>
      <span className="badge">METODE {no}</span>
      <h2>{title}</h2>
      <p className="sub">{desc}</p>
      {children}
    </section>
  );
}

// Kotak data CSV: bisa diketik atau diunggah dari file .csv
export function DataBox({ label, value, onChange, height }) {
  const ref = useRef(null);
  const [editing, setEditing] = useState(false);
  const rows = value
    .split(/\r?\n/)
    .map((line) => line.split(",").map((cell) => cell.trim()))
    .filter((row) => row.some(Boolean));
  const [header = [], ...body] = rows;

  const upload = async (e) => {
    const f = e.target.files[0];
    if (f) onChange((await f.text()).trim());
    e.target.value = "";
  };

  return (
    <div className="csv-box">
      <div className="csv-header">
        <span>{label}</span>
        <div className="csv-actions">
          <button type="button" className="ghost" onClick={() => setEditing(!editing)}>
            {editing ? "Tampilkan Tabel" : "Edit CSV"}
          </button>
        <button type="button" className="ghost" onClick={() => ref.current.click()}>Unggah CSV</button>
        </div>
      </div>
      <input ref={ref} type="file" accept=".csv,text/csv" hidden onChange={upload} />
      {editing ? (
        <textarea
          className="csv-editor"
          style={height ? { height } : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
        />
      ) : (
        <div className="csv-table-wrap">
          {rows.length ? (
            <table className="csv-table">
              <thead>
                <tr>
                  {header.map((cell, index) => (
                    <th className="l" key={`${cell}-${index}`}>{cell || `Kolom ${index + 1}`}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {header.map((_, columnIndex) => (
                      <td className="l" key={columnIndex}>{row[columnIndex] ?? ""}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="sub">Belum ada data CSV.</p>
          )}
        </div>
      )}
    </div>
  );
}

export const Error = ({ msg }) => (msg ? <p className="err">{msg}</p> : null);
