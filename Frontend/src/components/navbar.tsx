export default function Navbar() {
  return (
    <div
      style={{
        background: "#1976d2",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1 style={{ margin: 0 }}>Village API</h1>

      <div>
        <button style={btn}>Register</button>
        <button style={{ ...btn, background: "#ffd54f", color: "black" }}>
          Login
        </button>
      </div>
    </div>
  );
}

const btn = {
  marginLeft: "10px",
  padding: "6px 12px",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};