import { useEffect, useState } from "react";

export default function App() {
  const [backendStatus, setBackendStatus] = useState("Checking backend...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => {
        setBackendStatus(data.message || "Backend connected");
      })
      .catch(() => {
        setBackendStatus("Backend not connected");
      });
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌿 VitalFlow</h1>
        <p style={styles.subtitle}>
          Personalized wellness app for fitness, nutrition, and mental health.
        </p>

        <div style={styles.section}>
          <h2>Dashboard Preview</h2>
          <ul style={styles.list}>
            <li>🏋 Workout Tracking</li>
            <li>🥗 Nutrition Logging</li>
            <li>🧠 Mood Monitoring</li>
            <li>📈 Progress Insights</li>
          </ul>
        </div>

        <div style={styles.statusBox}>
          <strong>Backend status:</strong> {backendStatus}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    margin: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #111827, #1e293b)",
    color: "white",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "700px",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "32px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },
  title: {
    fontSize: "42px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#d1d5db",
    marginBottom: "24px",
  },
  section: {
    marginBottom: "24px",
  },
  list: {
    lineHeight: "2",
    paddingLeft: "20px",
  },
  statusBox: {
    marginTop: "20px",
    padding: "14px 18px",
    borderRadius: "12px",
    background: "#1f2937",
    border: "1px solid #374151",
  },
};