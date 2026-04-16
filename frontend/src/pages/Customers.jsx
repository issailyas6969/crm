// src/pages/Customers.jsx
import { useEffect, useState } from 'react'
import { getCustomers, createCustomer } from '../api'

function avatarColor(name = '') {
  const cols = ['#185FA5','#3B6D11','#854F0B','#533AB7','#993556']
  return cols[name.charCodeAt(0) % cols.length]
}
function initials(name = '') { return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() }

const EMPTY = { name: '', email: '', total_spent: 0 }

export function Customers() {
  const [customers, setCustomers] = useState([])
  const [modal, setModal]         = useState(false)
  const [form, setForm]           = useState(EMPTY)
  const [saving, setSaving]       = useState(false)

  const load = () => getCustomers().then(r => setCustomers(r.data))
  useEffect(() => { load() }, [])

  async function handleSave() {
    setSaving(true)
    try { await createCustomer({ ...form, total_spent: parseFloat(form.total_spent) || 0 }); await load(); setModal(false) }
    finally { setSaving(false) }
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Customers</h1>
        <button onClick={() => { setForm(EMPTY); setModal(true) }} style={{ background: '#185FA5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>+ Add Customer</button>
      </div>

      <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>{['Customer','Email','Orders','Total Spent'].map(h => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-secondary)', fontWeight: 500, background: 'var(--color-background-secondary)', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: avatarColor(c.name), color: '#fff', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials(c.name)}</div>
                    <span style={{ fontWeight: 500 }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', color: 'var(--color-text-secondary)' }}>{c.email}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontFamily: 'var(--font-mono)' }}>{c.orders?.length ?? 0}</td>
                <td style={{ padding: '11px 14px', borderBottom: '0.5px solid var(--color-border-tertiary)', fontFamily: 'var(--font-mono)', fontWeight: 500, color: '#3B6D11' }}>₹{Number(c.total_spent || 0).toLocaleString('en-IN')}</td>
              </tr>
            ))}
            {customers.length === 0 && <tr><td colSpan={4} style={{ padding: 24, textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: 13 }}>No customers yet</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--color-background-primary)', borderRadius: 14, padding: 28, width: 380, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 20 }}>Add Customer</h2>
            {[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'total_spent', label: 'Total Spent (₹)', type: 'number' }].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                <input type={f.type || 'text'} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 6 }}>
              <button onClick={() => setModal(false)} style={{ padding: '8px 16px', borderRadius: 8, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', cursor: 'pointer', fontSize: 13 }}>Cancel</button>
              <button onClick={handleSave} disabled={saving} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#185FA5', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>{saving ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Customers
