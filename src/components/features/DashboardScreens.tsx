'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav, BottomNav } from '@/components/layout/TopNav'
import { Avatar, StatusBadge, Button, Card, Page, EmptyState } from '@/components/ui'
import { ProfessionalCard } from '@/components/features/ProfessionalCard'
import {
  PROFESSIONALS, STATUS_CONFIG, REVIEW_TAGS,
  PRO_FINANCIALS, PAYMENT_HISTORY, ECOSYSTEM_MODULES, ACADEMY_COURSES
} from '@/lib/mock-data'
import {
  Search, Plus, ArrowRight, MessageSquare, Clock, CheckCircle,
  Zap, Camera, Shield, Star, AlertCircle, TrendingUp,
  DollarSign, Lock, Unlock, BookOpen, Package, Truck, Award,
  BarChart3, ChevronRight
} from 'lucide-react'

// ─── Client Home ──────────────────────────────────────────────────────────────
export function ClientHomeScreen() {
  const { navigate, userName, requests } = useApp()
  const active    = requests.filter(r => ['REQUESTED','ACCEPTED','IN_PROGRESS','PENDING_APPROVAL'].includes(r.status))
  const retained  = active.filter(r => r.agreedAmount).reduce((s,r) => s + (r.agreedAmount||0), 0)
  const firstName = userName.split(' ')[0]
  const pros      = PROFESSIONALS.filter(p => p.isAvailable).slice(0, 3)

  return (
    <Page>
      <TopNav/>
      <div className="max-w-3xl mx-auto px-4 py-6 pb-24 space-y-5">

        {/* Greeting */}
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Hola, {firstName} 👋</h1>
          <p className="text-sm text-slate-500 mt-0.5">Panel de trabajos protegidos</p>
        </div>

        {/* Escrow summary */}
        {retained > 0 && (
          <div className="bg-brand-600 rounded-xl p-4 flex items-center gap-3">
            <Lock size={20} className="text-brand-200 shrink-0"/>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Fondos en custodia</p>
              <p className="text-xs text-brand-200 mt-0.5">${retained.toLocaleString('es-AR')} ARS retenidos · se liberan al confirmar</p>
            </div>
            <button onClick={() => navigate('client-requests')} className="text-xs font-medium text-brand-100 hover:text-white flex items-center gap-1">
              Ver <ArrowRight size={12}/>
            </button>
          </div>
        )}

        {/* Quick search */}
        <button
          onClick={() => navigate('search')}
          className="w-full flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3.5 shadow-card hover:shadow-card-hover transition-all text-left"
        >
          <Search size={17} className="text-slate-400 shrink-0"/>
          <span className="text-sm text-slate-400 flex-1">Iniciar un nuevo trabajo protegido...</span>
          <span className="text-xs bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full font-medium">Buscar</span>
        </button>

        {/* How it works micro */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <p className="text-xs font-semibold text-slate-700 mb-2">Cómo funciona cada trabajo</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {['Solicitás','Acordás','Pagás','Se ejecuta','Confirmás','Se libera'].map((s,i) => (
              <span key={s} className="flex items-center gap-1">
                <span className={`text-xs font-medium ${i===2||i===5 ? 'text-brand-600' : 'text-slate-600'}`}>{s}</span>
                {i < 5 && <ArrowRight size={10} className="text-slate-400"/>}
              </span>
            ))}
          </div>
        </div>

        {/* Urgency CTA */}
        <div className="bg-slate-900 rounded-xl p-4 flex items-center gap-3">
          <Zap size={18} className="text-brand-400 fill-brand-400 shrink-0"/>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">¿Necesitás algo urgente?</p>
            <p className="text-xs text-slate-400">Pago protegido disponible sin registro previo</p>
          </div>
          <Button onClick={() => navigate('search')} size="sm" className="shrink-0">Ver ahora</Button>
        </div>

        {/* Active requests */}
        {active.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-slate-900">Trabajos activos · pago retenido</h2>
              <button onClick={() => navigate('client-requests')} className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">Ver todos <ArrowRight size={13}/></button>
            </div>
            <div className="space-y-2.5">
              {active.slice(0, 2).map(req => {
                const pro   = PROFESSIONALS.find(p => p.id === req.professionalId)!
                const cfg   = STATUS_CONFIG[req.status]
                return (
                  <Card key={req.id} onClick={() => navigate('request-detail', { reqId: req.id })} className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={pro.avatar} color={pro.avatarColor} size="sm"/>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{req.title}</p>
                        <p className="text-xs text-slate-500">{pro.name} · {cfg.sublabel ?? cfg.label}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <StatusBadge status={req.status}/>
                        {req.agreedAmount && <p className="text-xs font-medium text-brand-600 mt-1">${req.agreedAmount.toLocaleString('es-AR')} retenido</p>}
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Available professionals */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-900">Profesionales verificados</h2>
            <button onClick={() => navigate('search')} className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">Ver todos <ArrowRight size={13}/></button>
          </div>
          <div className="space-y-2.5">
            {pros.map(p => <ProfessionalCard key={p.id} pro={p}/>)}
          </div>
        </div>
      </div>
      <BottomNav/>
    </Page>
  )
}

// ─── Client Requests List ─────────────────────────────────────────────────────
export function ClientRequestsScreen() {
  const { navigate, requests, role } = useApp()
  const isClient = role !== 'professional'
  const [tab, setTab] = useState<'active'|'completed'|'all'>('active')

  const TABS = [
    { key: 'active'    as const, label: 'Activos',     statuses: ['REQUESTED','ACCEPTED','IN_PROGRESS','PENDING_APPROVAL'] as const },
    { key: 'completed' as const, label: 'Completados', statuses: ['COMPLETED','AUTO_RELEASED'] as const },
    { key: 'all'       as const, label: 'Todos',       statuses: [] as string[] },
  ]
  const filtered = tab === 'all'
    ? requests
    : requests.filter(r => (TABS.find(t => t.key === tab)!.statuses as string[]).includes(r.status))

  return (
    <Page>
      <TopNav title={isClient ? 'Mis trabajos' : 'Solicitudes'}/>
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex gap-1 border-b border-slate-200 mt-2">
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${tab===t.key ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              {t.label}
              {t.key === 'active' && requests.filter(r => t.statuses.includes(r.status as any)).length > 0 && (
                <span className="ml-1.5 bg-brand-500 text-white text-[10px] font-bold w-4 h-4 rounded-full inline-flex items-center justify-center">
                  {requests.filter(r => t.statuses.includes(r.status as any)).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="py-4 space-y-3 pb-24">
          {filtered.length === 0 ? (
            <EmptyState icon="📭" title="No hay solicitudes" desc="Cuando tengas trabajos activos aparecerán acá"
              action={<Button onClick={() => navigate(isClient ? 'search' : 'pro-dashboard')}>{isClient ? 'Buscar profesional' : 'Ir al panel'}</Button>}
            />
          ) : filtered.map(req => {
            const pro     = PROFESSIONALS.find(p => p.id === req.professionalId)!
            const lastMsg = req.messages[req.messages.length - 1]
            const cfg     = STATUS_CONFIG[req.status]
            return (
              <Card key={req.id} onClick={() => navigate(isClient ? 'request-detail' : 'pro-request-detail', { reqId: req.id })} className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar initials={pro.avatar} color={pro.avatarColor} size="sm"/>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium truncate">{req.title}</p>
                      <time className="text-xs text-slate-400 shrink-0">{new Date(req.createdAt).toLocaleDateString('es-AR',{day:'numeric',month:'short'})}</time>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{isClient ? pro.name : 'Cliente'}</p>
                    {lastMsg && <p className="text-xs text-slate-400 truncate mt-1">{lastMsg.content.slice(0,55)}</p>}
                    <div className="flex items-center gap-2 mt-1.5">
                      <StatusBadge status={req.status}/>
                      {req.agreedAmount && (
                        <span className={`text-xs font-medium flex items-center gap-1 ${req.paymentReleased ? 'text-brand-600' : 'text-amber-600'}`}>
                          {req.paymentReleased ? <Unlock size={10}/> : <Lock size={10}/>}
                          ${req.agreedAmount.toLocaleString('es-AR')}
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-slate-300 shrink-0 mt-1"/>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
      <BottomNav/>
    </Page>
  )
}

// ─── Pro Dashboard ────────────────────────────────────────────────────────────
export function ProDashboardScreen() {
  const { navigate, userName, requests } = useApp()
  const pro       = PROFESSIONALS[0]
  const firstName = userName.split(' ')[0]
  const [activeTab, setActiveTab] = useState<'trabajos'|'finanzas'|'ecosistema'>('trabajos')

  const pending   = requests.filter(r => r.status === 'REQUESTED').length
  const active    = requests.filter(r => ['ACCEPTED','IN_PROGRESS'].includes(r.status)).length
  const pendingApproval = requests.filter(r => r.status === 'PENDING_APPROVAL')
  const completed = requests.filter(r => ['COMPLETED','AUTO_RELEASED'].includes(r.status)).length

  return (
    <Page>
      <TopNav/>
      <div className="max-w-3xl mx-auto px-4 py-6 pb-28 space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Hola, {firstName} 👷</h1>
          <p className="text-sm text-slate-500 mt-0.5">Panel profesional SPEL</p>
        </div>

        {/* Pago asegurado alert */}
        {pendingApproval.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex gap-3">
            <AlertCircle size={17} className="text-amber-600 shrink-0 mt-0.5"/>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">Pago pendiente de confirmación</p>
              <p className="text-xs text-slate-600 mt-0.5">Tenés {pendingApproval.length} trabajo(s) esperando confirmación del cliente para liberar el pago.</p>
            </div>
            <button onClick={() => navigate('pro-requests')} className="text-xs font-medium text-brand-600 shrink-0">Ver</button>
          </div>
        )}

        {/* Availability + key metrics */}
        <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-brand-800">{pro.isAvailable ? 'Disponible para trabajar' : 'No disponible'}</p>
            <p className="text-xs text-brand-600 mt-0.5">{pro.isAvailable ? 'Los clientes pueden contactarte' : 'Activá para recibir solicitudes'}</p>
          </div>
          <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${pro.isAvailable ? 'bg-brand-500' : 'bg-slate-300'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${pro.isAvailable ? 'translate-x-7' : 'translate-x-1'}`}/>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Pendientes', value: pending,   color: 'text-blue-700',   bg: 'bg-blue-50'  },
            { label: 'En curso',   value: active,    color: 'text-amber-700',  bg: 'bg-amber-50' },
            { label: 'Completados',value: completed, color: 'text-brand-700',  bg: 'bg-brand-50' },
          ].map(m => (
            <div key={m.label} className={`${m.bg} rounded-xl p-3`}>
              <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Debut banner */}
        {pro.isDebutActive && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <Zap size={18} className="text-amber-600 fill-amber-500 shrink-0 mt-0.5"/>
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900 mb-1">Boost de debut activo · {pro.debutDaysLeft}d</p>
              <p className="text-xs text-amber-700 mb-2">Aparecés destacado en búsquedas. Completá tu perfil para mantener el boost.</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-amber-200 rounded-full h-1.5"><div className="bg-amber-500 h-full rounded-full" style={{width:'33%'}}/></div>
                <span className="text-xs font-medium text-amber-700">1/3 trabajos</span>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-slate-200 flex">
          {(['trabajos','finanzas','ecosistema'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex-1 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${activeTab===t ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              {t === 'trabajos' ? '📋 Trabajos' : t === 'finanzas' ? '💰 Finanzas' : '🌐 Ecosistema'}
            </button>
          ))}
        </div>

        {/* ── TAB: TRABAJOS ── */}
        {activeTab === 'trabajos' && (
          <>
            {/* Onboarding checklist */}
            <Card className="overflow-hidden">
              <div className="flex items-center gap-3 p-4 border-b border-slate-100">
                <div className="relative w-12 h-12 shrink-0">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="18" fill="none" stroke="#e2e8f0" strokeWidth="3"/>
                    <circle cx="24" cy="24" r="18" fill="none" stroke="#1a9e6e" strokeWidth="3"
                      strokeDasharray={`${(83/100)*113} 113`} strokeLinecap="round"/>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-900">83%</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Completá tu perfil</p>
                  <p className="text-xs text-slate-500">Perfiles completos reciben 3× más trabajos</p>
                </div>
                {pro.isDebutActive && <span className="ml-auto text-[10px] font-medium bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-1"><Zap size={8}/>Boost {pro.debutDaysLeft}d</span>}
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { label: 'Foto de perfil', done: false, cta: 'pro-profile-edit', desc: '4× más contactos con foto' },
                  { label: 'Descripción profesional', done: true },
                  { label: 'Identidad verificada (KYC)', done: true },
                  { label: 'Certificación técnica', done: true },
                  { label: 'Documentación subida', done: true },
                  { label: 'Primer trabajo completado', done: true },
                ].map((step, i) => (
                  <div key={i} onClick={step.cta ? () => navigate('pro-profile-edit' as any) : undefined}
                    className={`flex items-center gap-3 px-4 py-3 ${!step.done ? 'bg-brand-50/50 cursor-pointer' : ''}`}
                    style={!step.done ? {borderLeft:'2px solid #1a9e6e'} : {borderLeft:'2px solid transparent'}}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${step.done ? 'bg-brand-100' : 'border-2 border-brand-500'}`}>
                      {step.done && <CheckCircle size={12} className="text-brand-500"/>}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm ${step.done ? 'text-slate-400 line-through' : 'text-brand-800 font-medium'}`}>{step.label}</p>
                      {!step.done && step.desc && <p className="text-xs text-slate-500">{step.desc}</p>}
                    </div>
                    {!step.done && <ArrowRight size={13} className="text-brand-500 shrink-0"/>}
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent requests */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-slate-900">Solicitudes recientes</h2>
                <button onClick={() => navigate('pro-requests')} className="text-sm text-brand-600 flex items-center gap-1">Ver todas <ArrowRight size={13}/></button>
              </div>
              <div className="space-y-2.5">
                {requests.slice(0,3).map(req => {
                  const cfg = STATUS_CONFIG[req.status]
                  return (
                    <Card key={req.id} onClick={() => navigate('pro-request-detail', { reqId: req.id })} className="p-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold shrink-0">MG</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{req.title}</p>
                        <p className="text-xs text-slate-500">{cfg.sublabel ?? cfg.label}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <StatusBadge status={req.status}/>
                        {req.agreedAmount && (
                          <p className={`text-xs font-medium mt-1 flex items-center justify-end gap-1 ${req.paymentReleased ? 'text-brand-600' : 'text-amber-600'}`}>
                            {req.paymentReleased ? <Unlock size={10}/> : <Lock size={10}/>}
                            ${req.agreedAmount.toLocaleString('es-AR')}
                          </p>
                        )}
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* ── TAB: FINANZAS ── */}
        {activeTab === 'finanzas' && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900 rounded-xl p-4">
                <p className="text-xs text-slate-400 mb-1 flex items-center gap-1"><TrendingUp size={11}/>Total histórico</p>
                <p className="text-2xl font-bold text-white">${PRO_FINANCIALS.totalEarned.toLocaleString('es-AR')}</p>
                <p className="text-xs text-slate-500 mt-0.5">Neto cobrado</p>
              </div>
              <div className="bg-brand-600 rounded-xl p-4">
                <p className="text-xs text-brand-200 mb-1 flex items-center gap-1"><BarChart3 size={11}/>Este mes</p>
                <p className="text-2xl font-bold text-white">${PRO_FINANCIALS.monthEarned.toLocaleString('es-AR')}</p>
                <p className="text-xs text-brand-200 mt-0.5">Neto cobrado</p>
              </div>
            </div>

            {/* Escrow status */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 mb-2">
                  <Lock size={13} className="text-amber-600"/>
                  <p className="text-xs font-semibold text-amber-800">Fondos retenidos</p>
                </div>
                <p className="text-xl font-bold text-amber-700">${PRO_FINANCIALS.retained.toLocaleString('es-AR')}</p>
                <p className="text-[10px] text-amber-600 mt-0.5">{PRO_FINANCIALS.pendingJobs} trabajos pendientes</p>
              </div>
              <div className="bg-brand-50 border border-brand-200 rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 mb-2">
                  <Unlock size={13} className="text-brand-600"/>
                  <p className="text-xs font-semibold text-brand-800">Ya liberados</p>
                </div>
                <p className="text-xl font-bold text-brand-700">${PRO_FINANCIALS.released.toLocaleString('es-AR')}</p>
                <p className="text-[10px] text-brand-600 mt-0.5">{PRO_FINANCIALS.completedJobs} trabajos completados</p>
              </div>
            </div>

            {/* Commission info */}
            <Card className="p-4 bg-slate-50 border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign size={14} className="text-slate-500"/>
                <p className="text-sm font-semibold text-slate-800">Comisión SPEL · 12%</p>
              </div>
              <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                Por cada trabajo, SPEL retiene el <strong>12%</strong> como comisión de la plataforma. Esto cubre la verificación de identidad, el sistema de pagos protegidos, el seguro de accidentes y el soporte.
              </p>
              <div className="bg-white rounded-lg p-3 border border-slate-200">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Trabajo ejemplo</span>
                  <span className="font-medium">$10.000</span>
                </div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Comisión SPEL (12%)</span>
                  <span className="text-red-500">– $1.200</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-1 border-t border-slate-100">
                  <span>Neto para vos</span>
                  <span className="text-brand-600">$8.800</span>
                </div>
              </div>
            </Card>

            {/* Payment history */}
            <Card className="overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                <Clock size={13} className="text-slate-500"/>
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Historial de pagos</span>
              </div>
              {PAYMENT_HISTORY.map(p => (
                <div key={p.id} className="px-4 py-3 border-b border-slate-50 last:border-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{p.title}</p>
                      <p className="text-xs text-slate-500">{p.client} · {p.date}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-brand-600">${p.net.toLocaleString('es-AR')}</p>
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${p.status === 'released' ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700'}`}>
                        {p.status === 'released' ? '✓ Liberado' : '🔒 Retenido'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          </>
        )}

        {/* ── TAB: ECOSISTEMA ── */}
        {activeTab === 'ecosistema' && (
          <>
            <div className="bg-slate-900 rounded-xl p-4">
              <p className="text-sm font-semibold text-white mb-1">Ecosistema SPEL</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                SPEL integra más que un marketplace. Accedé a materiales, logística, seguros, herramientas y formación desde la misma plataforma.
              </p>
            </div>

            {ECOSYSTEM_MODULES.map(mod => (
              <Card key={mod.id} className={`p-4 ${mod.comingSoon ? 'opacity-70' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className="text-2xl shrink-0 mt-0.5">{mod.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-900">{mod.name}</p>
                      {mod.comingSoon
                        ? <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full font-medium">Próximamente</span>
                        : <span className="text-[10px] bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded-full font-medium">Disponible</span>
                      }
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mb-2">{mod.description}</p>
                    {mod.mockItems.length > 0 && (
                      <div className="bg-slate-50 rounded-lg p-2.5 mb-2 space-y-1">
                        {mod.mockItems.map(item => (
                          <div key={item.name} className="flex justify-between text-xs">
                            <span className="text-slate-600">{item.name} ×{item.qty}</span>
                            <span className="font-medium text-slate-800">${item.price.toLocaleString('es-AR')}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-xs pt-1 border-t border-slate-200 font-semibold">
                          <span>Total materiales</span>
                          <span className="text-brand-600">${mod.mockItems.reduce((s,i)=>s+i.price*i.qty,0).toLocaleString('es-AR')}</span>
                        </div>
                      </div>
                    )}
                    {!mod.comingSoon && (
                      <button className="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
                        {mod.cta} <ChevronRight size={11}/>
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}
      </div>
      <BottomNav/>
    </Page>
  )
}

// ─── Pro Profile Edit ─────────────────────────────────────────────────────────
export function ProProfileEditScreen() {
  const { back } = useApp()
  const [bio,   setBio]   = useState('Electricista con 10 años de experiencia en Santa Fe. Especializado en tableros, reparaciones urgentes e instalaciones nuevas. Trabajo garantizado con pago protegido.')
  const [rate,  setRate]  = useState('3500')
  const [saved, setSaved] = useState(false)

  function save() { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <Page>
      <TopNav showBack title="Editar perfil"/>
      <div className="max-w-2xl mx-auto px-4 py-6 pb-24 space-y-5">
        <Card className="p-5 flex items-center gap-4">
          <div className="w-16 h-16 bg-brand-100 text-brand-700 rounded-2xl flex items-center justify-center text-2xl font-bold">CR</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-900 mb-1">Foto de perfil</p>
            <p className="text-xs text-slate-500 mb-2">Los perfiles con foto reciben 4× más contactos</p>
            <button className="flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700">
              <Camera size={12}/> Subir foto
            </button>
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">Información básica</h2>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Descripción profesional</label>
            <textarea value={bio} onChange={e => setBio(e.target.value)} rows={4}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"/>
            <p className="text-xs text-slate-400">{bio.length}/500</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Ciudad</label>
              <input defaultValue="Santa Fe" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"/>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Tarifa debut (ARS/h)</label>
              <input value={rate} onChange={e => setRate(e.target.value)} type="number"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"/>
            </div>
          </div>
        </Card>

        <Button onClick={save} fullWidth size="lg" className={saved ? 'bg-brand-600' : ''}>
          {saved ? <><CheckCircle size={15}/> Guardado</> : 'Guardar cambios'}
        </Button>
      </div>
      <BottomNav/>
    </Page>
  )
}
