import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

// ── DATA ──────────────────────────────────────────────
const clients = [
  {
    name: "Urban Threads Co.",
    feedback: [
      { type: "Positive", count: 520 },
      { type: "Neutral", count: 180 },
      { type: "Negative", count: 60 },
    ],
  },
  {
    name: "FitZone Gym",
    feedback: [
      { type: "Positive", count: 430 },
      { type: "Neutral", count: 150 },
      { type: "Negative", count: 90 },
    ],
  },
  {
    name: "WanderNest Travels",
    feedback: [
      { type: "Positive", count: 610 },
      { type: "Neutral", count: 210 },
      { type: "Negative", count: 75 },
    ],
  },
];

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

// ── STAT CARD ─────────────────────────────────────────
function StatCard({ label, value, color }) {
  return (
    <div style={{
      flex: 1,
      padding: 16,
      borderRadius: 10,
      background: "#1a1d23",
      border: "1px solid #2a2d35"
    }}>
      <div style={{ fontSize: 12, color: "#9ca3af" }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color }}>
        {value}
      </div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────
export default function FeedbackAnalytics() {
  const [selected, setSelected] = useState(clients[0]);

  const total = selected.feedback.reduce((s, f) => s + f.count, 0);
  const positive = selected.feedback[0].count;
  const neutral  = selected.feedback[1].count;
  const negative = selected.feedback[2].count;

  const positiveRate = ((positive / total) * 100).toFixed(1);

  return (
    <div style={{
      padding: 30,
      background: "#0f1117",
      color: "#fff",
      minHeight: "100vh"
    }}>
      <h2 style={{ marginBottom: 20 }}>📊 Feedback Dashboard</h2>

      {/* CLIENT SWITCH */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {clients.map(c => (
          <button
            key={c.name}
            onClick={() => setSelected(c)}
            style={{
              padding: "6px 14px",
              borderRadius: 20,
              border: "1px solid #2a2d35",
              background: selected.name === c.name ? "#6366f1" : "#1a1d23",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* TOP KPI ROW */}
      <div style={{ display: "flex", gap: 12, marginBottom: 25 }}>
        <StatCard label="Total Feedback" value={total} color="#fff" />
        <StatCard label="Positive" value={positive} color="#22c55e" />
        <StatCard label="Neutral" value={neutral} color="#facc15" />
        <StatCard label="Negative" value={negative} color="#ef4444" />
      </div>

      {/* MAIN GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: 20
      }}>

        {/* BAR CHART */}
        <div style={{
          background: "#1a1d23",
          padding: 20,
          borderRadius: 10,
          border: "1px solid #2a2d35"
        }}>
          <h4>Feedback Breakdown</h4>
          <BarChart width={500} height={300} data={selected.feedback}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count">
              {selected.feedback.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Bar>
          </BarChart>
        </div>

        {/* PIE + KPI */}
        <div style={{
          background: "#1a1d23",
          padding: 20,
          borderRadius: 10,
          border: "1px solid #2a2d35",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          <h4>Sentiment Ratio</h4>

          <PieChart width={250} height={250}>
            <Pie
              data={selected.feedback}
              dataKey="count"
              outerRadius={90}
              label
            >
              {selected.feedback.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>

          <div style={{
            marginTop: 10,
            fontSize: 20,
            fontWeight: 700,
            color: "#22c55e"
          }}>
            {positiveRate}% Positive
          </div>
        </div>
      </div>

      {/* INSIGHTS PANEL */}
      <div style={{
        marginTop: 25,
        padding: 20,
        background: "#1a1d23",
        borderRadius: 10,
        border: "1px solid #2a2d35"
      }}>
        <h4>Insights</h4>
        <p>
          <b>{selected.name}</b> has a strong positive sentiment rate of{" "}
          <b>{positiveRate}%</b>. Focus on reducing negative feedback to improve
          retention and customer satisfaction.
        </p>
      </div>
    </div>
  );
}