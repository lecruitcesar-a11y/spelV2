'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav } from '@/components/layout/TopNav'
import { Button, Page, Avatar } from '@/components/ui'
import { PROFESSIONALS } from '@/lib/mock-data'
import { Send, CheckCircle, Shield, ArrowRight } from 'lucide-react'

type Step = 'identity' | 'chat' | 'convert'

interface Msg { from: 'me' | 'pro'; text: string; time: string }

const AUTO_REPLIES = [
  'Hola! Recibí tu mensaje. ¿Cuál es la dirección del domicilio?',
  'Perfecto, puedo estar en unos 25 minutos. ¿Hay alguien en el lugar?',
  'Bien. Cuando llegue revisamos y te paso el presupuesto enseguida.',
]

export function UrgentChatScreen() {
  const { navigate } = useApp()
  const pro = PROFESSIONALS[0] // Carlos - always available

  const [step,     setStep]     = useState<Step>('identity')
  const [name,     setName]     = useState('')
  const [phone,    setPhone]    = useState('')
  const [need,     setNeed]     = useState('')
  const [text,     setText]     = useState('')
  const [messages, setMessages] = useState<Msg[]>([])
  const [replyIdx, setReplyIdx] = useState(0)
  const [error,    setError]    = useState('')

  function now() {
    return new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
  }

  function submitIdentity(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2)              { setError('Ingresá tu nombre'); return }
    if (phone.replace(/\D/g, '').length < 8) { setError('Teléfono inválido'); return }
    if (need.trim().length < 5)              { setError('Describí qué necesitás'); return }
    setError('')

    const t = now()
    const initial: Msg[] = [
      { from: 'me',  text: need.trim(), time: t },
    ]
    setMessages(initial)

    // Auto-reply after 900ms
    setTimeout(() => {
      setMessages(m => [...m, { from: 'pro', text: AUTO_REPLIES[0], time: now() }])
      setReplyIdx(1)
      setStep('chat')
    }, 900)
  }

  function sendMsg() {
    if (!text.trim()) return
    const t = now()
    setMessages(m => [...m, { from: 'me', text: text.trim(), time: t }])
    const sent = text
    setText('')

    if (replyIdx < AUTO_REPLIES.length) {
      setTimeout(() => {
        setMessages(m => [...m, { from: 'pro', text: AUTO_REPLIES[replyIdx], time: now() }])
        setReplyIdx(i => i + 1)
        if (replyIdx === AUTO_REPLIES.length - 1) {
          setTimeout(() => setStep('convert'), 1200)
        }
      }, 1100)
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg() }
  }

  // ── Identity step ──────────────────────────────────────────────────────────
  if (step === 'identity') {
    return (
      <Page>
        <TopNav showBack title="Contacto urgente" />
        <div className="max-w-lg mx-auto px-4 py-8">

          {/* Pro info */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 mb-6 shadow-card">
            <Avatar initials={pro.avatar} color={pro.avatarColor} size="md" isOnline />
            <div>
              <p className="text-sm font-semibold text-slate-900">{pro.name}</p>
              <p className="text-xs text-slate-500">{pro.categoryIcon} {pro.category} · disponible ahora</p>
            </div>
            <div className="ml-auto flex items-center gap-1 text-brand-600 text-xs font-medium">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
              Online
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 mb-6 text-xs text-red-800">
            <strong>Sin cuenta ni registro.</strong> Dejá tu nombre y teléfono para que el profesional te contacte.
            Podés crear tu cuenta completa después.
          </div>

          <form onSubmit={submitIdentity} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Tu nombre</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ana García"
                autoComplete="name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Celular</label>
              <input
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+54 9 341 123 4567"
                type="tel"
                autoComplete="tel"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">¿Qué necesitás?</label>
              <textarea
                value={need}
                onChange={e => setNeed(e.target.value)}
                placeholder="Ej: Tengo un corte de luz en el tablero, necesito ayuda urgente hoy por la tarde."
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <Button type="submit" variant="danger" fullWidth size="lg">
              Enviar urgencia <ArrowRight size={15} />
            </Button>
            <p className="text-xs text-slate-400 text-center">
              Al enviar aceptás los <span className="underline cursor-pointer">términos de uso</span> de SPEL
            </p>
          </form>
        </div>
      </Page>
    )
  }

  // ── Chat step ──────────────────────────────────────────────────────────────
  if (step === 'chat') {
    return (
      <Page className="flex flex-col h-screen">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
          <Avatar initials={pro.avatar} color={pro.avatarColor} size="sm" isOnline />
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">{pro.name}</p>
            <p className="text-xs text-brand-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" /> Respondiendo...
            </p>
          </div>
          <div className="text-xs text-slate-500 bg-amber-50 text-amber-700 px-2 py-1 rounded-full font-medium">
            Invitado
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 bg-slate-50 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
              {msg.from === 'pro' && (
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mb-1 ${pro.avatarColor}`}>
                  {pro.avatar}
                </div>
              )}
              <div className="flex flex-col gap-1" style={{ alignItems: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[75vw] sm:max-w-xs ${
                  msg.from === 'me'
                    ? 'bg-brand-500 text-white rounded-br-md'
                    : 'bg-white border border-slate-100 text-slate-800 rounded-bl-md shadow-sm'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-400 px-1">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Nudge to register */}
        <div className="bg-amber-50 border-t border-amber-200 px-4 py-2.5 flex items-center gap-2">
          <Shield size={13} className="text-amber-600 shrink-0" />
          <p className="text-xs text-amber-800 flex-1">
            Para pago protegido y seguimiento, <button onClick={() => navigate('auth-register')} className="font-semibold underline">creá tu cuenta</button>.
          </p>
        </div>

        {/* Input */}
        <div className="bg-white border-t border-slate-200 px-4 py-3 flex items-end gap-2">
          <div className="flex-1 bg-slate-100 rounded-2xl px-4 py-2 flex items-end">
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Escribí un mensaje..."
              rows={1}
              className="flex-1 bg-transparent text-sm text-slate-900 resize-none focus:outline-none placeholder:text-slate-400 max-h-24"
            />
          </div>
          <button
            onClick={sendMsg}
            disabled={!text.trim()}
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${text.trim() ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-400'}`}
          >
            <Send size={14} />
          </button>
        </div>
      </Page>
    )
  }

  // ── Conversion step ────────────────────────────────────────────────────────
  return (
    <Page>
      <TopNav showBack />
      <div className="max-w-md mx-auto px-4 py-12 text-center">
        <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} className="text-brand-500" />
        </div>
        <h1 className="text-xl font-semibold text-slate-900 mb-2">¡Contacto establecido!</h1>
        <p className="text-sm text-slate-500 mb-8 leading-relaxed">
          Carlos confirmó que puede ir. Para manejar el pago de forma segura y hacer seguimiento del trabajo, creá tu cuenta.
        </p>

        <div className="bg-slate-50 rounded-xl p-5 text-left mb-7 space-y-3">
          {[
            { icon: '🔒', title: 'Pago protegido', desc: 'Tu dinero queda en custodia hasta confirmar el trabajo' },
            { icon: '📍', title: 'Seguimiento en tiempo real', desc: 'Sabés dónde está el profesional en todo momento' },
            { icon: '⭐', title: 'Historial y reputación', desc: 'Tus calificaciones quedan guardadas para el futuro' },
          ].map(f => (
            <div key={f.title} className="flex gap-3">
              <span className="text-xl shrink-0">{f.icon}</span>
              <div>
                <p className="text-sm font-medium text-slate-900">{f.title}</p>
                <p className="text-xs text-slate-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <Button onClick={() => navigate('auth-register')} fullWidth size="lg">
          Crear cuenta gratis <ArrowRight size={15} />
        </Button>
        <button onClick={() => navigate('home')} className="mt-4 text-sm text-slate-400 hover:text-slate-600 transition-colors">
          Ahora no
        </button>
      </div>
    </Page>
  )
}
