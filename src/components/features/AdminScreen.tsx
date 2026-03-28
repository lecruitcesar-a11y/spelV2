'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav } from '@/components/layout/TopNav'
import { Avatar, StatusBadge, Button, Card, Page, Badge } from '@/components/ui'
import { PROFESSIONALS, PRO_FINANCIALS, PAYMENT_HISTORY } from '@/lib/mock-data'
import {
  Shield, CheckCircle, XCircle, Clock, Users,
  TrendingUp, AlertTriangle, Eye, DollarSign,
  Lock, Unlock, BarChart3, Activity
} from 'lucide-react'

interface PendingPro {
  id: string; name: string; avatar: string; color: string
  category: string; icon: string; city: string
  submittedAt: string; docs: string[]; level: number
  status: 'pending' | 'approved' | 'rejected'
}

const PENDING: PendingPro[] = [
  { id: 'pp1', name: 'Diego Ramírez',  avatar: 'DR', color: 'bg-teal-100 text-teal-700',    category: 'Gasista',      icon: '🔥', city: 'Santa Fe', level: 4, submittedAt: '2026-03-26', docs: ['DNI frente','DNI dorso','Selfie biométrica','Matrícula Nac.','Seguro RC'], status: 'pending' },
  { id: 'pp2', name: 'Valeria Suárez', avatar: 'VS', color: 'bg-pink-100 text-pink-700',    category: 'Electricista', icon: '⚡', city: 'Rosario',   level: 3, submittedAt: '2026-03-25', docs: ['DNI frente','DNI dorso','Selfie biométrica','Certificado técnico'], status: 'pending' },
  { id: 'pp3', name: 'Tomás Irigoyen', avatar: 'TI', color: 'bg-purple-100 text-purple-700', category: 'Plomero',     icon: '🔧', city: 'Santa Fe', level: 1, submittedAt: '2026-03-24', docs: ['DNI frente','DNI dorso','Selfie biométrica'], status: 'pending' },
]

// Trabajos activos mock para el admin
const ACTIVE_WORKS = [
  { id: 'aw1', title: 'Reparación tablero eléctrico', client: 'María García',  pro: 'Carlos Rodríguez', amount: 8500,  status: 'PENDING_APPROVAL', hoursLeft: 42 },
  { id: 'aw2', title: 'Pérdida de agua en cocina',    client: 'Carmen Torres', pro: 'Roberto Gómez',    amount: 6000,  status: 'IN_PROGRESS',      hoursLeft: null },
  { id: 'aw3', title: 'Cableado oficina comercial',   client: 'Juan Pérez',    pro: 'Carlos Rodríguez', amount: 18000, status: 'COMPLETED',        hoursLeft: null },
]

export function AdminScreen() {
  const { navigate } = useApp()
  const [pending,     setPending]     = useState<PendingPro[]>(PENDING)
  const [selected,    setSelected]    = useState<PendingPro | null>(null)
  const [activeTab,   setActiveTab]   = useState<'overview'|'validaciones'|'trabajos'|'finanzas'>('overview')

  function approve(id: string) { setPending(p => p.map(x => x.id === id ? { ...x, status: 'approved' } : x)); setSelected(null) }
  function reject(id: string)  { setPending(p => p.map(x => x.id === id ? { ...x, status: 'rejected' } : x)); setSelected(null) }

  const pendingCount   = pending.filter(p => p.status === 'pending').length
  const approvedToday  = pending.filter(p => p.status === 'approved').length
  const totalEscrow    = ACTIVE_WORKS.filter(w => ['IN_PROGRESS','PENDING_APPROVAL'].includes(w.status)).reduce((s,w) => s+w.amount, 0)
  const pendingRelease = ACTIVE_WORKS.filter(w => w.status === 'PENDING_APPROVAL').length

  return (
    <Page>
      {/* Admin header */}
      <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-3">
          <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <Shield size={14} className="text-white"/>
          </div>
          <span className="font-bold text-white text-base">SPEL Admin</span>
          <span className="ml-2 text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
            Panel de control operativo
          </span>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-xs text-slate-400">admin@spel.ar</span>
            <button onClick={() => navigate('home')} className="text-xs text-slate-400 hover:text-white transition-colors">← Volver al sitio</button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">

        {/* KPI strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Profesionales activos', value: PROFESSIONALS.length, Icon: Users,        color: 'text-brand-600', bg: 'bg-brand-50'  },
            { label: 'Pendientes validación', value: pendingCount,          Icon: Clock,        color: 'text-amber-600', bg: 'bg-amber-50'  },
            { label: 'En custodia ahora',     value: `$${totalEscrow.toLocaleString('es-AR')}`, Icon: Lock, color: 'text-brand-600', bg: 'bg-brand-50' },
            { label: 'Pendientes de liberar', value: pendingRelease,         Icon: AlertTriangle,color: 'text-orange-600',bg: 'bg-orange-50' },
          ].map(({ label, value, Icon, color, bg }) => (
            <div key={label} className={`${bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">{label}</p>
                <Icon size={15} className={color}/>
              </div>
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 flex mb-6">
          {(['overview','validaciones','trabajos','finanzas'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px capitalize ${activeTab===t ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              {t === 'overview' ? 'Resumen' : t === 'validaciones' ? `Validaciones${pendingCount>0?` (${pendingCount})`:''}` : t === 'trabajos' ? 'Control de trabajos' : 'Finanzas'}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-4 lg:col-span-2">
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                <Activity size={16} className="text-brand-500"/> Actividad reciente
              </h2>
              <div className="space-y-3">
                {[
                  { icon: '✅', text: 'Trabajo completado · María García confirmó $8.500', time: 'hace 2h',   color: 'bg-brand-50' },
                  { icon: '🔒', text: 'Pago retenido · $6.000 en custodia para Roberto Gómez', time: 'hace 5h', color: 'bg-amber-50' },
                  { icon: '👤', text: 'Nuevo profesional solicitó verificación · Diego Ramírez', time: 'hace 8h', color: 'bg-blue-50' },
                  { icon: '💰', text: 'Comisión registrada · $1.440 de trabajo completado', time: 'ayer',      color: 'bg-brand-50' },
                  { icon: '⭐', text: 'Nueva calificación 5★ para Carlos Rodríguez', time: 'ayer',            color: 'bg-amber-50' },
                ].map((a, i) => (
                  <div key={i} className={`${a.color} rounded-lg px-3 py-2.5 flex items-center gap-3`}>
                    <span>{a.icon}</span>
                    <p className="text-sm text-slate-700 flex-1">{a.text}</p>
                    <span className="text-xs text-slate-400 shrink-0">{a.time}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-4">
              <Card className="p-4">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2"><DollarSign size={14} className="text-brand-500"/>Finanzas del día</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Volumen transaccional', value: '$32.500', sub: 'trabajos completados hoy' },
                    { label: 'Comisiones SPEL (12%)', value: '$3.900',  sub: 'ingreso de la plataforma' },
                    { label: 'En custodia total',      value: `$${totalEscrow.toLocaleString('es-AR')}`, sub: 'fondos activos retenidos' },
                  ].map(f => (
                    <div key={f.label} className="flex justify-between items-start py-2 border-b border-slate-100 last:border-0">
                      <div><p className="text-xs font-medium text-slate-700">{f.label}</p><p className="text-[10px] text-slate-400">{f.sub}</p></div>
                      <span className="text-sm font-bold text-brand-600">{f.value}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="text-sm font-semibold mb-3">Profesionales activos</h3>
                <div className="space-y-2">
                  {PROFESSIONALS.slice(0,3).map(pro => (
                    <div key={pro.id} className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${pro.avatarColor}`}>{pro.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{pro.name}</p>
                        <p className="text-[10px] text-slate-400">Niv. {pro.validationLevel} · {pro.totalJobs} trabajos</p>
                      </div>
                      <span className={`w-2 h-2 rounded-full shrink-0 ${pro.isAvailable ? 'bg-brand-500' : 'bg-slate-300'}`}/>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ── VALIDACIONES ── */}
        {activeTab === 'validaciones' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
                Solicitudes pendientes
                {pendingCount > 0 && <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">{pendingCount}</span>}
              </h2>
              <div className="space-y-3">
                {pending.map(pro => (
                  <Card key={pro.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 ${pro.color}`}>{pro.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold">{pro.name}</p>
                            <p className="text-xs text-slate-500">{pro.icon} {pro.category} · {pro.city} · Nivel {pro.level}</p>
                          </div>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
                            pro.status === 'approved' ? 'bg-green-100 text-green-700' :
                            pro.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {pro.status === 'approved' ? '✓ Aprobado' : pro.status === 'rejected' ? '✗ Rechazado' : 'Pendiente'}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {pro.docs.map(d => (
                            <span key={d} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle size={8} className="text-brand-500"/> {d}
                            </span>
                          ))}
                        </div>
                        {pro.status === 'pending' && (
                          <div className="flex gap-2 mt-3">
                            <Button onClick={() => approve(pro.id)} size="sm" className="flex-1">
                              <CheckCircle size={12}/> Aprobar
                            </Button>
                            <Button onClick={() => reject(pro.id)} variant="secondary" size="sm" className="flex-1 text-red-600 border-red-200 hover:bg-red-50">
                              <XCircle size={12}/> Rechazar
                            </Button>
                            <Button onClick={() => setSelected(pro)} variant="ghost" size="sm">
                              <Eye size={12}/>
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-base font-semibold mb-4">Profesionales verificados</h2>
              <div className="space-y-2">
                {PROFESSIONALS.map(pro => (
                  <Card key={pro.id} className="p-3.5 flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${pro.avatarColor}`}>{pro.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{pro.name}</p>
                      <p className="text-xs text-slate-500">{pro.categoryIcon} {pro.category} · Niv. {pro.validationLevel}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-700">{pro.ratingAvg > 0 ? `★ ${pro.ratingAvg}` : 'Sin reviews'}</p>
                      <p className="text-[10px] text-slate-400">{pro.totalJobs} trabajos</p>
                    </div>
                    {pro.isDebutActive && <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">Debut</span>}
                    <span className={`w-2 h-2 rounded-full shrink-0 ${pro.isAvailable ? 'bg-brand-500' : 'bg-slate-300'}`}/>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TRABAJOS ── */}
        {activeTab === 'trabajos' && (
          <div>
            <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
              Control de trabajos activos
              <span className="text-xs font-normal text-slate-500">· {ACTIVE_WORKS.length} en sistema</span>
            </h2>
            <div className="space-y-3">
              {ACTIVE_WORKS.map(w => (
                <Card key={w.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <p className="text-sm font-semibold">{w.title}</p>
                        <StatusBadge status={w.status as any}/>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">Cliente: {w.client} · Profesional: {w.pro}</p>
                      <div className="flex items-center gap-4 flex-wrap">
                        <span className={`text-sm font-bold flex items-center gap-1 ${w.status === 'COMPLETED' ? 'text-brand-600' : 'text-amber-600'}`}>
                          {w.status === 'COMPLETED' ? <Unlock size={13}/> : <Lock size={13}/>}
                          ${w.amount.toLocaleString('es-AR')}
                        </span>
                        <span className="text-xs text-slate-500">Comisión: ${Math.round(w.amount * 0.12).toLocaleString('es-AR')} (12%)</span>
                        {w.hoursLeft && <span className="text-xs text-orange-600 font-medium">⏱ {w.hoursLeft}h para auto-liberación</span>}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ── FINANZAS ── */}
        {activeTab === 'finanzas' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Card className="p-4 bg-slate-900 border-0">
                <p className="text-xs text-slate-400 mb-3">Volumen total procesado</p>
                <p className="text-3xl font-bold text-white">$148.500</p>
                <p className="text-xs text-slate-500 mt-1">últimos 30 días</p>
              </Card>
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4">
                  <p className="text-xs text-slate-500 mb-1">Comisiones SPEL</p>
                  <p className="text-xl font-bold text-brand-600">$17.820</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">12% del volumen</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-slate-500 mb-1">En custodia</p>
                  <p className="text-xl font-bold text-amber-600">${totalEscrow.toLocaleString('es-AR')}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">actualmente retenido</p>
                </Card>
              </div>
            </div>
            <Card className="p-4">
              <h3 className="text-sm font-semibold mb-3">Últimos pagos procesados</h3>
              <div className="space-y-2.5">
                {PAYMENT_HISTORY.slice(0,4).map(p => (
                  <div key={p.id} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{p.title}</p>
                      <p className="text-[10px] text-slate-400">{p.client} · {p.date}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-slate-800">${p.total.toLocaleString('es-AR')}</p>
                      <p className="text-[10px] text-brand-600">+${p.commission.toLocaleString('es-AR')} SPEL</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Review modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:'rgba(0,0,0,0.6)'}}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-modal p-6">
            <h3 className="text-base font-semibold mb-4">Revisar: {selected.name}</h3>
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${selected.color}`}>{selected.avatar}</div>
              <div>
                <p className="font-semibold">{selected.name}</p>
                <p className="text-sm text-slate-500">{selected.icon} {selected.category} · {selected.city} · Nivel {selected.level}</p>
              </div>
            </div>
            <div className="mb-5">
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Documentos presentados</p>
              <div className="space-y-1.5">
                {selected.docs.map(d => (
                  <div key={d} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={13} className="text-brand-500 shrink-0"/>
                    <span>{d}</span>
                    <span className="ml-auto text-[10px] bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded-full">Verificado</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => approve(selected.id)} fullWidth><CheckCircle size={14}/> Aprobar y activar</Button>
              <Button onClick={() => reject(selected.id)} variant="secondary" fullWidth className="text-red-600 border-red-200"><XCircle size={14}/> Rechazar</Button>
            </div>
            <button onClick={() => setSelected(null)} className="w-full text-xs text-slate-400 hover:text-slate-600 mt-3">Cancelar</button>
          </div>
        </div>
      )}
    </Page>
  )
}
