import { useEffect, useState } from 'react'
import { getCampaigns, createCampaign, deleteCampaign, getClients } from '../api'

const STATUS_COLORS = {
  Active:   { bg: '#E1F5EE', text: '#0F6E56' },
  Won:      { bg: '#E1F5EE', text: '#0F6E56' },
  Ended:    { bg: '#F1EFE8', text: '#5F5E5A' },
  Lost:     { bg: '#FCEBEB', text: '#A32D2D' },
  Planned:  { bg: '#E6F1FB', text: '#185FA5' },
}
const PLATFORM_COLORS = { Facebook: '#185FA5', 'Google Ads': '#3B6D11', TikTok: '#993556', Email: '#854F0B' }
const PLATFORMS = ['Facebook', 'Google Ads', 'TikTok', 'Email', 'Other']
const STATUSES  = ['Planned', 'Active', 'Ended', 'Won', 'Lost']

function Badge({ status }) {
  const c = STATUS_COLORS[status] || { bg: '#F1EFE8', text: '#5F5E5A' }
  return <span style={{ display: 'inline-flex', padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 500, background: c.bg, color: c.text, textTransform: 'uppercase' }}>{status}</span>
}

const EMPTY = { name: '', platform: 'Facebook', client_id: '', budget: '', leads_count: 0, status: 'Planned' }

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [clients, setClients]     = useState([])
  const [modal, setModal]         = useState(false)
  const [form, setForm]           = useState(EMPTY)
  const [saving, setSaving]       = useState(false)

  const load = async () => {
    const [campRes, clientRes] = await Promise.all([getCampaigns(), getClients()])
    setCampaigns(campRes.data)
    setClients(clientRes.data)
  }
  useEffect(() => { load() }, [])

  const clientName = (id) => clients.find(c => c.id === id)?.name || '—'

  async function handleSave() {
    if (!form.client_id) {
      alert('Please select a client')
      return
    }
    setSaving(true)
    try {
      await createCampaign({
        ...form,
        budget: parseFloat(form.budget) || 0,
      })
      await load()
      setModal(false)
    } catch(e) {
      console.error('Save error:', e.response?.data)
      alert('Error: ' + JSON.stringify(e.response?.data))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this campaign?')) return
    await deleteCampaign(id)
    load()
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Campaigns</h1>
        <button onClick={() => { setForm(EMPTY); setModal(true) }} style={{ background: '#185FA5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>+ New Campaign</button>
      </div>

      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Campaign','Platform','Client','Budget','Leads','Status','Actions'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-secondary)', fontWeight: 500, background: 'var(--color-background-secondary)', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map(c => (
              <tr key={c.id}>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontWeight: 500, color: PLATFORM_COLORS[c.platform] || 'var(--color-text-primary)' }}>{c.platform}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', color: 'var(--color-text-secondary)' }}>{clientName(c.client_id)}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontFamily: 'var(--font-mono)' }}>₹{Number(c.budget || 0).toLocaleString('en-IN')}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontFamily: 'var(--font-mono)' }}>{c.leads_count ?? 0}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}><Badge status={c.status} /></td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
                  <button onClick={() => handleDelete(c.id)} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FCEBEB', cursor: 'pointer', fontSize: 12, color: '#A32D2D' }}>Del</button>
                </td>
              </tr>
            ))}
            {campaigns.length === 0 && (
              <tr><td colSpan={7} style={{ padding: 24, textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: 13 }}>No campaigns yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--color-background-primary)', borderRadius: 14, padding: 28, width: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 20 }}>New Campaign</h2>

            {/* Text/number fields */}
            {[
              { key: 'name',   label: 'Campaign Name' },
              { key: 'budget', label: 'Budget (₹)', type: 'number' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                <input type={f.type || 'text'} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}

            {/* Client dropdown — sends client_id UUID */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>Client</label>
              <select value={form.client_id} onChange={e => setForm(p => ({ ...p, client_id: e.target.value }))}
                style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none' }}>
                <option value=''>Select client...</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            {/* Platform & Status dropdowns */}
            {[
              { key: 'platform', label: 'Platform', opts: PLATFORMS },
              { key: 'status',   label: 'Status',   opts: STATUSES  },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                <select value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none' }}>
                  {f.opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 6 }}>
              <button onClick={() => setModal(false)} style={{ padding: '8px 16px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', cursor: 'pointer', fontSize: 13 }}>Cancel</button>
              <button onClick={handleSave} disabled={saving} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#185FA5', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
