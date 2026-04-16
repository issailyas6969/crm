import { useEffect, useState } from 'react'
import { getLeads, getClients, getCampaigns, getTasks } from '../api'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Filler, Tooltip } from 'chart.js'
import { Line, Doughnut } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Filler, Tooltip)

const STATUS_COLORS = {
  New:       { bg: '#E6F1FB', text: '#185FA5' },
  Contacted: { bg: '#FAEEDA', text: '#854F0B' },
  Qualified: { bg: '#EAF3DE', text: '#3B6D11' },
  Won:       { bg: '#E1F5EE', text: '#0F6E56' },
  Lost:      { bg: '#FCEBEB', text: '#A32D2D' },
}

function Badge({ status }) {
  const c = STATUS_COLORS[status] || { bg: '#F1EFE8', text: '#5F5E5A' }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 500, background: c.bg, color: c.text, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
      {status}
    </span>
  )
}

function avatarColor(name = '') {
  const colors = ['#185FA5','#3B6D11','#854F0B','#533AB7','#993556']
  return colors[name.charCodeAt(0) % colors.length]
}
function initials(name = '') { return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() }

export default function Dashboard() {
  const [leads, setLeads]         = useState([])
  const [clients, setClients]     = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [tasks, setTasks]         = useState([])
  const [loading, setLoading]     = useState(true)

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

  const openTasks  = tasks.filter(t => !t.done).length
  const wonLeads   = leads.filter(l => l.status === 'Won').length
  const activecamp = campaigns.filter(c => c.status === 'Active' || c.status === 'Won').length

  // Pipeline counts
  const pipeline = ['New','Contacted','Qualified','Won','Lost'].map(s => ({
    status: s,
    count: leads.filter(l => l.status === s).length,
    color: STATUS_COLORS[s]?.text,
    bg: STATUS_COLORS[s]?.bg,
  }))
  const total = leads.length || 1

  if (loading) return <p style={{ color: 'var(--color-text-secondary)', fontSize: 13 }}>Loading...</p>

  return (
    <>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 24 }}>
        {[
          { label: 'Total Leads',  value: leads.length,    sub: `${wonLeads} won`,          color: '#185FA5' },
          { label: 'Clients',      value: clients.length,  sub: 'active accounts',           color: '#3B6D11' },
          { label: 'Campaigns',    value: campaigns.length, sub: `${activecamp} active`,     color: '#854F0B' },
          { label: 'Open Tasks',   value: openTasks,        sub: 'pending',                  color: '#993556' },
          { label: 'Win Rate',     value: leads.length ? `${Math.round(wonLeads/leads.length*100)}%` : '0%', sub: 'of all leads', color: '#533AB7' },
        ].map(m => (
          <div key={m.label} style={{ background: 'var(--color-background-secondary)', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{m.label}</div>
            <div style={{ fontSize: 26, fontWeight: 500, color: m.color, fontFamily: 'var(--font-mono)' }}>{m.value}</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 3 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18, marginBottom: 18 }}>
        {/* Line chart — leads by status over time (mock shape, real counts) */}
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 16 }}>Lead status breakdown</div>
          <div style={{ height: 180 }}>
            <Doughnut
              data={{
                labels: pipeline.map(p => p.status),
                datasets: [{ data: pipeline.map(p => p.count), backgroundColor: pipeline.map(p => p.color), borderWidth: 0 }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '60%' }}
            />
          </div>
        </div>

        {/* Pipeline bars */}
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 16 }}>Lead pipeline</div>
          {pipeline.map(p => (
            <div key={p.status} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                <span>{p.status}</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>{p.count} ({Math.round(p.count / total * 100)}%)</span>
              </div>
              <div style={{ background: 'var(--color-background-secondary)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                <div style={{ width: `${Math.round(p.count / total * 100)}%`, height: '100%', borderRadius: 4, background: p.color, transition: 'width 0.6s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent leads */}
      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
        <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 16 }}>Recent leads</div>
        {leads.slice(0, 6).map(l => (
          <div key={l.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: avatarColor(l.name), color: '#fff', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials(l.name)}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{l.name}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{l.email}</div>
              </div>
            </div>
            <Badge status={l.status} />
          </div>
        ))}
      </div>
    </>
  )
}
