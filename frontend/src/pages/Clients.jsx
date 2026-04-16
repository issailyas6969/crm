import { useEffect, useState } from 'react'
import { getClients, createClient, deleteClient } from '../api'

const COLORS = ['#185FA5','#3B6D11','#854F0B','#533AB7','#993556']
function avatarColor(name = '') { return COLORS[name.charCodeAt(0) % COLORS.length] }
function initials(name = '') { return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() }

const EMPTY = { name: '', industry: '', email: '', website: '' }

export default function Clients() {
  const [clients, setClients] = useState([])
  const [modal, setModal]     = useState(false)
  const [form, setForm]       = useState(EMPTY)
  const [saving, setSaving]   = useState(false)

  const load = () => getClients().then(r => setClients(r.data))
  useEffect(() => { load() }, [])

  async function handleSave() {
    setSaving(true)
    try { await createClient(form); await load(); setModal(false) }
    finally { setSaving(false) }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this client?')) return
    await deleteClient(id); load()
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Clients</h1>
        <button onClick={() => { setForm(EMPTY); setModal(true) }} style={{ background: '#185FA5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>+ Add Client</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
        {clients.map(c => (
          <div key={c.id} style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: avatarColor(c.name), color: '#fff', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500 }}>{initials(c.name)}</div>
              <div>
                <div style={{ fontWeight: 500, fontSize: 15 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{c.industry}</div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 6 }}>✉ {c.email}</div>
            {c.website && <div style={{ fontSize: 13, color: '#185FA5', marginBottom: 12 }}>🌐 {c.website}</div>}
            <button onClick={() => handleDelete(c.id)} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FCEBEB', cursor: 'pointer', fontSize: 12, color: '#A32D2D' }}>Delete</button>
          </div>
        ))}
        {clients.length === 0 && <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>No clients yet. Add one!</p>}
      </div>

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--color-background-primary)', borderRadius: 14, padding: 28, width: 400, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 20 }}>Add Client</h2>
            {[
              { key: 'name',     label: 'Company Name' },
              { key: 'industry', label: 'Industry'     },
              { key: 'email',    label: 'Email'        },
              { key: 'website',  label: 'Website'      },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                <input
                  value={form[f.key]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
                />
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
