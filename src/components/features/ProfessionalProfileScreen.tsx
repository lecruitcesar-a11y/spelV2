'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav, BottomNav } from '@/components/layout/TopNav'
import { Avatar, Badge, Stars, ValidationBadge, Card, Button, Page, BackButton, ShieldIcon } from '@/components/ui'
import { PROFESSIONALS, REVIEWS, VALIDATION_CONFIG, ACADEMY_COURSES, ECOSYSTEM_MODULES, PRO_FINANCIALS } from '@/lib/mock-data'
import { MapPin, Briefcase, Clock, Shield, Camera, ChevronRight, Zap, AlertCircle, Star, BookOpen, Award, TrendingUp, CheckCircle } from 'lucide-react'
import { UrgentModal } from './UrgentModal'

// ─── Stat chip ────────────────────────────────────────────────────────────────
function StatChip({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 bg-slate-800/60 rounded-xl px-4 py-2.5 min-w-[70px]">
      <span className="text-slate-300">{icon}</span>
      <span className="text-white font-bold text-sm">{value}</span>
      <span className="text-slate-400 text-[10px] text-center leading-tight">{label}</span>
    </div>
  )
}

// ─── Trust badge row ──────────────────────────────────────────────────────────
function TrustRow({ icon, label, sub }: { icon: React.ReactNode; label: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
      <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center shrink-0 text-brand-600">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        {sub && <p className="text-xs text-slate-500">{sub}</p>}
      </div>
      <div className="ml-auto">
        <div className="w-5 h-5 bg-brand-100 rounded-full flex items-center justify-center">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#1a9e6e" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      </div>
    </div>
  )
}

export function ProfessionalProfileScreen() {
  const { selectedProId, navigate, isLoggedIn, role, createRequest, back } = useApp()
  const [showUrgent, setShowUrgent] = useState(false)
  const [activeTab, setActiveTab]   = useState<'info'|'verify'|'academy'>('info')

  const pro     = PROFESSIONALS.find(p => p.id === selectedProId) ?? PROFESSIONALS[0]
  const reviews = REVIEWS.filter(r => r.professionalId === pro.id)
  const valCfg  = VALIDATION_CONFIG[pro.validationLevel]

  const TAG_LABELS: Record<string, string> = {
    puntual: 'Llegó a tiempo', prolijo: 'Trabajo prolijo', precio_justo: 'Precio justo',
    comunicativo: 'Buena comunicación', rapido: 'Resolvió rápido', recomendable: 'Lo recomiendo',
  }

  function handleHire() {
    if (!isLoggedIn) { navigate('auth-login'); return }
    const reqId = createRequest(pro.id, 'Solicitud de trabajo', 'Descripción del trabajo')
    navigate(role === 'client' ? 'request-detail' : 'pro-request-detail', { reqId })
  }

  return (
    <Page>
      <TopNav showBack title={pro.name}/>

      {/* ── Hero ── */}
      <div className="bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="flex gap-4 items-start mb-5">
            <Avatar initials={pro.avatar} color={pro.avatarColor} size="xl" isOnline={pro.isAvailable}/>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-white leading-tight">{pro.name}</h1>
                  <p className="text-slate-400 text-sm mt-0.5">{pro.categoryIcon} {pro.category}</p>
                </div>
                <div className="text-right">
                  {pro.debutRate && pro.isDebutActive ? (
                    <>
                      <p className="text-slate-500 text-xs line-through">${pro.hourlyRate.toLocaleString('es-AR')}</p>
                      <p className="text-red-400 text-xl font-bold">${pro.debutRate.toLocaleString('es-AR')}</p>
                    </>
                  ) : (
                    <p className="text-white text-xl font-bold">${pro.hourlyRate.toLocaleString('es-AR')}</p>
                  )}
                  <p className="text-slate-500 text-xs">/hora</p>
                </div>
              </div>

              {pro.totalReviews > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <Stars rating={pro.ratingAvg} size={12}/>
                  <span className="text-sm text-slate-300 font-medium">{pro.ratingAvg.toFixed(1)}</span>
                  <span className="text-slate-500 text-xs">({pro.totalReviews} reseñas verificadas)</span>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mt-3">
                <ValidationBadge level={pro.validationLevel}/>
                {pro.isDebutActive && pro.debutDaysLeft && (
                  <Badge className="bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    <Zap size={8} className="fill-amber-400"/> Debut · {pro.debutDaysLeft}d
                  </Badge>
                )}
                <Badge className="bg-brand-500/20 text-brand-400 border border-brand-500/30">
                  <Shield size={8}/> Seguro activo
                </Badge>
                <Badge className="bg-slate-700 text-slate-300">
                  <Clock size={8}/> ~18 min respuesta
                </Badge>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            <StatChip icon={<Briefcase size={13}/>}     value={`${pro.totalJobs}`}         label="trabajos"/>
            <StatChip icon={<Star size={13}/>}          value={`${(PRO_FINANCIALS.completionRate*100).toFixed(0)}%`} label="cumplimiento"/>
            <StatChip icon={<Clock size={13}/>}         value="~18 min"                    label="respuesta"/>
            <StatChip icon={<Shield size={13}/>}        value="Nivel 3"                    label="certificado"/>
            <StatChip icon={<Award size={13}/>}         value={`${pro.totalReviews}`}       label="reseñas"/>
          </div>
        </div>
      </div>

      {/* ── Escrow notice ── */}
      <div className="bg-brand-600 px-4 py-2.5 flex items-center gap-2">
        <Shield size={14} className="text-brand-200 shrink-0"/>
        <p className="text-xs text-brand-100 font-medium">
          Pago protegido SPEL · el dinero se libera <strong className="text-white">solo cuando confirmás</strong> el trabajo
        </p>
      </div>

      {/* ── Tabs ── */}
      <div className="sticky top-14 z-10 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto flex">
          {(['info','verify','academy'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === t ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}>
              {t === 'info' ? 'Perfil' : t === 'verify' ? '🛡️ Verificaciones' : '🎓 Academy'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">

        {/* ── TAB: INFO ── */}
        {activeTab === 'info' && (
          <>
            {pro.bio && (
              <Card className="p-4">
                <h2 className="text-sm font-semibold text-slate-900 mb-2">Sobre el profesional</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{pro.bio}</p>
                {pro.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pro.skills.map(s => <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{s}</span>)}
                  </div>
                )}
              </Card>
            )}

            {pro.portfolio.length > 0 && (
              <Card className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Camera size={14} className="text-slate-500"/>
                  <h2 className="text-sm font-semibold text-slate-900">Trabajos realizados</h2>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {pro.portfolio.map(item => (
                    <div key={item.id} className="aspect-square bg-slate-100 rounded-xl flex flex-col items-center justify-center gap-1.5">
                      <span className="text-3xl">{item.emoji}</span>
                      <span className="text-[10px] text-slate-500 text-center px-1 leading-tight">{item.caption}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {reviews.length > 0 && (
              <Card className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-slate-900">Calificaciones verificadas</h2>
                  <div className="flex items-center gap-1.5">
                    <Stars rating={pro.ratingAvg} size={11}/>
                    <span className="text-sm font-bold">{pro.ratingAvg.toFixed(1)}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {reviews.map(r => (
                    <div key={r.id} className="flex gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">{r.reviewerInitials}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{r.reviewerName}</span>
                          <Stars rating={r.score} size={10}/>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-1.5">
                          {r.tags.map(t => <span key={t} className="text-[10px] bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded-full">{TAG_LABELS[t]??t}</span>)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{r.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </>
        )}

        {/* ── TAB: VERIFICACIONES ── */}
        {activeTab === 'verify' && (
          <>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Shield size={15} className="text-brand-500"/>
                <h2 className="text-sm font-semibold text-slate-900">Sistema de validación SPEL</h2>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Cada profesional pasa por un proceso de verificación proporcional al riesgo del servicio. Carlos tiene <strong>Nivel {pro.validationLevel} — {valCfg.label}</strong>.
              </p>

              <TrustRow
                icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M16 2v20M8 2v20"/></svg>}
                label="DNI verificado (frente y dorso)"
                sub="Identidad real comprobada contra base de datos"
              />
              <TrustRow
                icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>}
                label="Antecedentes penales sin registros"
                sub="Verificado por SPEL al registrarse"
              />
              {pro.validationLevel >= 2 && (
                <TrustRow
                  icon={<Camera size={14}/>}
                  label="Portfolio de trabajos comprobado"
                  sub="Fotos de trabajos reales verificadas"
                />
              )}
              {pro.validationLevel >= 3 && (
                <TrustRow
                  icon={<Award size={14}/>}
                  label="Certificación técnica oficial"
                  sub="Certificados de formación técnica habilitante"
                />
              )}
              {pro.validationLevel >= 3 && (
                <TrustRow
                  icon={<Shield size={14}/>}
                  label="Seguro de accidentes personales activo"
                  sub="Cobertura automática en cada jornada de trabajo"
                />
              )}
              {pro.validationLevel >= 4 && (
                <TrustRow
                  icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}
                  label="Matrícula oficial vigente"
                  sub="Habilitación legal regulada por el Estado"
                />
              )}
            </Card>

            <Card className="p-4 bg-brand-50 border-brand-200">
              <div className="flex items-start gap-3">
                <Shield size={18} className="text-brand-600 shrink-0 mt-0.5"/>
                <div>
                  <p className="text-sm font-semibold text-brand-800 mb-1">Pago protegido garantizado</p>
                  <p className="text-xs text-brand-700 leading-relaxed">
                    Independientemente del nivel del profesional, <strong>tu pago siempre queda retenido en SPEL</strong>. Solo se libera cuando vos confirmás que el trabajo terminó bien.
                    {valCfg.guarantee && ` ${valCfg.guarantee}`}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Estadísticas de confianza</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Cumplimiento', value: '96%',  color: 'text-brand-600' },
                  { label: 'Sin disputas',  value: '100%', color: 'text-brand-600' },
                  { label: 'Satisfacción', value: '4.9★', color: 'text-amber-600' },
                ].map(s => (
                  <div key={s.label} className="bg-slate-50 rounded-lg p-3 text-center">
                    <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {/* ── TAB: ACADEMY ── */}
        {activeTab === 'academy' && (
          <>
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-4 flex items-start gap-3">
              <BookOpen size={22} className="text-brand-400 shrink-0 mt-0.5"/>
              <div>
                <p className="text-sm font-semibold text-white mb-1">SPEL Academy</p>
                <p className="text-xs text-slate-400 leading-relaxed">Los profesionales verificados con mayor reputación pueden dictar cursos técnicos. Aprendé de quienes trabajan todos los días.</p>
              </div>
            </div>

            {/* Cursos del profesional o generales */}
            {ACADEMY_COURSES.slice(0, 2).map(c => (
              <Card key={c.id} className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 leading-snug">{c.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">por {c.instructor} · {c.duration} · {c.level}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {c.price === 0
                      ? <span className="text-sm font-bold text-brand-600">Gratis</span>
                      : <span className="text-sm font-bold text-slate-900">${c.price.toLocaleString('es-AR')}</span>
                    }
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Star size={10} className="text-amber-400 fill-amber-400"/>{c.rating}</span>
                  <span>{c.enrolled} inscriptos</span>
                  <button className="ml-auto text-brand-600 font-medium hover:underline">Ver curso →</button>
                </div>
              </Card>
            ))}

            <button className="w-full text-sm text-slate-500 hover:text-brand-600 py-2 transition-colors">
              Ver todos los cursos en SPEL Academy →
            </button>
          </>
        )}
      </div>

      {/* ── CTA footer ── */}
      <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 space-y-2 max-w-3xl mx-auto">
        {!isLoggedIn ? (
          <>
            <Button onClick={() => setShowUrgent(true)} variant="danger" fullWidth>
              <AlertCircle size={15}/> Contacto urgente · sin cuenta
            </Button>
            <Button onClick={() => navigate('auth-register')} fullWidth size="lg">
              <ChevronRight size={16}/> Iniciar trabajo protegido
            </Button>
          </>
        ) : (
          <Button onClick={handleHire} fullWidth size="lg">
            <ChevronRight size={16}/> Iniciar trabajo protegido
          </Button>
        )}
        <p className="text-xs text-slate-400 text-center flex items-center justify-center gap-1">
          <Shield size={10} className="text-brand-500"/>
          Tu pago queda retenido hasta que confirmás el trabajo
        </p>
      </div>

      {showUrgent && <UrgentModal pro={pro} onClose={() => setShowUrgent(false)}/>}
      <BottomNav/>
    </Page>
  )
}
