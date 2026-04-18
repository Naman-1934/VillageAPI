// Frontend/src/components/LocationSelector.tsx

import { useEffect, useState } from "react";
import api from "../api";

export default function LocationSelector() {
  const [states, setStates] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [subdistricts, setSubdistricts] = useState<string[]>([]);
  const [villages, setVillages] = useState<string[]>([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedSubdistrict, setSelectedSubdistrict] = useState("");

  useEffect(() => {
    api.get("/states").then((res) => {
      setStates(res.data.data);
    });
  }, []);

  useEffect(() => {
  if (!selectedState) return;
  api.get(`/districts/${selectedState}`).then((res) => {
    console.log("DISTRICTS:", res.data);
    setDistricts(res.data.data);
  });
}, [selectedState]);

  useEffect(() => {

  api.get(`/subdistricts/${selectedDistrict}`).then((res) => {
    setSubdistricts(res.data.data);
  });
}, [selectedDistrict]);

  useEffect(() => {
  api.get(`/villages/${selectedSubdistrict}`).then((res) => {
    setVillages(res.data.data);
  });
}, [selectedSubdistrict]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <select onChange={(e) => setSelectedState(e.target.value)}>
        <option>Select State</option>
        {states.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <select onChange={(e) => setSelectedDistrict(e.target.value)}>
        <option>Select District</option>
        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>

      <select onChange={(e) => setSelectedSubdistrict(e.target.value)}>
        <option>Select Subdistrict</option>
        {subdistricts.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <select>
        <option>Select Village</option>
        {villages.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </div>
  );
}