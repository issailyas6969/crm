import { useEffect, useState } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from '../api'

const EMPTY = { title: '', description: '', due_date: '', done: false }

export default function Tasks() {
  const [tasks, setTasks]   = useState([])
  const [modal, setModal]   = useState(false)
  const [form, setForm]     = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = () => getTasks().then(r => setTasks(r.data))
  useEffect(() => { load() }, [])

  const open = tasks.filter(t => !t.done)
  const done = tasks.filter(t => t.done)

  async function handleSave() {
    setSaving(true)
    try { await createTask(form); await load(); setModal(false) }
    finally { setSaving(false) }
  }

  async function toggleDone(t) {
    await updateTask(t.id, { ...t, done: !t.done })
    load()
  }

  async function handleDelete(id) {
    await deleteTask(id); load()
  }

  function TaskCard({ t }) {
    return (
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: '0.5px solid var(--color-border-tertiary)', opacity: t.done ? 0.55 : 1 }}>
        <div onClick={() => toggleDone(t)} style={{
          width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1, cursor: 'pointer',
          border: t.done ? '1.5px solid #3B6D11' : '1.5px solid var(--color-border-secondary)',
          background: t.done ? '#3B6D11' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10,
        }}>{t.done ? '✓' : ''}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500, textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</div>
          {t.description && <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{t.description}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          {t.due_date && <span style={{ fontSize: 11, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{t.due_date}</span>}
          <button onClick={() => handleDelete(t.id)} style={{ padding: '2px 8px', borderRadius: 5, border: 'none', background: '#FCEBEB', cursor: 'pointer', fontSize: 11, color: '#A32D2D' }}>✕</button>
        </div>
      </div>
    )
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 500 }}>Tasks</h1>
        <button onClick={() => { setForm(EMPTY); setModal(true) }} style={{ background: '#185FA5', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>+ Add Task</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        {/* Open */}
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 500 }}>Open</div>
            <span style={{ background: '#E6F1FB', color: '#185FA5', borderRadius: 20, fontSize: 11, fontWeight: 600, padding: '2px 8px' }}>{open.length}</span>
          </div>
          {open.map(t => <TaskCard key={t.id} t={t} />)}
          {open.length === 0 && <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>All done! 🎉</p>}
        </div>

        {/* Done */}
        <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 500 }}>Completed</div>
            <span style={{ background: '#EAF3DE', color: '#3B6D11', borderRadius: 20, fontSize: 11, fontWeight: 600, padding: '2px 8px' }}>{done.length}</span>
          </div>
          {done.map(t => <TaskCard key={t.id} t={t} />)}
          {done.length === 0 && <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Nothing completed yet</p>}
        </div>
      </div>

      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'var(--color-background-primary)', borderRadius: 14, padding: 28, width: 380, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h2 style={{ fontSize: 17, fontWeight: 500, marginBottom: 20 }}>Add Task</h2>
            {[{ key: 'title', label: 'Title' }, { key: 'description', label: 'Description' }, { key: 'due_date', label: 'Due Date', type: 'date' }].map(f => (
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
