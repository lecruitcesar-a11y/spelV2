'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav, BottomNav } from '@/components/layout/TopNav'
import { Button, Page, Avatar, Card } from '@/components/ui'
import { PROFESSIONALS } from '@/lib/mock-data'
import { Camera, Calendar, MapPin, X, CheckCircle } from 'lucide-react'

export function NewRequestScreen() {
  const { navigate, selectedProId, createRequest, role } = useApp()
  const [title,       setTitle]       = useState('')
  const [description, setDescription] = useState('')
  const [address,     setAddress]     = useState('')
  const [submitted,   setSubmitted]   = useState(false)

  const pro = PROFESSIONALS.find(p => p.id === selectedProId) ?? PROFESSIONALS[0]

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    const id = createRequest(pro.id, title.trim(), description.trim())
    setSubmitted(true)
    setTimeout(() => {
      navigate(role === 'professional' ? 'pro-request-detail' : 'request-detail', { reqId: id })
    }, 1600)
  }

  if (submitted) {
    return (
      <Page className="flex items-center justify-center min-h-screen">
        <div className="text-center px-6">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-brand-500" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900 mb-1">¡Solicitud enviada!</h2>
          <p className="text-sm text-slate-500">Redirigiendo al chat...</p>
        </div>
      </Page>
    )
  }

  return (
    <Page>
      <TopNav showBack title="Nueva solicitud" />
      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">

        {/* Professional card */}
        <Card className="p-4 flex items-center gap-3 mb-6">
          <Avatar initials={pro.avatar} color={pro.avatarColor} size="md" isOnline={pro.isAvailable} />
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">{pro.name}</p>
            <p className="text-xs text-slate-500">{pro.categoryIcon} {pro.category}</p>
          </div>
          <button onClick={() => navigate('search')} className="text-xs text-slate-400 hover:text-slate-600">
            Cambiar
          </button>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Título del trabajo <span className="text-red-500">*</span>
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Ej: Reparación pérdida de agua en cocina"
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Descripción <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describí el problema o trabajo. Cuándo empezó, qué materiales podrían necesitarse, si hay urgencia, acceso al lugar..."
              rows={5}
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
            />
            <p className="text-xs text-slate-400">Cuanto más detallada la descripción, mejor el presupuesto</p>
          </div>

          {/* Photos */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Fotos <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-brand-300 hover:bg-brand-50 transition-all"
              >
                <Camera size={20} className="text-slate-400" />
                <span className="text-xs text-slate-400">Agregar</span>
              </button>
            </div>
            <p className="text-xs text-slate-400">Las fotos ayudan al profesional a estimar el presupuesto</p>
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Dirección <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <div className="relative">
              <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Calle y número, barrio — Santa Fe"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
              />
            </div>
          </div>

          {/* Schedule */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Preferencia horaria <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <div className="relative">
              <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="datetime-local"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
              />
            </div>
          </div>

          {/* Escrow notice */}
          <div className="bg-brand-50 border border-brand-100 rounded-xl px-4 py-3.5 flex gap-2.5 items-start">
            <svg width="15" height="15" className="text-brand-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <p className="text-xs text-brand-800 leading-relaxed">
              El pago se realizará <strong>después de acordar el presupuesto</strong> con el profesional. Tu dinero queda retenido hasta que confirmás que el trabajo está bien hecho.
            </p>
          </div>

          <Button type="submit" fullWidth size="lg" disabled={!title.trim() || !description.trim()}>
            Enviar solicitud
          </Button>
        </form>
      </div>
      <BottomNav />
    </Page>
  )
}
