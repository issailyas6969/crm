import { useState } from 'react'
import Dashboard  from './pages/Dashboard'
import Leads      from './pages/Leads'
import Clients    from './pages/Clients'
import RevenueAnalytics from './pages/RevenueAnalytics'
import Campaigns  from './pages/Campaigns'
import Customers  from './pages/Customers'
import Tasks      from './pages/Tasks'
import Socials    from './pages/Socials'
import FeedbackAnalytics from './pages/FeedbackAnalytics'


/* ─── Google Fonts injected once ─────────────────────────────────────────── */
const FontLink = () => (
  <link
    href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500&display=swap"
    rel="stylesheet"
  />
)

/* ─── Nav definition ─────────────────────────────────────────────────────── */
const NAV_GROUPS = [
  {
    label: 'CORE',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: DashIcon },
      { id: 'leads',     label: 'Leads',     icon: LeadsIcon },
      { id: 'clients',   label: 'Clients',   icon: ClientsIcon },
      { id: 'campaigns', label: 'Campaigns', icon: CampaignIcon },
      { id: 'customers', label: 'Customers', icon: CustomersIcon },
      { id: 'tasks',     label: 'Tasks',     icon: TasksIcon },
      { id: 'revenue', label: 'Revenue', icon: CampaignIcon },
    ],
  },
  {
    label: 'ANALYTICS',
    items: [
      { id: 'socials', label: 'Socials', icon: SocialsIcon, badge: 'NEW' },
      { id: 'feedback', label: 'Feedback', icon: DashIcon }, // ✅ ADD THIS
    ],
  }
]

const PAGES = {
  dashboard: Dashboard,
  leads:     Leads,
  clients:   Clients,
  campaigns: Campaigns,
  customers: Customers,
  tasks:     Tasks,
  revenue: RevenueAnalytics,
  socials:   Socials,
  feedback: FeedbackAnalytics,
}

/* ─── SVG Icons ──────────────────────────────────────────────────────────── */
function DashIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <rect x="1" y="1" width="5.5" height="5.5" rx="1.5" fill={c} />
      <rect x="8.5" y="1" width="5.5" height="5.5" rx="1.5" fill={c} opacity=".6" />
      <rect x="1" y="8.5" width="5.5" height="5.5" rx="1.5" fill={c} opacity=".6" />
      <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.5" fill={c} opacity=".3" />
    </svg>
  )
}
function LeadsIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="4.5" r="3" stroke={c} strokeWidth="1.5" />
      <path d="M2 13c0-3.314 2.462-5.5 5.5-5.5S13 9.686 13 13" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function ClientsIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <rect x="1" y="3" width="13" height="9" rx="2" stroke={c} strokeWidth="1.5" />
      <path d="M5 7.5h5M7.5 5.5v4" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function CampaignIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M2 10V5l10-3v11L2 10z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 10l2 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function CustomersIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="5" cy="4" r="2.5" stroke={c} strokeWidth="1.4" />
      <circle cx="10.5" cy="4" r="2.5" stroke={c} strokeWidth="1.4" opacity=".5" />
      <path d="M1 12.5c0-2.485 1.79-4 4-4s4 1.515 4 4" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10.5 8.5c1.8.3 3 1.5 3 4" stroke={c} strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
    </svg>
  )
}
function TasksIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <rect x="1.5" y="1.5" width="12" height="12" rx="2" stroke={c} strokeWidth="1.4" />
      <path d="M4.5 7.5l2 2 4-4" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function SocialsIcon({ c }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <rect x="2" y="2" width="11" height="11" rx="3.5" stroke={c} strokeWidth="1.4" />
      <circle cx="7.5" cy="7.5" r="2.2" stroke={c} strokeWidth="1.4" />
      <circle cx="11" cy="4" r="0.8" fill={c} />
    </svg>
  )
}

/* ─── Sidebar NavButton ───────────────────────────────────────────────────── */
function NavBtn({ item, active, onClick }) {
  const [hov, setHov] = useState(false)
  const isActive = active === item.id
  const iconColor = isActive ? '#185FA5' : hov ? '#374151' : '#9ca3af'

  return (
    <button
      onClick={() => onClick(item.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'space-between',
        width:           '100%',
        padding:         '8px 10px',
        borderRadius:    7,
        border:          'none',
        cursor:          'pointer',
        textAlign:       'left',
        marginBottom:    1,
        fontSize:        13,
        fontFamily:      "'DM Sans', sans-serif",
        fontWeight:      isActive ? 500 : 400,
        background:      isActive
                           ? 'linear-gradient(90deg, #E6F1FB 0%, #EEF5FC 100%)'
                           : hov ? '#f9fafb' : 'transparent',
        color:           isActive ? '#185FA5' : hov ? '#374151' : '#6b7280',
        transition:      'background 0.15s, color 0.15s',
        position:        'relative',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        {/* Active indicator stripe */}
        {isActive && (
          <span style={{
            position: 'absolute', left: 0, top: '20%', height: '60%',
            width: 3, borderRadius: '0 2px 2px 0',
            background: '#185FA5',
          }} />
        )}
        <item.icon c={iconColor} />
        {item.label}
      </div>
      {item.badge && (
        <span style={{
          fontSize:     9,
          fontWeight:   700,
          letterSpacing:'0.06em',
          color:        '#e1306c',
          background:   'rgba(225,48,108,0.1)',
          border:       '1px solid rgba(225,48,108,0.25)',
          borderRadius: 4,
          padding:      '1px 5px',
        }}>
          {item.badge}
        </span>
      )}
    </button>
  )
}

/* ─── App ─────────────────────────────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState('dashboard')
  const PageComponent = PAGES[active]

  // derive nice page title
  const currentItem = NAV_GROUPS.flatMap(g => g.items).find(i => i.id === active)

  return (
    <>
      <FontLink />
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'DM Sans', sans-serif" }}>

        {/* ── Sidebar ────────────────────────────────────────────────────── */}
        <aside style={{
          width:           224,
          background:      '#ffffff',
          borderRight:     '1px solid #e5e7eb',
          display:         'flex',
          flexDirection:   'column',
          flexShrink:      0,
          boxShadow:       '2px 0 12px rgba(0,0,0,0.04)',
        }}>

          {/* Logo */}
          <div style={{
            padding:      '18px 16px 16px',
            borderBottom: '1px solid #f3f4f6',
            display:      'flex',
            alignItems:   'center',
            gap:          10,
          }}>
            <div style={{
              width:        32,
              height:       32,
              borderRadius: 9,
              background:   'linear-gradient(135deg, #185FA5 0%, #1e78d4 100%)',
              display:      'flex',
              alignItems:   'center',
              justifyContent:'center',
              color:        '#fff',
              fontSize:     13,
              fontWeight:   700,
              fontFamily:   "'Syne', sans-serif",
              boxShadow:    '0 2px 8px rgba(24,95,165,0.3)',
              flexShrink:   0,
            }}>M</div>
            <div>
              <div style={{
                fontWeight:  700,
                fontSize:    14,
                fontFamily:  "'Syne', sans-serif",
                color:       '#111827',
                lineHeight:  1.2,
              }}>MarketCRM</div>
              <div style={{ fontSize: 10.5, color: '#9ca3af', letterSpacing: '0.03em' }}>Agency Suite</div>
            </div>
          </div>

          {/* Nav Groups */}
          <nav style={{ padding: '14px 10px', flex: 1, overflowY: 'auto' }}>
            {NAV_GROUPS.map((group) => (
              <div key={group.label} style={{ marginBottom: 20 }}>
                <div style={{
                  fontSize:      10,
                  fontWeight:    600,
                  letterSpacing: '0.09em',
                  color:         '#d1d5db',
                  padding:       '0 10px',
                  marginBottom:  6,
                  fontFamily:    "'DM Sans', sans-serif",
                }}>
                  {group.label}
                </div>
                {group.items.map(item => (
                  <NavBtn
                    key={item.id}
                    item={item}
                    active={active}
                    onClick={setActive}
                  />
                ))}
              </div>
            ))}
          </nav>

          {/* User footer */}
          <div style={{
            padding:    '12px 14px',
            borderTop:  '1px solid #f3f4f6',
            display:    'flex',
            alignItems: 'center',
            gap:        10,
          }}>
            <div style={{
              width:          30,
              height:         30,
              borderRadius:   '50%',
              background:     'linear-gradient(135deg, #185FA5, #1e78d4)',
              color:          '#fff',
              fontSize:       11,
              fontWeight:     600,
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              flexShrink:     0,
              letterSpacing:  '0.03em',
            }}>AU</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 500, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Admin User</div>
              <div style={{ fontSize: 11, color: '#9ca3af', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>admin@agency.com</div>
            </div>
            {/* Settings dot */}
            <button style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#d1d5db', fontSize: 16, padding: 0, flexShrink: 0 }} title="Settings">
              ⋯
            </button>
          </div>
        </aside>

        {/* ── Main Content ───────────────────────────────────────────────── */}
        <main style={{
          flex:       1,
          overflowY:  'auto',
          background: '#f8fafc',
          display:    'flex',
          flexDirection: 'column',
        }}>
          {/* Top bar */}
          <div style={{
            padding:         '14px 32px',
            background:      '#ffffff',
            borderBottom:    '1px solid #e5e7eb',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'space-between',
            flexShrink:      0,
          }}>
            <div>
              <h1 style={{
                margin:      0,
                fontSize:    17,
                fontWeight:  700,
                fontFamily:  "'Syne', sans-serif",
                color:       '#111827',
                lineHeight:  1.2,
              }}>
                {currentItem?.label}
              </h1>
              <div style={{ fontSize: 11.5, color: '#9ca3af', marginTop: 2 }}>
                {active === 'socials'
                  ? 'Live Instagram analytics'
                  : `Manage your ${currentItem?.label?.toLowerCase()}`}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* Quick search pill */}
              <div style={{
                display:      'flex',
                alignItems:   'center',
                gap:          6,
                background:   '#f3f4f6',
                borderRadius: 7,
                padding:      '7px 12px',
                fontSize:     12.5,
                color:        '#9ca3af',
                cursor:       'text',
                border:       '1px solid transparent',
              }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <circle cx="5.5" cy="5.5" r="4" stroke="#9ca3af" strokeWidth="1.4"/>
                  <path d="M9 9l2.5 2.5" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
                Search…
                <span style={{ marginLeft: 4, background: '#e5e7eb', borderRadius: 3, padding: '1px 5px', fontSize: 10, color: '#6b7280' }}>⌘K</span>
              </div>
              {/* Notification bell */}
              <button style={{
                width:          34,
                height:         34,
                borderRadius:   8,
                border:         '1px solid #e5e7eb',
                background:     '#fff',
                cursor:         'pointer',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontSize:       15,
                color:          '#6b7280',
              }}>🔔</button>
            </div>
          </div>

          {/* Page content */}
          <div style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
            <PageComponent />
          </div>
        </main>
      </div>
    </>
  )
}
