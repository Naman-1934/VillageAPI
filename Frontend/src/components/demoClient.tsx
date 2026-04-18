import { useState } from "react";
import  api  from "../api";

export default function DemoClient() {
  const [results, setResults] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  const search = async (q: string) => {
    if (q.length < 2) return;

    const res = await api.get(`/autocomplete?q=${q}`);
    setResults(res.data.data);
  };

  return (
    <div>
      <input
        placeholder="Village / Area"
        onChange={(e) => search(e.target.value)}
        style={input}
      />

      {results.length > 0 && (
        <ul style={dropdown}>
          {results.map((r) => (
            <li key={r.value} style={item} onClick={() => setSelected(r)}>
              {r.label}
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div style={infoBox}>
          <p><b>Village:</b> {selected.hierarchy.village}</p>
          <p><b>District:</b> {selected.hierarchy.district}</p>
          <p><b>State:</b> {selected.hierarchy.state}</p>
          <p><b>Country:</b> {selected.hierarchy.country}</p>
        </div>
      )}
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const dropdown = {
  marginTop: "5px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  background: "white",
};

const item = {
  padding: "10px",
  borderBottom: "1px solid #eee",
  cursor: "pointer",
};

const infoBox = {
  marginTop: "10px",
  padding: "10px",
  background: "#f9f9f9",
  borderRadius: "6px",
};