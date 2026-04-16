import {
    LineChart, Line,
    BarChart, Bar,
    PieChart, Pie, Cell,
    XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
  } from "recharts";
  
  // ── MOCK DATA ─────────────────────────────────────────
  
  // Monthly income (Changed 'revenue' key to 'income')
  const incomeData = [
    { month: "Jan", income: 12000 },
    { month: "Feb", income: 18000 },
    { month: "Mar", income: 15000 },
    { month: "Apr", income: 22000 },
    { month: "May", income: 28000 },
    { month: "Jun", income: 32000 },
  ];
  
  // Income by client
  const clientData = [
    { name: "Urban Threads", income: 42000 },
    { name: "FitZone Gym", income: 31000 },
    { name: "WanderNest", income: 51000 },
    { name: "TechNova", income: 27000 },
  ];
  
  // Income split
  const sourceData = [
    { name: "Instagram Ads", value: 40000 },
    { name: "Google Ads", value: 30000 },
    { name: "Organic", value: 20000 },
    { name: "Referrals", value: 15000 },
  ];
  
  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];
  
  // ── KPI CARD ─────────────────────────────────────────
  function StatCard({ label, value, sub }) {
    return (
      <div style={{
        flex: 1,
        padding: 18,
        background: "#1a1d23",
        border: "1px solid #2a2d35",
        borderRadius: 10
      }}>
        <div style={{ fontSize: 12, color: "#9ca3af" }}>{label}</div>
        <div style={{ fontSize: 24, fontWeight: 700, margin: '4px 0' }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: "#22c55e" }}>{sub}</div>}
      </div>
    );
  }
  
  // ── MAIN ─────────────────────────────────────────────
  export default function IncomeAnalytics() {
  
    // Changed totalRevenue -> totalIncome
    const totalIncome = incomeData.reduce((s, r) => s + r.income, 0);
    const orders = 1240;
    const growth = "+18.4%";
    const avgOrder = Math.round(totalIncome / orders);
  
    return (
      <div style={{
        padding: 30,
        background: "#0f1117",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: 'Inter, system-ui, sans-serif'
      }}>
        <h2 style={{ marginBottom: 20 }}>💰 Total Income Dashboard</h2>
  
        {/* KPI ROW */}
        <div style={{ display: "flex", gap: 12, marginBottom: 25 }}>
          <StatCard label="Total Income" value={`₹${totalIncome.toLocaleString()}`} sub={growth} />
          <StatCard label="Total Orders" value={orders} />
          <StatCard label="Avg Order Value" value={`₹${avgOrder}`} />
          <StatCard label="Income Growth" value={growth} />
        </div>
  
        {/* MAIN GRID */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20
        }}>
  
          {/* LINE CHART */}
          <div style={{
            background: "#1a1d23",
            padding: 20,
            borderRadius: 10,
            border: "1px solid #2a2d35"
          }}>
            <h4 style={{ marginBottom: 20 }}>Monthly Income</h4>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2d35" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #2a2d35', color: '#fff' }} />
                  <Line type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
  
          {/* PIE CHART */}
          <div style={{
            background: "#1a1d23",
            padding: 20,
            borderRadius: 10,
            border: "1px solid #2a2d35",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <h4 style={{ marginBottom: 20 }}>Income Sources</h4>
            <div style={{ width: '100%', height: 250 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={sourceData} dataKey="value" outerRadius={80} label>
                    {sourceData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #2a2d35', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
  
        {/* BOTTOM GRID */}
        <div style={{
          marginTop: 20,
          background: "#1a1d23",
          padding: 20,
          borderRadius: 10,
          border: "1px solid #2a2d35"
        }}>
          <h4 style={{ marginBottom: 20 }}>Income by Client</h4>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={clientData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2d35" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #2a2d35', color: '#fff' }} />
                <Bar dataKey="income" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
  
        {/* INSIGHTS */}
        <div style={{
          marginTop: 20,
          padding: 20,
          background: "#1a1d23",
          borderRadius: 10,
          border: "1px solid #2a2d35",
          lineHeight: '1.6'
        }}>
          <h4 style={{ marginBottom: 10 }}>Financial Insights</h4>
          <p style={{ color: '#d1d5db' }}>
            Total income is steadily increasing with peak performance in June.
            <b style={{ color: '#fff' }}> WanderNest</b> is your top-contributing client.
            Instagram Ads are currently driving the highest income contribution.
          </p>
        </div>
      </div>
    );
  }