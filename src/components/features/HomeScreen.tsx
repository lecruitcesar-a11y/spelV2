'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav } from '@/components/layout/TopNav'
import { ProfessionalCard } from '@/components/features/ProfessionalCard'
import { Button, Page, ShieldIcon, Stars, Avatar } from '@/components/ui'
import { PROFESSIONALS, CATEGORIES, REVIEWS } from '@/lib/mock-data'
import {
  Search, MapPin, Shield, CreditCard, Star, ArrowRight,
  Zap, CheckCircle, ChevronRight
} from 'lucide-react'

// ─── Category pill ────────────────────────────────────────────────────────────
function CategoryPill({ icon, name, count, level, onClick }: {
  icon: string; name: string; count: number; level: number; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3.5 hover:border-brand-300 hover:bg-brand-50/40 hover:shadow-card transition-all text-left group w-full"
    >
      <span className="text-2xl shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 group-hover:text-brand-700 truncate">{name}</p>
        <p className="text-xs text-slate-400">{count} disponibles</p>
      </div>
      {level >= 3 && (
        <span className="text-[10px] font-medium bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded-full shrink-0">
          Certificado
        </span>
      )}
      <ChevronRight size={14} className="text-slate-300 group-hover:text-brand-400 shrink-0 transition-colors" />
    </button>
  )
}

// ─── Social proof strip ───────────────────────────────────────────────────────
function SocialProofStrip() {
  const sample = REVIEWS.slice(0, 2)
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {sample.map(r => (
        <div key={r.id} className="flex-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white shrink-0">
            {r.reviewerInitials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <Stars rating={r.score} size={10} />
              <span className="text-[10px] text-white/70">{r.reviewerName}</span>
            </div>
            <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">"{r.comment}"</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── How it works step ────────────────────────────────────────────────────────
function Step({ n, title, desc, icon }: { n: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-brand-50 border border-brand-100 rounded-xl flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <div className="text-xs font-bold text-brand-500 mb-0.5 uppercase tracking-wider">{n}</div>
          <h3 className="font-semibold text-slate-900 mb-1 text-sm">{title}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function HomeScreen() {
  const { navigate } = useApp()
  const [query, setQuery] = useState('')
  const featured = PROFESSIONALS.filter(p => p.isAvailable).slice(0, 3)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    navigate('search')
  }

  return (
    <Page>
      <TopNav />

      {/* ── Hero ── */}
      <section className="relative bg-slate-900 overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 pt-16 pb-14">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 bg-brand-500/15 text-brand-400 text-xs font-semibold px-4 py-1.5 rounded-full border border-brand-500/20">
              <ShieldIcon size={12} className="text-brand-400" />
              Lanzamiento en Santa Fe · Piloto 2026
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-white leading-[1.1] tracking-tight mb-5">
              Contratá con confianza.
              <span className="block text-brand-400 mt-1">Pagá con seguridad.</span>
            </h1>
            <p className="text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
              Profesionales verificados para servicios en tu hogar. Identidad comprobada, reputación real y pago protegido hasta confirmar el trabajo.
            </p>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-6">
            <div className="flex items-stretch bg-white rounded-xl overflow-hidden shadow-modal">
              <div className="flex items-center gap-3 flex-1 px-5">
                <Search size={17} className="text-slate-400 shrink-0" />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="¿Qué necesitás? Ej: plomero, electricista..."
                  className="flex-1 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none text-sm bg-transparent"
                />
              </div>
              <div className="border-l border-slate-100 flex items-center px-4 gap-2 shrink-0">
                <MapPin size={14} className="text-slate-400" />
                <span className="text-sm text-slate-400 hidden sm:block">Santa Fe</span>
              </div>
              <button type="submit" className="bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white px-7 font-semibold text-sm transition-colors">
                Buscar
              </button>
            </div>
          </form>

          {/* Trust indicators */}
          <div className="flex items-center justify-center flex-wrap gap-5 mb-10">
            {[
              { Icon: Shield,     label: 'Identidad verificada' },
              { Icon: CreditCard, label: 'Pago protegido (escrow)' },
              { Icon: Star,       label: 'Calificaciones reales' },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-slate-400">
                <Icon size={14} className="text-brand-400" />
                {label}
              </div>
            ))}
          </div>

          {/* Social proof */}
          <SocialProofStrip />
        </div>
      </section>

      {/* ── Urgency CTA ── */}
      <div className="bg-red-600">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white min-w-0">
            <Zap size={15} className="fill-white shrink-0" />
            <span className="text-sm font-medium truncate">¿Urgencia? Contactá sin registrarte.</span>
          </div>
          <button
            onClick={() => navigate('urgent-modal')}
            className="shrink-0 bg-white text-red-600 text-sm font-bold px-4 py-1.5 rounded-lg hover:bg-red-50 transition-colors whitespace-nowrap"
          >
            Contacto urgente →
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-24">
        {/* ── Categories ── */}
        <section className="mt-12">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Servicios</h2>
              <p className="text-sm text-slate-500 mt-0.5">Profesionales verificados en cada rubro</p>
            </div>
            <button
              onClick={() => navigate('search')}
              className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1 transition-colors"
            >
              Ver todos <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CATEGORIES.slice(0, 6).map(cat => (
              <CategoryPill
                key={cat.slug}
                icon={cat.icon}
                name={cat.name}
                count={cat.count}
                level={cat.level}
                onClick={() => navigate('search')}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3">
            {CATEGORIES.slice(6, 10).map(cat => (
              <button
                key={cat.slug}
                onClick={() => navigate('search')}
                className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center gap-2 hover:border-brand-200 hover:bg-brand-50/40 transition-all text-center group"
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-xs font-medium text-slate-700 group-hover:text-brand-700 leading-tight">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── Available now ── */}
        <section className="mt-14">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Disponibles ahora</h2>
              <p className="text-sm text-slate-500 mt-0.5">Listos para trabajar hoy en Santa Fe</p>
            </div>
            <button
              onClick={() => navigate('search')}
              className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              Ver todos <ArrowRight size={14} />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {featured.map(pro => (
              <ProfessionalCard key={pro.id} pro={pro} />
            ))}
          </div>

          <button
            onClick={() => navigate('search')}
            className="mt-4 w-full bg-white border border-slate-200 rounded-xl py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
          >
            Ver todos los profesionales <ArrowRight size={14} />
          </button>
        </section>

        {/* ── How it works ── */}
        <section className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Así funciona SPEL</h2>
            <p className="text-sm text-slate-500 mt-1.5">De la búsqueda al pago seguro, en una sola plataforma</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Step n="01" title="Buscá" desc="Encontrá profesionales verificados por rubro, calificación y disponibilidad real."
              icon={<Search size={17} className="text-brand-600" />}
            />
            <Step n="02" title="Contactá" desc="Describí tu necesidad y acordá el presupuesto por chat antes de pagar."
              icon={<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1a9e6e" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
            />
            <Step n="03" title="Pagá seguro" desc="Tu dinero queda retenido en custodia hasta confirmar que el trabajo está bien hecho."
              icon={<CreditCard size={17} className="text-brand-600" />}
            />
            <Step n="04" title="Calificá" desc="Tu opinión construye el sistema de reputación que protege a toda la comunidad."
              icon={<Star size={17} className="text-brand-600" />}
            />
          </div>
        </section>

        {/* ── Trust section ── */}
        <section className="mt-16">
          <div className="bg-slate-900 rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-brand-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ShieldIcon size={22} className="text-brand-400" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">SPEL no es un directorio</h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto mb-7 leading-relaxed">
              Es una infraestructura de confianza. Cada profesional tiene identidad verificada,
              antecedentes comprobados y un historial real de trabajos. Tu pago nunca llega
              al profesional antes de que confirmes el trabajo.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: 'Identidad verificada',   icon: '🪪' },
                { label: 'Pago en custodia',        icon: '🔒' },
                { label: 'Reviews verificadas',     icon: '⭐' },
                { label: 'Disputas resueltas',      icon: '🛡️' },
              ].map(({ label, icon }) => (
                <div key={label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/80">
                  <span>{icon}</span>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA bottom ── */}
        <section className="mt-12 text-center">
          <h2 className="text-xl font-semibold text-slate-900 mb-3">¿Sos profesional?</h2>
          <p className="text-sm text-slate-500 mb-6 max-w-xs mx-auto leading-relaxed">
            Registrá tu perfil, recibí solicitudes verificadas y cobrá con seguridad.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => navigate('auth-register')} size="lg">
              Registrarme como profesional
            </Button>
            <Button onClick={() => navigate('auth-login')} variant="secondary" size="lg">
              Ingresar
            </Button>
          </div>
        </section>
      </div>
    </Page>
  )
}
