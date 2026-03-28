'use client'
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { ServiceRequest, ServiceStatus } from '@/lib/mock-data'
import { MOCK_REQUESTS } from '@/lib/mock-data'

export type UserRole = 'guest' | 'client' | 'professional'

export type Screen =
  | 'home'
  | 'search'
  | 'pro-profile'
  | 'urgent-modal'
  | 'urgent-chat'
  | 'auth-login'
  | 'auth-register'
  | 'client-home'
  | 'client-requests'
  | 'request-detail'
  | 'request-new'
  | 'review'
  | 'pro-dashboard'
  | 'pro-profile-edit'
  | 'pro-requests'
  | 'pro-request-detail'
  | 'admin'

interface AppState {
  screen:        Screen
  role:          UserRole
  selectedProId: string | null
  selectedReqId: string | null
  requests:      ServiceRequest[]
  isLoggedIn:    boolean
  userName:      string
  categoryFilter: string | null
}

interface AppContextValue extends AppState {
  navigate:     (screen: Screen, opts?: { proId?: string; reqId?: string }) => void
  login:        (role: UserRole, name?: string) => void
  logout:       () => void
  updateRequest:(id: string, updates: Partial<ServiceRequest>) => void
  addMessage:   (reqId: string, content: string, type?: 'text'|'budget', amount?: number) => void
  createRequest:(professionalId: string, title: string, description: string) => string
  back:         () => void
}

const Ctx = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [history,  setHistory]  = useState<Screen[]>(['home'])
  const [role,     setRole]     = useState<UserRole>('guest')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('Invitado')
  const [selectedProId, setSelectedProId] = useState<string | null>(null)
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null)
  const [requests, setRequests] = useState<ServiceRequest[]>(MOCK_REQUESTS)
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)

  const screen = history[history.length - 1]

  const navigate = useCallback((s: Screen, opts?: { proId?: string; reqId?: string }) => {
    if (opts?.proId)  setSelectedProId(opts.proId)
    if (opts?.reqId)  setSelectedReqId(opts.reqId)
    setHistory(h => [...h.slice(-9), s])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const back = useCallback(() => {
    setHistory(h => h.length > 1 ? h.slice(0, -1) : h)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const login = useCallback((r: UserRole, name?: string) => {
    setRole(r)
    setIsLoggedIn(true)
    setUserName(name ?? (r === 'professional' ? 'Carlos Rodríguez' : 'María García'))
    navigate(r === 'professional' ? 'pro-dashboard' : 'client-home')
  }, [navigate])

  const logout = useCallback(() => {
    setRole('guest'); setIsLoggedIn(false); setUserName('Invitado')
    navigate('home')
  }, [navigate])

  const updateRequest = useCallback((id: string, updates: Partial<ServiceRequest>) => {
    setRequests(rs => rs.map(r => r.id === id ? { ...r, ...updates } : r))
  }, [])

  const addMessage = useCallback((reqId: string, content: string, type: 'text'|'budget' = 'text', amount?: number) => {
    const now = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
    setRequests(rs => rs.map(r => {
      if (r.id !== reqId) return r
      const sender = role === 'professional' ? 'professional' : 'client'
      const msg = { id: `m-${Date.now()}`, senderId: sender as 'client'|'professional', content, type, budgetAmount: amount, time: now, isRead: false }
      return { ...r, messages: [...r.messages, msg] }
    }))
  }, [role])

  const createRequest = useCallback((professionalId: string, title: string, description: string): string => {
    const id = `req-${Date.now()}`
    const now = new Date().toISOString()
    setRequests(rs => [...rs, { id, professionalId, title, description, status: 'REQUESTED', paymentReleased: false, messages: [], createdAt: now }])
    return id
  }, [])

  const value: AppContextValue = {
    screen, role, isLoggedIn, userName, selectedProId, selectedReqId,
    requests, categoryFilter,
    navigate, back, login, logout, updateRequest, addMessage, createRequest,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
