'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button, Input, Page, ShieldIcon } from '@/components/ui'
import { Eye, EyeOff, ArrowRight, Phone, Mail, User, Briefcase, CheckCircle } from 'lucide-react'

export function LoginScreen() {
  const { navigate, login } = useApp()
  const [mode, setMode]     = useState<'phone'|'email'>('phone')
  const [val,  setVal]      = useState('')
  const [pass, setPass]     = useState('')
  const [show, setShow]     = useState(false)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    // Demo: detect role by value
    const isProEmail = val.includes('pro') || val === 'carlos'
    login(isProEmail ? 'professional' : 'client', isProEmail ? 'Carlos Rodríguez' : 'María García')
  }

  return (
    <Page className="flex">
      {/* Brand panel */}
      <div className="hidden lg:flex w-[440px] shrink-0 bg-slate-900 flex-col justify-between p-12">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
            <ShieldIcon size={16} className="text-white"/>
          </div>
          <span className="text-xl font-bold text-white">SPEL</span>
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-white leading-snug mb-4">
            La infraestructura de confianza para servicios físicos.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">Profesionales verificados, pagos protegidos y reputación real.</p>
          <div className="grid grid-cols-3 gap-6">
            {[['500+','Profesionales'],['4.8★','Rating promedio'],['100%','Pago seguro']].map(([n,l]) => (
              <div key={l}><p className="text-xl font-bold text-white">{n}</p><p className="text-xs text-slate-500 mt-0.5">{l}</p></div>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-600">© 2026 SPEL · Santa Fe, Argentina</p>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
              <ShieldIcon size={14} className="text-white"/>
            </div>
            <span className="text-lg font-bold text-slate-900">SPEL</span>
          </div>

          <h1 className="text-2xl font-semibold text-slate-900 mb-1">Bienvenido</h1>
          <p className="text-sm text-slate-500 mb-7">Ingresá a tu cuenta para continuar</p>

          {/* Mode toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-5">
            {(['phone','email'] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${mode===m ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}>
                {m==='phone' ? <Phone size={13}/> : <Mail size={13}/>}
                {m==='phone' ? 'Celular' : 'Email'}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label={mode === 'phone' ? 'Celular' : 'Email'}
              type={mode === 'phone' ? 'tel' : 'email'}
              value={val} onChange={e => setVal(e.target.value)}
              placeholder={mode === 'phone' ? '+54 9 341 123 4567' : 'tu@email.com'}
            />
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Contraseña</label>
              <div className="relative">
                <input
                  type={show ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)}
                  placeholder="Tu contraseña"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
                />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {show ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 text-xs text-amber-800">
              <strong>Demo:</strong> Escribí "pro" o "carlos" para ingresar como profesional. Cualquier otro valor entra como cliente.
            </div>

            <Button type="submit" fullWidth size="lg">
              Ingresar <ArrowRight size={15}/>
            </Button>
          </form>

          <p className="text-sm text-center text-slate-500 mt-6">
            ¿No tenés cuenta?{' '}
            <button onClick={() => navigate('auth-register')} className="font-semibold text-brand-600 hover:text-brand-700">Registrarse gratis</button>
          </p>
        </div>
      </div>
    </Page>
  )
}

export function RegisterScreen() {
  const { navigate, login } = useApp()
  const [step, setStep] = useState<1|2|3>(1)
  const [role, setRole] = useState<'client'|'professional'>('client')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  function handleNext(e: React.FormEvent) {
    e.preventDefault()
    if (step === 1) { setStep(2); return }
    if (step === 2) {
      if (role === 'professional') { setStep(3); return }
      login('client', name || 'María García')
    }
    if (step === 3) {
      login('professional', name || 'Carlos Rodríguez')
    }
  }

  return (
    <Page className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md">
        {/* Logo + step indicator */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <ShieldIcon size={16} className="text-white"/>
            </div>
            <span className="text-lg font-bold text-slate-900">SPEL</span>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1,2,3].slice(0, role === 'professional' ? 3 : 2).map(n => (
              <div key={n} className="flex items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${n < step ? 'bg-brand-500 text-white' : n === step ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {n < step ? <CheckCircle size={12}/> : n}
                </div>
                {n < (role === 'professional' ? 3 : 2) && <div className={`w-6 h-0.5 mx-1 ${n < step ? 'bg-brand-500' : 'bg-slate-200'}`}/>}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
          <form onSubmit={handleNext} className="space-y-5">
            {step === 1 && (
              <>
                <h1 className="text-xl font-semibold text-slate-900 mb-4">¿Cómo vas a usar SPEL?</h1>
                {[
                  { v:'client',       Icon:User,      title:'Soy cliente',      desc:'Necesito contratar profesionales' },
                  { v:'professional', Icon:Briefcase, title:'Soy profesional',  desc:'Ofrezco servicios y busco clientes' },
                ].map(({ v, Icon, title, desc }) => (
                  <button key={v} type="button" onClick={() => setRole(v as 'client'|'professional')}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${role===v ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${role===v ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <Icon size={18}/>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                    </div>
                    {role===v && <CheckCircle size={16} className="text-brand-500 shrink-0 ml-auto mt-0.5"/>}
                  </button>
                ))}
                <Button type="submit" fullWidth size="lg">Continuar <ArrowRight size={15}/></Button>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="text-xl font-semibold text-slate-900 mb-4">Tus datos</h1>
                <Input label="Nombre completo" value={name} onChange={e => setName(e.target.value)} placeholder="Ana García" autoComplete="name"/>
                <Input label="Celular" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+54 9 341 123 4567"/>
                <Input label="Contraseña" type="password" placeholder="Mín. 8 caracteres"/>
                <div className="flex gap-3">
                  <Button type="button" onClick={() => setStep(1)} variant="secondary" fullWidth>Atrás</Button>
                  <Button type="submit" fullWidth>{role === 'professional' ? 'Siguiente' : 'Crear cuenta'} <ArrowRight size={14}/></Button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className="text-xl font-semibold text-slate-900 mb-1">Tu perfil profesional</h1>
                <p className="text-sm text-slate-500 mb-4">Podés completar más info después</p>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700">Rubro principal</label>
                  <select className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30">
                    <option>Electricidad</option><option>Plomería</option><option>Albañilería</option>
                    <option>Pintura</option><option>Carpintería</option><option>Aire acondicionado</option>
                  </select>
                </div>
                <Input label="Ciudad" placeholder="Santa Fe"/>
                <div className="flex gap-3">
                  <Button type="button" onClick={() => setStep(2)} variant="secondary" fullWidth>Atrás</Button>
                  <Button type="submit" fullWidth>Crear cuenta <ArrowRight size={14}/></Button>
                </div>
              </>
            )}
          </form>
        </div>

        <p className="text-sm text-center text-slate-500 mt-5">
          ¿Ya tenés cuenta?{' '}
          <button onClick={() => navigate('auth-login')} className="font-semibold text-brand-600 hover:text-brand-700">Ingresar</button>
        </p>
      </div>
    </Page>
  )
}
