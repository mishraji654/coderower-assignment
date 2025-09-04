export default function Home() {
  return (
    <div>
      <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Welcome 👋</h2>
      <p style={{ marginBottom: "24px", color: "#94a3b8" }}>
        This app lets you fetch matrix data and update remarks for configurations.
      </p>

      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "1fr 1fr" }}>
        <div className="card">
          <h3>📑 Fetch Matrix</h3>
          <p>Enter a configId and see the stored matrix.</p>
        </div>
        <div className="card">
          <h3>✏️ Update Remark</h3>
          <p>Update remark text for a configuration.</p>
        </div>
      </div>
    </div>
  );
}
