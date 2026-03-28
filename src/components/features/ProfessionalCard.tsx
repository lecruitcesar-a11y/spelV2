'use client'
import { useApp } from '@/contexts/AppContext'
import { Avatar, Badge, Stars, ValidationBadge, Card } from '@/components/ui'
import { MapPin, Clock, Briefcase, Zap } from 'lucide-react'
import type { Professional } from '@/lib/mock-data'

export function ProfessionalCard({ pro, compact }: { pro: Professional; compact?: boolean }) {
  const { navigate } = useApp()
  const isHighlighted = pro.isDebutActive

  return (
    <Card
      onClick={() => navigate('pro-profile', { proId: pro.id })}
      className={`p-4 ${isHighlighted ? 'border-brand-200 ring-1 ring-brand-200' : ''}`}
    >
      {isHighlighted && (
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-700 mb-3 pb-2.5 border-b border-brand-100">
          <Zap size={10} className="fill-brand-500 text-brand-500"/>
          Boost de debut activo · tarifa especial
        </div>
      )}

      <div className="flex gap-3">
        <Avatar initials={pro.avatar} color={pro.avatarColor} size="md" isOnline={pro.isAvailable} />

        <div className="flex-1 min-w-0">
          {/* Name + price */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-900 leading-tight">{pro.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{pro.categoryIcon} {pro.category}</p>
            </div>
            <div className="text-right shrink-0">
              {pro.debutRate && pro.isDebutActive ? (
                <>
                  <p className="text-xs text-slate-400 line-through">${pro.hourlyRate.toLocaleString('es-AR')}</p>
                  <p className="text-sm font-bold text-red-600">${pro.debutRate.toLocaleString('es-AR')}</p>
                </>
              ) : pro.hourlyRate ? (
                <p className="text-sm font-bold text-slate-900">${pro.hourlyRate.toLocaleString('es-AR')}</p>
              ) : null}
              {pro.hourlyRate && <p className="text-[10px] text-slate-400">/hora</p>}
            </div>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-1.5 mt-2">
            {pro.totalReviews > 0 ? (
              <>
                <Stars rating={pro.ratingAvg} size={11}/>
                <span className="text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{pro.ratingAvg.toFixed(1)}</span> ({pro.totalReviews})
                </span>
              </>
            ) : (
              <span className="text-xs text-slate-400">Sin calificaciones aún</span>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            <ValidationBadge level={pro.validationLevel}/>
            {pro.isDebutActive && pro.debutDaysLeft && (
              <Badge className="bg-amber-50 text-amber-700">
                <Zap size={8} className="fill-amber-500 text-amber-500"/> Debut {pro.debutDaysLeft}d
              </Badge>
            )}
            {(pro.distanceKm || pro.city) && (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <MapPin size={10}/>{pro.distanceKm ? `${pro.distanceKm} km` : pro.city}
              </span>
            )}
            {pro.totalJobs > 0 && (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Briefcase size={10}/>{pro.totalJobs} trabajos
              </span>
            )}
            {!compact && (
              <span className={`flex items-center gap-1 text-[11px] font-medium ${pro.isAvailable ? 'text-brand-600' : 'text-slate-400'}`}>
                <Clock size={10}/>{pro.isAvailable ? 'Disponible ahora' : 'No disponible'}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
