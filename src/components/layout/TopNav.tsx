'use client'
import { useApp } from '@/contexts/AppContext'
import { ShieldIcon, BackButton } from '@/components/ui'
import { Search, Bell, User, LogOut } from 'lucide-react'

interface TopNavProps { title?: string; showBack?: boolean; actions?: React.ReactNode }

export function TopNav({ title, showBack, actions }: TopNavProps) {
  const { navigate, back, logout, isLoggedIn, userName, role } = useApp()
  const initial = userName.charAt(0).toUpperCase()

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-3">
        {showBack ? (
          <BackButton onClick={back} />
        ) : (
          <button onClick={() => navigate(isLoggedIn ? (role === 'professional' ? 'pro-dashboard' : 'client-home') : 'home')} className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
              <ShieldIcon size={14} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg tracking-tight hidden sm:block">SPEL</span>
          </button>
        )}

        {title && <h1 className="font-semibold text-slate-900 text-base truncate flex-1">{title}</h1>}
        {!title && !showBack && <div className="flex-1"/>}

        <div className="flex items-center gap-1 ml-auto">
          {actions}
          {!isLoggedIn && (
            <>
              <button onClick={() => navigate('auth-login')} className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                Ingresar
              </button>
              <button onClick={() => navigate('auth-register')} className="text-sm font-medium bg-brand-500 text-white px-3 py-1.5 rounded-lg hover:bg-brand-600 transition-colors">
                Registrarse
              </button>
            </>
          )}
          {isLoggedIn && (
            <>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors relative">
                <Bell size={17} className="text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-brand-500 rounded-full"/>
              </button>
              <div className="relative group">
                <button className="w-8 h-8 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center text-xs font-bold hover:bg-brand-200 transition-colors">
                  {initial}
                </button>
                <div className="absolute right-0 top-full mt-1 bg-white rounded-xl border border-slate-200 shadow-modal py-1 w-44 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-50">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-medium text-slate-900 truncate">{userName}</p>
                    <p className="text-xs text-slate-500">{role === 'professional' ? 'Profesional' : 'Cliente'}</p>
                  </div>
                  <button onClick={() => navigate(role === 'professional' ? 'pro-profile-edit' : 'client-home')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                    <User size={14}/> Mi perfil
                  </button>
                  <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut size={14}/> Salir
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

// ─── Bottom nav (mobile) ──────────────────────────────────────────────────────
export function BottomNav() {
  const { navigate, screen, role, isLoggedIn } = useApp()
  if (!isLoggedIn) return null

  const items = role === 'professional' ? [
    { screen: 'pro-dashboard' as const, icon: HomeIcon, label: 'Inicio' },
    { screen: 'pro-requests' as const, icon: InboxIcon, label: 'Solicitudes' },
    { screen: 'pro-profile-edit' as const, icon: UserIcon, label: 'Perfil' },
  ] : [
    { screen: 'client-home' as const, icon: HomeIcon, label: 'Inicio' },
    { screen: 'search' as const, icon: SearchIconN, label: 'Buscar' },
    { screen: 'client-requests' as const, icon: InboxIcon, label: 'Mis trabajos' },
  ]

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-40 sm:hidden">
      <div className="flex">
        {items.map(({ screen: s, icon: Icon, label }) => {
          const active = screen === s
          return (
            <button key={s} onClick={() => navigate(s)} className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-colors ${active ? 'text-brand-600' : 'text-slate-400'}`}>
              <Icon size={20} active={active}/>
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

function HomeIcon({ size, active }: { size: number; active?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={active?'#1a9e6e':'none'} stroke={active?'#1a9e6e':'currentColor'} strokeWidth="2" strokeLinecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
}
function InboxIcon({ size, active }: { size: number; active?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#1a9e6e':'currentColor'} strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
}
function UserIcon({ size, active }: { size: number; active?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#1a9e6e':'currentColor'} strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
}
function SearchIconN({ size, active }: { size: number; active?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active?'#1a9e6e':'currentColor'} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
}
