'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav, BottomNav } from '@/components/layout/TopNav'
import { ProfessionalCard } from '@/components/features/ProfessionalCard'
import { Page } from '@/components/ui'
import { PROFESSIONALS, CATEGORIES } from '@/lib/mock-data'
import { Search, SlidersHorizontal, X, ArrowLeft, Map } from 'lucide-react'

// ─── Filter chip ─────────────────────────────────────────────────────────────
function FilterChip({
  label, active, onClick,
}: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
        active
          ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
          : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-600'
      }`}
    >
      {label}
    </button>
  )
}

// ─── Empty results ────────────────────────────────────────────────────────────
function NoResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-20 px-6">
      <div className="text-5xl mb-4">🔍</div>
      <p className="font-semibold text-slate-800 mb-1.5">Sin resultados</p>
      <p className="text-sm text-slate-500 mb-5">Probá con otros filtros o buscá un rubro diferente</p>
      <button
        onClick={onReset}
        className="text-sm font-medium text-brand-600 hover:text-brand-700 underline underline-offset-2"
      >
        Limpiar todos los filtros
      </button>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function SearchScreen() {
  const { navigate, back } = useApp()
  const [query,    setQuery]    = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [filters,  setFilters]  = useState<Set<string>>(new Set())

  const QUICK_FILTERS = [
    { key: 'available', label: 'Disponibles ahora' },
    { key: '4stars',    label: '4+ estrellas'       },
    { key: 'level3',    label: 'Certificados'        },
    { key: 'debut',     label: 'Con debut'           },
  ]

  function toggleFilter(key: string) {
    setFilters(f => {
      const n = new Set(f)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
  }

  function reset() {
    setQuery(''); setCategory(null); setFilters(new Set())
  }

  const results = PROFESSIONALS.filter(p => {
    if (category && p.categorySlug !== category) return false
    if (query) {
      const q = query.toLowerCase()
      if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q)) return false
    }
    if (filters.has('available') && !p.isAvailable)   return false
    if (filters.has('4stars')    && p.ratingAvg < 4)  return false
    if (filters.has('level3')    && p.validationLevel < 3) return false
    if (filters.has('debut')     && !p.isDebutActive) return false
    return true
  })

  const activeFilterCount = filters.size + (category ? 1 : 0) + (query ? 1 : 0)
  const selectedCategory  = CATEGORIES.find(c => c.slug === category)

  return (
    <Page>
      {/* Sticky search header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 space-y-2.5">
          {/* Search input row */}
          <div className="flex items-center gap-2">
            <button onClick={back} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors shrink-0">
              <ArrowLeft size={17} className="text-slate-600" />
            </button>
            <div className="flex-1 flex items-center gap-2.5 bg-slate-100 rounded-xl px-3.5 py-2.5">
              <Search size={15} className="text-slate-400 shrink-0" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Rubro, nombre o servicio..."
                className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                autoFocus
              />
              {query && (
                <button onClick={() => setQuery('')}>
                  <X size={14} className="text-slate-400 hover:text-slate-600" />
                </button>
              )}
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={reset}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-50 text-brand-600 text-xs font-semibold border border-brand-200 shrink-0"
              >
                <X size={11} /> {activeFilterCount}
              </button>
            )}
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-0.5">
            {QUICK_FILTERS.map(f => (
              <FilterChip
                key={f.key}
                label={f.label}
                active={filters.has(f.key)}
                onClick={() => toggleFilter(f.key)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-5 flex gap-6 pb-24">
        {/* Sidebar */}
        <aside className="hidden lg:block w-52 shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden sticky top-36">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Categorías</p>
            </div>
            <div className="p-2">
              <button
                onClick={() => setCategory(null)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !category ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Todos los rubros
              </button>
              {CATEGORIES.map(c => (
                <button
                  key={c.slug}
                  onClick={() => setCategory(category === c.slug ? null : c.slug)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2.5 transition-colors ${
                    category === c.slug
                      ? 'bg-brand-50 text-brand-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-base">{c.icon}</span>
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="text-[10px] text-slate-400 shrink-0">{c.count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Results header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-900">{results.length}</span> profesionales
                {selectedCategory && (
                  <span className="text-slate-500"> · {selectedCategory.name}</span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 bg-white hover:bg-slate-50 transition-all">
                <SlidersHorizontal size={12} /> Ordenar
              </button>
              <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 bg-white hover:bg-slate-50 transition-all">
                <Map size={12} /> Mapa
              </button>
            </div>
          </div>

          {results.length === 0 ? (
            <NoResults onReset={reset} />
          ) : (
            <div className="flex flex-col gap-3">
              {results.map(p => (
                <ProfessionalCard key={p.id} pro={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </Page>
  )
}
