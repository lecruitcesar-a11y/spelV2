'use client'
import { useState, useRef, useEffect } from 'react'
import { useApp } from '@/contexts/AppContext'
import { TopNav, BottomNav } from '@/components/layout/TopNav'
import { Avatar, StatusBadge, Button, Page, Card, Stars } from '@/components/ui'
import { PROFESSIONALS, STATUS_CONFIG, REVIEW_TAGS } from '@/lib/mock-data'
import { Send, ImageIcon, CheckCheck, Clock, Shield, AlertTriangle, CheckCircle, MapPin, CalendarDays, X, Star } from 'lucide-react'

// ─── Chat bubble ─────────────────────────────────────────────────────────────
function Bubble({ msg, isOwn }: { msg: any; isOwn: boolean }) {
  if (msg.type === 'budget') {
    return (
      <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
        <div className="max-w-[80%] bg-brand-50 border-2 border-brand-200 rounded-2xl p-4">
          <p className="text-xs font-semibold text-brand-700 mb-1.5 flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            Presupuesto propuesto
          </p>
          <p className="text-2xl font-bold text-slate-900">${msg.budgetAmount.toLocaleString('es-AR')} <span className="text-sm font-normal text-slate-500">ARS</span></p>
          <p className="text-xs text-slate-500 mt-0.5">Incluye mano de obra + materiales estimados</p>
        </div>
      </div>
    )
  }
  return (
    <div className={`flex items-end gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
      {!isOwn && <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mb-1">P</div>}
      <div className={`max-w-[75%] flex flex-col gap-1 ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isOwn ? 'bg-brand-500 text-white rounded-br-md' : 'bg-white border border-slate-100 text-slate-800 rounded-bl-md shadow-sm'}`}>
          {msg.content}
        </div>
        <div className={`flex items-center gap-1 px-1 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-[10px] text-slate-400">{msg.time}</span>
          {isOwn && (msg.isRead ? <CheckCheck size={11} className="text-brand-400"/> : <Clock size={9} className="text-slate-300"/>)}
        </div>
      </div>
    </div>
  )
}

// ─── Escrow banner ────────────────────────────────────────────────────────────
function EscrowBanner({ hours, onApprove, onExtend }: { hours: number; onApprove: ()=>void; onExtend: ()=>void }) {
  const urgent = hours < 6
  return (
    <div className={`rounded-xl border p-4 ${urgent ? 'bg-orange-50 border-orange-200' : 'bg-amber-50 border-amber-200'}`}>
      <div className="flex items-center gap-2 mb-2">
        {urgent ? <AlertTriangle size={15} className="text-orange-600 shrink-0"/> : <Clock size={15} className="text-amber-600 shrink-0"/>}
        <p className="text-sm font-semibold text-slate-900">{urgent ? '¡Acción requerida!' : 'Trabajo listo para revisar'}</p>
      </div>
      <p className="text-xs text-slate-600 mb-3">
        {urgent
          ? `El pago se libera automáticamente en ${hours}h si no respondés.`
          : `Tenés ${hours}h para confirmar o reportar un problema.`}
      </p>
      <Button onClick={onApprove} fullWidth size="sm" className="mb-2">
        <CheckCircle size={13}/> Confirmar trabajo completado
      </Button>
      <button onClick={onExtend} className="w-full text-xs text-slate-500 hover:text-slate-700 py-1">
        Necesito más tiempo (+24hs)
      </button>
    </div>
  )
}

// ─── Review form ─────────────────────────────────────────────────────────────
function ReviewForm({ onSubmit }: { onSubmit: ()=>void }) {
  const [score, setScore]     = useState(0)
  const [hover, setHover]     = useState(0)
  const [tags,  setTags]      = useState<string[]>([])
  const [comment, setComment] = useState('')
  const labels = ['','Muy malo','Malo','Regular','Bueno','Excelente']

  function toggle(k: string) { setTags(t => t.includes(k) ? t.filter(x=>x!==k) : [...t,k]) }

  return (
    <div className="p-4 bg-white rounded-xl border border-slate-200">
      <p className="text-sm font-semibold text-slate-900 mb-4 text-center">¿Cómo fue el trabajo?</p>
      <div className="flex justify-center gap-1.5 mb-1.5">
        {[1,2,3,4,5].map(n => (
          <button key={n} onClick={() => setScore(n)} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}>
            <svg width="32" height="32" viewBox="0 0 24 24" style={{fill:n<=(hover||score)?'#f59e0b':'#e2e8f0',color:n<=(hover||score)?'#f59e0b':'#e2e8f0',transition:'all .1s'}}>
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
            </svg>
          </button>
        ))}
      </div>
      <p className="text-xs font-medium text-amber-700 text-center mb-4 min-h-[18px]">{labels[hover||score]}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {REVIEW_TAGS.map(({key,label}) => (
          <button key={key} onClick={() => toggle(key)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${tags.includes(key) ? 'bg-brand-50 text-brand-700 border-brand-300' : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300'}`}>
            {label}
          </button>
        ))}
      </div>
      <textarea value={comment} onChange={e => setComment(e.target.value)} rows={3} placeholder="Contá tu experiencia (opcional)..."
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 mb-3"
      />
      <Button onClick={onSubmit} fullWidth disabled={score === 0} size="sm">
        Enviar calificación
      </Button>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function RequestDetailScreen({ mode='client' }: { mode?: 'client'|'professional' }) {
  const { selectedReqId, requests, updateRequest, addMessage, navigate, role } = useApp()
  const [text, setText]         = useState('')
  const [showBudget, setShowBudget] = useState(false)
  const [budgetAmt, setBudgetAmt] = useState('8500')
  const [showReview, setShowReview] = useState(false)
  const [reviewDone, setReviewDone] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const req = requests.find(r => r.id === selectedReqId) ?? requests[0]
  const pro = PROFESSIONALS.find(p => p.id === req.professionalId) ?? PROFESSIONALS[0]
  const isClient = role !== 'professional'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [req.messages])

  function send() {
    if (!text.trim()) return
    addMessage(req.id, text.trim())
    setText('')
  }

  function sendBudget() {
    addMessage(req.id, `Presupuesto enviado: $${parseInt(budgetAmt).toLocaleString('es-AR')}`, 'budget', parseInt(budgetAmt))
    updateRequest(req.id, { agreedAmount: parseInt(budgetAmt) })
    setShowBudget(false)
  }

  function handleAction(action: string) {
    if (action === 'accept')   updateRequest(req.id, { status: 'ACCEPTED' })
    if (action === 'start')    updateRequest(req.id, { status: 'IN_PROGRESS' })
    if (action === 'finish') {
      updateRequest(req.id, { status: 'PENDING_APPROVAL', pendingApprovalAt: new Date().toISOString(), hoursUntilDeadline: 72 })
      addMessage(req.id, 'Terminé el trabajo. Podés revisarlo y confirmar cuando quieras.', 'text')
    }
    if (action === 'approve') {
      updateRequest(req.id, { status: 'COMPLETED', paymentReleased: true })
      setTimeout(() => setShowReview(true), 400)
    }
    if (action === 'extend') {
      updateRequest(req.id, { hoursUntilDeadline: (req.hoursUntilDeadline ?? 0) + 24 })
    }
  }

  // Action buttons by role + status
  const proActions: Record<string, { label: string; action: string }|null> = {
    REQUESTED:  { label: 'Aceptar solicitud', action: 'accept' },
    ACCEPTED:   { label: 'Iniciar trabajo', action: 'start' },
    IN_PROGRESS:{ label: 'Marcar como terminado', action: 'finish' },
    PENDING_APPROVAL: null, COMPLETED: null, AUTO_RELEASED: null, CANCELLED: null, DISPUTED: null,
  }
  const clientActions: Record<string, { label: string; action: string }|null> = {
    PENDING_APPROVAL: { label: 'Confirmar trabajo', action: 'approve' },
    REQUESTED: null, ACCEPTED: null, IN_PROGRESS: null,
    COMPLETED: null, AUTO_RELEASED: null, CANCELLED: null, DISPUTED: null,
  }
  const actionCfg = isClient ? clientActions[req.status] : proActions[req.status]

  return (
    <Page className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(isClient ? 'client-requests' : 'pro-requests')} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <Avatar initials={pro.avatar} color={pro.avatarColor} size="sm"/>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{isClient ? pro.name : 'Cliente'}</p>
          <p className="text-xs text-slate-500 truncate">{req.title}</p>
        </div>
        <StatusBadge status={req.status}/>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 bg-slate-50 space-y-3">
            {req.messages.length === 0 && (
              <div className="text-center text-sm text-slate-400 py-10">
                <p className="text-3xl mb-2">💬</p>
                Iniciá la conversación. Acordá el presupuesto antes de confirmar.
              </div>
            )}
            {req.messages.map(m => (
              <Bubble key={m.id} msg={m} isOwn={isClient ? m.senderId === 'client' : m.senderId === 'professional'}/>
            ))}
            <div ref={bottomRef}/>
          </div>

          {/* Budget propose overlay */}
          {showBudget && (
            <div className="px-4 py-3 bg-brand-50 border-t border-brand-200">
              <div className="flex items-center gap-2">
                <input type="number" value={budgetAmt} onChange={e => setBudgetAmt(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-brand-300 text-sm font-medium"
                  placeholder="Monto en ARS"
                />
                <button onClick={sendBudget} className="bg-brand-500 text-white px-3 py-2 rounded-lg text-sm font-medium">Enviar</button>
                <button onClick={() => setShowBudget(false)}><X size={15} className="text-slate-500"/></button>
              </div>
              <p className="text-xs text-brand-700 mt-1">El cliente verá el presupuesto en el chat y podrá aceptarlo.</p>
            </div>
          )}

          {/* Input */}
          {req.status !== 'COMPLETED' && req.status !== 'AUTO_RELEASED' && req.status !== 'CANCELLED' ? (
            <div className="px-4 py-3 bg-white border-t border-slate-200 flex items-end gap-2">
              {!isClient && (
                <button onClick={() => setShowBudget(!showBudget)} className="w-8 h-8 text-brand-500 flex items-center justify-center rounded-lg hover:bg-brand-50 shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </button>
              )}
              <div className="flex-1 bg-slate-100 rounded-2xl px-4 py-2 flex items-end gap-2">
                <textarea value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key==='Enter'&&!e.shiftKey) { e.preventDefault(); send() }}} rows={1}
                  placeholder="Escribí un mensaje..."
                  className="flex-1 bg-transparent text-sm text-slate-900 resize-none focus:outline-none max-h-24 placeholder:text-slate-400"
                />
              </div>
              <button onClick={send} disabled={!text.trim()} className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${text.trim() ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                <Send size={14}/>
              </button>
            </div>
          ) : (
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-400">
              {req.status === 'COMPLETED' ? '✓ Trabajo completado' : 'Conversación cerrada'}
            </div>
          )}
        </div>

        {/* Info sidebar */}
        <aside className="hidden lg:flex flex-col w-72 shrink-0 border-l border-slate-200 bg-white overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Escrow banner */}
            {req.status === 'PENDING_APPROVAL' && isClient && (
              <EscrowBanner
                hours={req.hoursUntilDeadline ?? 72}
                onApprove={() => handleAction('approve')}
                onExtend={() => handleAction('extend')}
              />
            )}
            {req.status === 'PENDING_APPROVAL' && !isClient && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
                <Clock size={13} className="text-amber-600 shrink-0 mt-0.5"/>
                <p className="text-xs text-amber-800">Esperando confirmación del cliente. El pago se libera automáticamente en {req.hoursUntilDeadline ?? 72}h.</p>
              </div>
            )}

            {/* Review form */}
            {showReview && !reviewDone && (
              <ReviewForm onSubmit={() => { setReviewDone(true); setShowReview(false) }}/>
            )}
            {reviewDone && (
              <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 text-center">
                <CheckCircle size={24} className="text-brand-500 mx-auto mb-2"/>
                <p className="text-sm font-medium text-brand-800">¡Gracias por tu calificación!</p>
              </div>
            )}

            {/* Action button */}
            {actionCfg && (
              <Button onClick={() => handleAction(actionCfg.action)} fullWidth>
                {actionCfg.label}
              </Button>
            )}

            {/* Details */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Detalles</p>
              <p className="text-sm font-semibold text-slate-900 mb-1">{req.title}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{req.description}</p>
            </div>

            {req.agreedAmount && (
              <div className="bg-slate-50 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Monto acordado</p>
                  <p className="text-base font-bold text-slate-900">${req.agreedAmount.toLocaleString('es-AR')} ARS</p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${req.paymentReleased ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700'}`}>
                  {req.paymentReleased ? 'Liberado' : 'En custodia'}
                </span>
              </div>
            )}

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Shield size={11} className="text-brand-500"/>
              Pago protegido por SPEL hasta confirmación
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile action bar */}
      <div className="lg:hidden">
        {req.status === 'PENDING_APPROVAL' && isClient && (
          <div className="p-4 border-t border-slate-200 bg-white">
            <EscrowBanner hours={req.hoursUntilDeadline ?? 72} onApprove={() => handleAction('approve')} onExtend={() => handleAction('extend')}/>
          </div>
        )}
        {actionCfg && (
          <div className="p-4 border-t border-slate-200 bg-white">
            <Button onClick={() => handleAction(actionCfg.action)} fullWidth>{actionCfg.label}</Button>
          </div>
        )}
      </div>
    </Page>
  )
}
