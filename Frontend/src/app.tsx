import { useState } from "react";

import Navbar from "./components/navbar";
import SearchBox from "./components/SearchBox";
import LocationSelector from "./components/LocationSelector";
import DemoClient from "./components/demoClient";

import Dashboard from "./Pages/Dashboard";
// import Admin from "./Pages/Admin"; // only if needed

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Main Container */}
      <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>

        {/* Search */}
        <div style={card}>
          <h2 style={title}>Search Villages</h2>
          <SearchBox />
        </div>

        {/* Location Selector */}
        <div style={card}>
          <h2 style={title}>Select Location</h2>
          <LocationSelector />
        </div>

        {/* Demo Client */}
        <div style={card}>
          <h2 style={title}>Demo Form</h2>
          <DemoClient />
        </div>

        {/* Dashboard Toggle (IMPORTANT FIX) */}
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h2 style={title}>Dashboard</h2>

            <button onClick={() => setShowDashboard(!showDashboard)} style={btn}>
              {showDashboard ? "Hide" : "Show"}
            </button>
          </div>

          {/* 👇 THIS FIXES YOUR "chart showing automatically" */}
          {showDashboard && <Dashboard />}
        </div>

      </div>
    </div>
  );
}

export default App;

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
};

const title = {
  marginBottom: "10px",
};

const btn = {
  padding: "6px 12px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};