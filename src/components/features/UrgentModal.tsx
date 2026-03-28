'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button, Input, Textarea } from '@/components/ui'
import { X, ArrowRight, AlertCircle, CheckCircle, Shield } from 'lucide-react'
import type { Professional } from '@/lib/mock-data'

type Step = 'identity' | 'message' | 'sent'

export function UrgentModal({ pro, onClose }: { pro: Professional; onClose: ()=>void }) {
  const { navigate, createRequest } = useApp()
  const [step, setStep]       = useState<Step>('identity')
  const [name, setName]       = useState('')
  const [phone, setPhone]     = useState('')
  const [message, setMessage] = useState('')
  const [error, setError]     = useState('')

  function handleIdentity(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim().length < 2) { setError('Ingresá tu nombre'); return }
    if (phone.replace(/\D/g,'').length < 8) { setError('Teléfono inválido'); return }
    setError(''); setStep('message')
  }

  function handleMessage(e: React.FormEvent) {
    e.preventDefault()
    if (message.trim().length < 5) { setError('Describí qué necesitás'); return }
    // Simulate creating a request
    createRequest(pro.id, `Urgencia: ${message.slice(0,40)}`, message)
    setError(''); setStep('sent')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" style={{background:'rgba(0,0,0,0.6)'}}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-modal animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertCircle size={17} className="text-red-600"/>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Contacto urgente</p>
              <p className="text-xs text-slate-500">{pro.name} · {pro.categoryIcon} {pro.category}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors">
            <X size={15} className="text-slate-500"/>
          </button>
        </div>

        <div className="p-5">
          {/* Step 1 */}
          {step === 'identity' && (
            <form onSubmit={handleIdentity} className="space-y-4">
              <p className="text-sm text-slate-500 leading-relaxed">
                Solo necesitamos tu nombre y teléfono para que el profesional te contacte. Podés crear tu cuenta completa después.
              </p>
              <Input label="Tu nombre" value={name} onChange={e => setName(e.target.value)} placeholder="Ana García" autoComplete="name"/>
              <Input label="Celular" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+54 9 341 123 4567" autoComplete="tel"/>
              {error && <p className="text-xs text-red-600">{error}</p>}
              <Button type="submit" fullWidth size="lg" variant="danger">
                Continuar <ArrowRight size={15}/>
              </Button>
              <div className="flex items-center gap-1.5 justify-center">
                <Shield size={11} className="text-slate-400"/>
                <p className="text-xs text-slate-400">Tu número solo se usa para esta solicitud</p>
              </div>
            </form>
          )}

          {/* Step 2 */}
          {step === 'message' && (
            <form onSubmit={handleMessage} className="space-y-4">
              <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${pro.avatarColor}`}>{pro.avatar}</div>
                <div>
                  <p className="text-xs font-medium text-slate-900">{pro.name}</p>
                  <p className="text-[10px] text-slate-500">Disponible ahora · responde en ~10 min</p>
                </div>
              </div>
              <Textarea label="¿Qué necesitás?" value={message} onChange={e => setMessage(e.target.value)} rows={4}
                placeholder="Ej: Tengo un corte de luz en el tablero, necesito ayuda urgente hoy por la tarde."
              />
              {error && <p className="text-xs text-red-600">{error}</p>}
              <Button type="submit" fullWidth size="lg" variant="danger">
                Enviar urgencia <ArrowRight size={15}/>
              </Button>
              <p className="text-xs text-slate-400 text-center">Al enviar aceptás los términos de uso de SPEL</p>
            </form>
          )}

          {/* Step 3 */}
          {step === 'sent' && (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={28} className="text-brand-500"/>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">¡Contacto enviado!</h3>
              <p className="text-sm text-slate-500 mb-5">
                {pro.name} recibió tu solicitud y debería responder pronto al {phone}.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 text-left mb-5">
                <p className="text-xs font-semibold text-slate-800 mb-2">Creá tu cuenta para:</p>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li className="flex items-center gap-1.5"><CheckCircle size={10} className="text-brand-500 shrink-0"/> Pago protegido (dinero en custodia)</li>
                  <li className="flex items-center gap-1.5"><CheckCircle size={10} className="text-brand-500 shrink-0"/> Seguimiento del trabajo en tiempo real</li>
                  <li className="flex items-center gap-1.5"><CheckCircle size={10} className="text-brand-500 shrink-0"/> Historial y calificaciones</li>
                </ul>
              </div>
              <Button onClick={() => navigate('auth-register')} fullWidth size="lg">
                Crear cuenta completa
              </Button>
              <button onClick={onClose} className="mt-3 text-sm text-slate-400 hover:text-slate-600 transition-colors">
                Ahora no
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
