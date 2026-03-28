'use client'
import { ReactNode } from 'react'
import { STATUS_CONFIG, VALIDATION_CONFIG, type ServiceStatus } from '@/lib/mock-data'

// ─── Button ───────────────────────────────────────────────────────────────────
interface BtnProps { children: ReactNode; onClick?: ()=>void; variant?: 'primary'|'secondary'|'ghost'|'danger'; size?: 'sm'|'md'|'lg'; fullWidth?: boolean; disabled?: boolean; className?: string; type?: 'button'|'submit' }
export function Button({ children, onClick, variant='primary', size='md', fullWidth, disabled, className='', type='button' }: BtnProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed'
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3.5 text-base' }
  const variants = {
    primary:   'bg-brand-500 text-white hover:bg-brand-600 active:scale-[0.98]',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 active:scale-[0.98]',
    ghost:     'text-slate-600 hover:bg-slate-100 active:scale-[0.98]',
    danger:    'bg-red-500 text-white hover:bg-red-600 active:scale-[0.98]',
  }
  return <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth?'w-full':''} ${className}`}>{children}</button>
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, className='' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>{children}</span>
}

export function StatusBadge({ status }: { status: ServiceStatus }) {
  const cfg = STATUS_CONFIG[status]
  return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.color}`}><span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}/>{cfg.label}</span>
}

export function ValidationBadge({ level }: { level: 1|2|3|4 }) {
  const cfg = VALIDATION_CONFIG[level]
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
      {cfg.label}
    </span>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
export function Avatar({ initials, color='bg-brand-100 text-brand-700', size='md', isOnline }: { initials: string; color?: string; size?: 'sm'|'md'|'lg'|'xl'; isOnline?: boolean }) {
  const sizes = { sm: 'w-8 h-8 text-xs rounded-lg', md: 'w-10 h-10 text-sm rounded-xl', lg: 'w-14 h-14 text-base rounded-2xl', xl: 'w-20 h-20 text-xl rounded-2xl' }
  return (
    <div className="relative shrink-0">
      <div className={`${sizes[size]} ${color} flex items-center justify-center font-semibold`}>{initials}</div>
      {isOnline && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-brand-500 border-2 border-white rounded-full"/>}
    </div>
  )
}

// ─── Stars ────────────────────────────────────────────────────────────────────
export function Stars({ rating, size=12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({length:5}).map((_,i)=>(
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{fill: i<Math.floor(rating)?'#f59e0b':'#e2e8f0', color: i<Math.floor(rating)?'#f59e0b':'#e2e8f0'}}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>
      ))}
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className='', onClick }: { children: ReactNode; className?: string; onClick?: ()=>void }) {
  return <div onClick={onClick} className={`bg-white rounded-lg border border-slate-200/80 shadow-card ${onClick?'cursor-pointer hover:shadow-card-hover transition-all duration-200':''} ${className}`}>{children}</div>
}

// ─── Page wrapper ─────────────────────────────────────────────────────────────
export function Page({ children, className='' }: { children: ReactNode; className?: string }) {
  return <div className={`min-h-screen bg-slate-50 animate-fade-in ${className}`}>{children}</div>
}

// ─── Section header ───────────────────────────────────────────────────────────
export function SectionHeader({ children, sub }: { children: ReactNode; sub?: string }) {
  return <div className="mb-6"><h2 className="text-xl font-semibold text-slate-900 tracking-tight">{children}</h2>{sub&&<p className="text-sm text-slate-500 mt-0.5">{sub}</p>}</div>
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, ...props }: { label?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-slate-700">{label}</label>}
      <input {...props} className={`w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all ${props.className??''}`} />
    </div>
  )
}

export function Textarea({ label, ...props }: { label?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-slate-700">{label}</label>}
      <textarea {...props} className={`w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all resize-none ${props.className??''}`} />
    </div>
  )
}

// ─── Shield icon ─────────────────────────────────────────────────────────────
export function ShieldIcon({ size=16, className='' }: { size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
}

// ─── Back button ─────────────────────────────────────────────────────────────
export function BackButton({ onClick }: { onClick: ()=>void }) {
  return (
    <button onClick={onClick} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors shrink-0">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
    </button>
  )
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function Divider() { return <div className="h-px bg-slate-100 my-4"/> }

// ─── Empty state ─────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, desc, action }: { icon: string; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center px-6">
      <div className="text-5xl mb-4">{icon}</div>
      <p className="font-semibold text-slate-800 text-base mb-1">{title}</p>
      {desc && <p className="text-sm text-slate-500 max-w-xs">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
