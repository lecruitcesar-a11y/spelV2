'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { ChevronDown, X, Zap } from 'lucide-react'

const FLOWS = [
  {
    group: '👤 Sin cuenta',
    items: [
      { label: 'Landing',            screen: 'home',          role: null },
      { label: 'Búsqueda',           screen: 'search',        role: null },
      { label: 'Perfil profesional', screen: 'pro-profile',   role: null, proId: 'pro-1' },
      { label: 'Urgencia (guest)',    screen: 'urgent-modal',  role: null },
    ],
  },
  {
    group: '🧑‍💼 Cliente',
    items: [
      { label: 'Home cliente',       screen: 'client-home',     role: 'client' },
      { label: 'Solicitudes',        screen: 'client-requests', role: 'client' },
      { label: 'Chat + escrow',      screen: 'request-detail',  role: 'client', reqId: 'req-1' },
      { label: 'Chat en curso',      screen: 'request-detail',  role: 'client', reqId: 'req-2' },
      { label: 'Solicitud completada', screen: 'request-detail', role: 'client', reqId: 'req-3' },
    ],
  },
  {
    group: '🔧 Profesional',
    items: [
      { label: 'Dashboard pro',      screen: 'pro-dashboard',     role: 'professional' },
      { label: 'Solicitudes pro',    screen: 'pro-requests',      role: 'professional' },
      { label: 'Chat (vista pro)',   screen: 'pro-request-detail', role: 'professional', reqId: 'req-1' },
      { label: 'Editar perfil',      screen: 'pro-profile-edit',  role: 'professional' },
    ],
  },
  {
    group: '⚙️ Admin',
    items: [
      { label: 'Panel admin',        screen: 'admin', role: 'client' },
    ],
  },
] as const

export function DemoNav() {
  const { navigate, login, logout, screen, isLoggedIn } = useApp()
  const [open, setOpen] = useState(false)

  type AnyScreen = Parameters<typeof navigate>[0]

  function jump(item: { screen: string; role: string | null; proId?: string; reqId?: string }) {
    const s = item.screen as AnyScreen
    if (item.role === null) {
      if (isLoggedIn) logout()
      setTimeout(() => navigate(s, { proId: item.proId, reqId: item.reqId }), 50)
    } else {
      login(item.role as 'client' | 'professional', item.role === 'professional' ? 'Carlos Rodríguez' : 'María García')
      setTimeout(() => navigate(s, { proId: item.proId, reqId: item.reqId }), 100)
    }
    setOpen(false)
  }

  return (
    <>
      {/* Floating trigger */}
      <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-2">
        {open && (
          <div className="bg-white rounded-2xl shadow-modal border border-slate-200 w-72 max-h-[70vh] overflow-y-auto animate-slide-up">
            <div className="p-3 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-brand-500 fill-brand-500" />
                <span className="text-xs font-bold text-slate-900">Demo Navigator</span>
              </div>
              <button onClick={() => setOpen(false)} className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-slate-100">
                <X size={13} className="text-slate-500" />
              </button>
            </div>

            {FLOWS.map(group => (
              <div key={group.group} className="p-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1.5">
                  {group.group}
                </p>
                {group.items.map(item => (
                  <button
                    key={item.label}
                    onClick={() => jump(item)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                      screen === item.screen ? 'bg-brand-50 text-brand-700' : 'text-slate-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="p-3 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                Prototipo SPEL · Solo para validación interna
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-modal text-sm font-semibold transition-all ${
            open
              ? 'bg-slate-800 text-white'
              : 'bg-brand-500 text-white hover:bg-brand-600'
          }`}
        >
          <Zap size={14} className="fill-white" />
          Demo
          <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </>
  )
}
