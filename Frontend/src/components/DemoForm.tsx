import { useState } from "react";
import api  from "../api";

export default function DemoClient() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState<any>(null);

  const search = async (q: string) => {
    setQuery(q);
    if (q.length < 2) return;

    const res = await api.get(`/autocomplete?q=${q}`);
    setResults(res.data.data);
  };

  return (
    <div className="p-4">
      <h2 className="font-bold">Demo Client</h2>

      <input
        className="border p-2 w-full"
        placeholder="Village"
        value={query}
        onChange={(e) => search(e.target.value)}
      />

      <ul>
        {results.map((r: any) => (
          <li
            key={r.value}
            className="cursor-pointer"
            onClick={() => setSelected(r)}
          >
            {r.label}
          </li>
        ))}
      </ul>

      {selected && (
        <div className="mt-3">
          <p>{selected.hierarchy.village}</p>
          <p>{selected.hierarchy.subDistrict}</p>
          <p>{selected.hierarchy.district}</p>
          <p>{selected.hierarchy.state}</p>
          <p>{selected.hierarchy.country}</p>
        </div>
      )}
    </div>
  );
}