import { useEffect, useState } from 'react'
import { getLeads, createLead, updateLead, deleteLead, getCampaigns } from '../api'

const STATUS_COLORS = {
  New:       { bg: '#E6F1FB', text: '#185FA5' },
  Contacted: { bg: '#FAEEDA', text: '#854F0B' },
  Qualified: { bg: '#EAF3DE', text: '#3B6D11' },
  Won:       { bg: '#E1F5EE', text: '#0F6E56' },
  Lost:      { bg: '#FCEBEB', text: '#A32D2D' },
}
const STATUSES = ['New','Contacted','Qualified','Won','Lost']

function Badge({ status }) {
  const c = STATUS_COLORS[status] || { bg: '#F1EFE8', text: '#5F5E5A' }
  return <span style={{ display: 'inline-flex', padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 500, background: c.bg, color: c.text, textTransform: 'uppercase' }}>{status}</span>
}
function avatarColor(name = '') {
  const cols = ['#185FA5','#3B6D11','#854F0B','#533AB7','#993556']
  return cols[(name.charCodeAt(0) || 0) % cols.length]
}
function initials(name = '') { return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() }

const EMPTY = { first_name: '', last_name: '', email: '', phone: '', campaign_id: '', status: 'New' }

export default function Leads() {
  const [leads, setLeads]         = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [filter, setFilter]       = useState('All')
  const [search, setSearch]       = useState('')
  const [loading, setLoading]     = useState(true)
  const [modal, setModal]         = useState(null)
  const [form, setForm]           = useState(EMPTY)
  const [saving, setSaving]       = useState(false)

  const load = async () => {
    const [leadsRes, campRes] = await Promise.all([getLeads(), getCampaigns()])
    setLeads(leadsRes.data)
    setCampaigns(campRes.data)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  // helper: get campaign name by id
  const campName = (id) => campaigns.find(c => c.id === id)?.name || '—'

  const visible = leads.filter(l => {
    const fullName = `${l.first_name} ${l.last_name}`.toLowerCase()
    if (filter !== 'All' && l.status !== filter) return false
    if (search && !fullName.includes(search.toLowerCase())) return false
    return true
  })

  function openAdd() { setForm(EMPTY); setModal('add') }
  function openEdit(l) {
    setForm({
      first_name: l.first_name,
      last_name: l.last_name,
      email: l.email,
      phone: l.phone || '',
      campaign_id: l.campaign_id,
      status: l.status
    })
    setModal(l)
  }

  async function handleSave() {
    setSaving(true)
    try {
      const payload = {
        ...form,
        phone: form.phone || null,
      }
      if (modal === 'add') await createLead(payload)
      else await updateLead(modal.id, payload)
      await load()
      setModal(null)
    } catch(e) {
      console.error('Save error:', e.response?.data)
      alert('Error: ' + JSON.stringify(e.response?.data))
    } finally { setSaving(false) }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this lead?')) return
    await deleteLead(id)
    load()
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Leads</h1>
        <button onClick={openAdd} style={{ background: '#185FA5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>+ Add Lead</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <input placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '7px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none', width: 220 }} />
        <div style={{ display: 'flex', gap: 5 }}>
          {['All', ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '6px 12px', borderRadius: 20, fontSize: 12, cursor: 'pointer', fontWeight: 500,
              background: filter === s ? '#185FA5' : 'var(--color-background-secondary)',
              color: filter === s ? '#fff' : 'var(--color-text-secondary)',
              border: filter === s ? '0.5px solid transparent' : '0.5px solid var(--color-border-secondary)',
            }}>{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, overflow: 'hidden' }}>
        {loading ? <p style={{ padding: 20, fontSize: 13 }}>Loading...</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['Name','Email','Phone','Campaign','Status','Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-secondary)', fontWeight: 500, background: 'var(--color-background-secondary)', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(l => {
                const fullName = `${l.first_name} ${l.last_name}`
                return (
                  <tr key={l.id}>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: avatarColor(fullName), color: '#fff', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials(fullName)}</div>
                        <span style={{ fontWeight: 500 }}>{fullName}</span>
                      </div>
                    </td>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', color: 'var(--color-text-secondary)' }}>{l.email}</td>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', color: 'var(--color-text-secondary)' }}>{l.phone || '—'}</td>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', color: 'var(--color-text-secondary)' }}>{campName(l.campaign_id)}</td>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}><Badge status={l.status} /></td>
                    <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => openEdit(l)} style={{ padding: '4px 10px', borderRadius: 6, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', cursor: 'pointer', fontSize: 12 }}>Edit</button>
                        <button onClick={() => handleDelete(l.id)} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FCEBEB', cursor: 'pointer', fontSize: 12, color: '#A32D2D' }}>Del</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {visible.length === 0 && (
                <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: 13 }}>No leads found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--color-background-primary)', borderRadius: 14, padding: 28, width: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 20 }}>{modal === 'add' ? 'Add Lead' : 'Edit Lead'}</h2>

            {[
              { key: 'first_name', label: 'First Name' },
              { key: 'last_name',  label: 'Last Name'  },
              { key: 'email',      label: 'Email'      },
              { key: 'phone',      label: 'Phone'      },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}

            {/* Campaign dropdown - real data from DB */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>Campaign</label>
              <select value={form.campaign_id} onChange={e => setForm(p => ({ ...p, campaign_id: e.target.value }))}
                style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none' }}>
                <option value=''>Select campaign...</option>
                {campaigns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>Status</label>
              <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none' }}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button onClick={() => setModal(null)} style={{ padding: '8px 16px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', cursor: 'pointer', fontSize: 13 }}>Cancel</button>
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