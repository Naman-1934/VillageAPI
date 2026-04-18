import { useState } from "react";
import api from "../api";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = async () => {
    if (!query) return;

    const res = await api.get(`/search?q=${query}`);
    setResults(res.data.data);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search village..."
          style={input}
        />

        <button onClick={handleSearch} style={btn}>
          Search
        </button>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <ul style={{ marginTop: "10px" }}>
          {results.map((item) => (
            <li key={item.value}>{item.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const input = {
  flex: 1,
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btn = {
  padding: "10px 15px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};