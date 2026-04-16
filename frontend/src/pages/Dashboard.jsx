import { useEffect, useState } from 'react'
import { getLeads, getClients, getCampaigns, getTasks } from '../api'
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, BarElement, ArcElement, Filler, Tooltip, Legend 
} from 'chart.js'
import { Line, Doughnut } from 'react-chartjs-2'
import { 
  Search, Settings, Bell, ShoppingBag, DollarSign, TrendingUp, Users 
} from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Filler, Tooltip, Legend)

export default function Dashboard() {
  const [leads, setLeads] = useState([])
  const [clients, setClients] = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getLeads(), getClients(), getCampaigns(), getTasks()])
      .then(([l, cl, ca, t]) => {
        setLeads(l.data)
        setClients(cl.data)
        setCampaigns(ca.data)
        setTasks(t.data)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={styles.loading}>Loading...</div>

  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      { label: 'Direct Leads', data: [12, 19, 13, 15, 12], borderColor: '#3b82f6', backgroundColor: 'transparent', tension: 0.4, pointRadius: 4 },
      { label: 'Referral Leads', data: [8, 12, 7, 11, 9], borderColor: '#6366f1', backgroundColor: 'transparent', tension: 0.4, pointRadius: 4 },
      { label: 'Ad Leads', data: [5, 8, 10, 14, 11], borderColor: '#94a3b8', backgroundColor: 'transparent', tension: 0.4, pointRadius: 4 },
      { label: 'Email Leads', data: [3, 5, 4, 6, 13], borderColor: '#cbd5e1', backgroundColor: 'transparent', tension: 0.4, pointRadius: 4 },
    ],
  }

  // UPDATED: Changed from "Electronics/Furniture" to CRM-related Lead Sources
  const categoryData = {
    labels: ['Social Media', 'Direct Email', 'Referrals', 'Organic Search'],
    datasets: [{
      data: [40, 25, 20, 15],
      backgroundColor: [
        '#1e40af', // Deep Blue
        '#3b82f6', // Bright Blue
        '#94a3b8', // Slate Grey
        '#e2e8f0', // Light Grey
      ],
      borderWidth: 0,
      cutout: '75%',
    }],
  }

  return (
    <div style={styles.appContainer}>
      <div style={styles.mainWrapper}>
        {/* TOPBAR */}
        <header style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <h1 style={styles.pageTitle}>Dashboard</h1>
            <p style={styles.pageSub}>Manage your dashboard</p>
          </div>
          <div style={styles.topbarRight}>
            <div style={styles.searchBox}>
              <Search size={16} color="#999" />
              <input placeholder="Search... ⌘K" style={styles.searchInput} />
            </div>
            <div style={styles.notificationBtn}>
              <Bell size={20} color="#666" />
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <main style={styles.content}>
          <div style={styles.metricsGrid}>
            <MetricCard 
              label="Total Sales" value="21 324" sub="+2 031" 
              dark icon={<ShoppingBag size={22}/>} 
            />
            <MetricCard 
              label="Total Income" value="$221,324.50" sub="-$2,201" 
              icon={<DollarSign size={22}/>} 
            />
            <MetricCard 
              label="Total Sessions" value="16 703" sub="+3 392" 
              icon={<Users size={22}/>} 
            />
            <MetricCard 
              label="Conversion Rate" value="12.8%" sub="-1.22%" 
              icon={<TrendingUp size={22}/>} 
            />
          </div>

          <div style={styles.chartsGrid}>
            <div style={styles.chartCard}>
              <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>Lead Performance</span>
                <Settings size={16} color="#ccc" style={{cursor: 'pointer'}} />
              </div>
              <div style={styles.chartContainer}>
                <Line 
                  data={performanceData} 
                  options={{ 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    plugins: { legend: { display: false } },
                    scales: { x: { grid: { display: false } }, y: { display: false } }
                  }} 
                />
              </div>
            </div>

            <div style={styles.chartCard}>
              <div style={styles.cardHeader}>
                {/* UPDATED TITLE */}
                <span style={styles.cardTitle}>Lead Distribution</span>
              </div>
              <div style={styles.chartContainer}>
                <Doughnut 
                  data={categoryData} 
                  options={{ 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    plugins: { 
                      legend: { 
                        position: 'top', 
                        align: 'start', 
                        labels: { 
                          boxWidth: 12, 
                          font: { size: 12 },
                          padding: 20
                        } 
                      } 
                    } 
                  }} 
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function MetricCard({ label, value, sub, icon, dark = false }) {
  return (
    <div style={{ 
      ...styles.metricCard, 
      background: dark ? '#333' : '#fff', 
      color: dark ? '#fff' : '#333' 
    }}>
      <div style={styles.metricTop}>
        <span style={{ ...styles.metricLabel, color: dark ? '#aaa' : '#666' }}>{label}</span>
        <div style={{ color: dark ? '#fff' : '#aaa' }}>{icon}</div>
      </div>
      <div style={styles.metricValue}>{value}</div>
      <div style={{ ...styles.metricSub, color: dark ? '#aaa' : '#999' }}>{sub}</div>
    </div>
  )
}

const styles = {
  appContainer: { 
    width: '100%', 
    backgroundColor: '#fcfcfc', 
    fontFamily: 'Inter, system-ui, sans-serif' 
  },
  mainWrapper: { 
    display: 'flex', 
    flexDirection: 'column', 
    minHeight: '100vh',
    overflowY: 'auto' 
  },
  topbar: { 
    height: '70px', 
    background: '#fff', 
    borderBottom: '1px solid #eee', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: '0 30px' 
  },
  topbarLeft: { display: 'flex', flexDirection: 'column' },
  pageTitle: { fontSize: '20px', fontWeight: '600', color: '#333', margin: 0 },
  pageSub: { fontSize: '13px', color: '#999', margin: 0 },
  topbarRight: { display: 'flex', alignItems: 'center', gap: '20px' },
  searchBox: { display: 'flex', alignItems: 'center', gap: '8px', background: '#f5f5f5', padding: '6px 12px', borderRadius: '8px', width: '240px' },
  searchInput: { background: 'transparent', border: 'none', outline: 'none', fontSize: '13px', width: '100%', color: '#666' },
  notificationBtn: { width: '36px', height: '36px', borderRadius: '50%', background: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '1px solid #fef3c7' },
  
  content: { padding: '30px', maxWidth: '1400px', margin: '0 auto', width: '100%' },
  metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' },
  metricCard: { padding: '24px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', border: '1px solid #eee', display: 'flex', flexDirection: 'column' },
  metricTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  metricLabel: { fontSize: '13px', fontWeight: '500' },
  metricValue: { fontSize: '24px', fontWeight: '700', marginBottom: '5px' },
  metricSub: { fontSize: '12px' },
  chartsGrid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', marginBottom: '20px' },
  chartCard: { background: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #eee' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  cardTitle: { fontSize: '16px', fontWeight: '600', color: '#333' },
  chartContainer: { height: '250px', position: 'relative' },
  loading: { display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', color: '#666' }
}