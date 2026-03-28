// ─── Types ────────────────────────────────────────────────────────────────────

export type ServiceStatus =
  | 'REQUESTED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'PENDING_APPROVAL'
  | 'COMPLETED'
  | 'AUTO_RELEASED'
  | 'CANCELLED'
  | 'DISPUTED'

export interface Professional {
  id: string
  name: string
  avatar: string
  avatarColor: string
  category: string
  categorySlug: string
  categoryIcon: string
  city: string
  bio: string
  hourlyRate: number
  debutRate?: number
  ratingAvg: number
  totalReviews: number
  totalJobs: number
  validationLevel: 1 | 2 | 3 | 4
  isAvailable: boolean
  isDebutActive: boolean
  debutDaysLeft?: number
  distanceKm: number
  portfolio: { id: string; emoji: string; caption: string }[]
  skills: string[]
}

export interface Review {
  id: string
  professionalId: string
  reviewerName: string
  reviewerInitials: string
  score: number
  comment: string
  tags: string[]
  date: string
}

export interface Message {
  id: string
  senderId: 'client' | 'professional' | 'system'
  content: string
  type?: 'text' | 'budget' | 'system'
  budgetAmount?: number
  time: string
  isRead: boolean
}

export interface ServiceRequest {
  id: string
  professionalId: string
  title: string
  description: string
  status: ServiceStatus
  scheduledAt?: string
  agreedAmount?: number
  paymentReleased: boolean
  pendingApprovalAt?: string
  hoursUntilDeadline?: number
  messages: Message[]
  photos?: string[]
  createdAt: string
}

// ─── Professionals ────────────────────────────────────────────────────────────

export const PROFESSIONALS: Professional[] = [
  {
    id: 'pro-1',
    name: 'Carlos Rodríguez',
    avatar: 'CR',
    avatarColor: 'bg-brand-100 text-brand-700',
    category: 'Electricista',
    categorySlug: 'electricista',
    categoryIcon: '⚡',
    city: 'Santa Fe',
    distanceKm: 1.2,
    bio: 'Electricista con 10 años de experiencia en Santa Fe. Especializado en tableros, reparaciones de urgencia e instalaciones nuevas. Identidad verificada y antecedentes sin registros. Trabajo garantizado con pago protegido.',
    hourlyRate: 4500,
    debutRate: 3500,
    ratingAvg: 4.9,
    totalReviews: 38,
    totalJobs: 52,
    validationLevel: 3,
    isAvailable: true,
    isDebutActive: true,
    debutDaysLeft: 8,
    portfolio: [
      { id: 'p1', emoji: '🔌', caption: 'Tablero trifásico nuevo' },
      { id: 'p2', emoji: '⚡', caption: 'Cableado local comercial' },
      { id: 'p3', emoji: '🏠', caption: 'Reconversión LED hogar' },
    ],
    skills: ['Tableros', 'Urgencias', 'Instalaciones', 'LED'],
  },
  {
    id: 'pro-2',
    name: 'Martín Fernández',
    avatar: 'MF',
    avatarColor: 'bg-blue-100 text-blue-700',
    category: 'Electricista',
    categorySlug: 'electricista',
    categoryIcon: '⚡',
    city: 'Santa Fe',
    distanceKm: 2.8,
    bio: 'Electricista matriculado cat. B. 15 años en instalaciones industriales y comerciales. Firma de planos y certificados. Seguro de responsabilidad civil activo.',
    hourlyRate: 6000,
    ratingAvg: 4.2,
    totalReviews: 12,
    totalJobs: 18,
    validationLevel: 4,
    isAvailable: true,
    isDebutActive: false,
    portfolio: [
      { id: 'p4', emoji: '🏭', caption: 'Planta industrial Sauce Viejo' },
      { id: 'p5', emoji: '📋', caption: 'Certificación AySA' },
    ],
    skills: ['Industrial', 'Planos', 'Matriculado', 'Seguro RC'],
  },
  {
    id: 'pro-3',
    name: 'Laura Pérez',
    avatar: 'LP',
    avatarColor: 'bg-amber-100 text-amber-700',
    category: 'Electricista',
    categorySlug: 'electricista',
    categoryIcon: '⚡',
    city: 'Santa Fe',
    distanceKm: 3.1,
    bio: 'Técnica electricista graduada del INTA. Mis primeros trabajos en SPEL con precio debut. Identidad verificada. Cada trabajo queda protegido financieramente.',
    hourlyRate: 3200,
    debutRate: 2500,
    ratingAvg: 0,
    totalReviews: 0,
    totalJobs: 0,
    validationLevel: 1,
    isAvailable: true,
    isDebutActive: true,
    debutDaysLeft: 12,
    portfolio: [],
    skills: ['Instalaciones básicas', 'Urgencias', 'Precio debut'],
  },
  {
    id: 'pro-4',
    name: 'Roberto Gómez',
    avatar: 'RG',
    avatarColor: 'bg-orange-100 text-orange-700',
    category: 'Plomero',
    categorySlug: 'plomero',
    categoryIcon: '🔧',
    city: 'Santa Fe',
    distanceKm: 0.8,
    bio: 'Plomero con 20 años de experiencia. Destapes, pérdidas, baños y termotanques. Certificación técnica Nivel 3. Seguro de accidentes activo. Pago protegido garantizado.',
    hourlyRate: 4000,
    ratingAvg: 4.8,
    totalReviews: 61,
    totalJobs: 84,
    validationLevel: 3,
    isAvailable: true,
    isDebutActive: false,
    portfolio: [
      { id: 'p6', emoji: '🚿', caption: 'Baño remodelado completo' },
      { id: 'p7', emoji: '🔧', caption: 'Reparación urgente pérdida' },
      { id: 'p8', emoji: '♨️', caption: 'Termotanque solar instalado' },
    ],
    skills: ['Destapes', 'Pérdidas', 'Baños', 'Termotanques', 'Urgencias 24hs'],
  },
  {
    id: 'pro-5',
    name: 'Ana Giménez',
    avatar: 'AG',
    avatarColor: 'bg-purple-100 text-purple-700',
    category: 'Pintura',
    categorySlug: 'pintor',
    categoryIcon: '🖌️',
    city: 'Santa Fe',
    distanceKm: 1.5,
    bio: 'Pintora especialista en interiores y exteriores. Terminaciones finas, microcemento y papel mural. Identidad y portfolio verificados. Precios transparentes por m².',
    hourlyRate: 3500,
    ratingAvg: 4.7,
    totalReviews: 29,
    totalJobs: 37,
    validationLevel: 2,
    isAvailable: false,
    isDebutActive: false,
    portfolio: [
      { id: 'p9', emoji: '🎨', caption: 'Living estilo nórdico' },
      { id: 'p10', emoji: '🏠', caption: 'Frente de casa exterior' },
    ],
    skills: ['Interiores', 'Exteriores', 'Microcemento', 'Papel mural'],
  },
  {
    id: 'pro-6',
    name: 'Diego Castro',
    avatar: 'DC',
    avatarColor: 'bg-teal-100 text-teal-700',
    category: 'Albañilería',
    categorySlug: 'albanil',
    categoryIcon: '🏗️',
    city: 'Santo Tomé',
    distanceKm: 4.2,
    bio: 'Constructor con experiencia en ampliaciones y remodelaciones. Certificación técnica. Equipo de 3 personas. Presupuesto detallado antes del inicio. Pago liberado por hitos.',
    hourlyRate: 5500,
    ratingAvg: 4.6,
    totalReviews: 18,
    totalJobs: 23,
    validationLevel: 3,
    isAvailable: true,
    isDebutActive: false,
    portfolio: [
      { id: 'p11', emoji: '🏗️', caption: 'Ampliación 40m² Santo Tomé' },
      { id: 'p12', emoji: '🧱', caption: 'Medianera con aislación' },
    ],
    skills: ['Ampliaciones', 'Remodelaciones', 'Construcción', 'Losa'],
  },
]

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const REVIEWS: Review[] = [
  {
    id: 'r1', professionalId: 'pro-1', reviewerName: 'María García', reviewerInitials: 'MG', score: 5,
    comment: 'Llegó a tiempo, resolvió el tablero en 30 minutos y dejó todo limpio. El pago protegido me dio mucha tranquilidad.',
    tags: ['puntual', 'prolijo', 'recomendable'], date: '2024-12-15',
  },
  {
    id: 'r2', professionalId: 'pro-1', reviewerName: 'Juan Pérez', reviewerInitials: 'JP', score: 5,
    comment: 'Excelente. Encontró la falla que otros no pudieron. Confirmé el trabajo y el pago se liberó al instante. Sistema muy bueno.',
    tags: ['precio_justo', 'comunicativo', 'rapido'], date: '2024-12-02',
  },
  {
    id: 'r3', professionalId: 'pro-1', reviewerName: 'Sofía Molina', reviewerInitials: 'SM', score: 4,
    comment: 'Buen trabajo. El sistema de confirmación es práctico, lo usé sin problemas para liberar el pago.',
    tags: ['prolijo', 'recomendable'], date: '2024-11-18',
  },
  {
    id: 'r4', professionalId: 'pro-4', reviewerName: 'Carmen Torres', reviewerInitials: 'CT', score: 5,
    comment: 'Roberto es un crack. Llegó el mismo día, destapó en 20 minutos. Confirmé y el dinero se liberó enseguida.',
    tags: ['puntual', 'rapido', 'recomendable'], date: '2024-12-10',
  },
  {
    id: 'r5', professionalId: 'pro-4', reviewerName: 'Lucas Herrera', reviewerInitials: 'LH', score: 5,
    comment: 'Ya es la tercera vez que lo llamo. El pago protegido me da confianza para seguir usándolo.',
    tags: ['puntual', 'precio_justo', 'recomendable'], date: '2024-11-29',
  },
  {
    id: 'r6', professionalId: 'pro-5', reviewerName: 'Valentina Ríos', reviewerInitials: 'VR', score: 5,
    comment: 'El living quedó hermoso. Usé SPEL por primera vez y el proceso de pago protegido es muy claro y seguro.',
    tags: ['prolijo', 'comunicativo', 'recomendable'], date: '2024-12-08',
  },
]

// ─── Mock requests with message threads ──────────────────────────────────────

export const MOCK_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-1',
    professionalId: 'pro-1',
    title: 'Reparación tablero eléctrico',
    description: 'Disyuntor salta solo al encender el aire acondicionado.',
    status: 'PENDING_APPROVAL',
    agreedAmount: 8500,
    paymentReleased: false,
    pendingApprovalAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    hoursUntilDeadline: 42,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: 'm0', senderId: 'system', type: 'system', content: 'Trabajo iniciado. El pago de $8.500 quedó retenido en SPEL hasta tu confirmación.', time: '09:05', isRead: true },
      { id: 'm1', senderId: 'professional', content: 'Llegué al domicilio. Empiezo con la revisión ahora.', time: '09:08', isRead: true },
      { id: 'm2', senderId: 'client', content: 'Perfecto, gracias. El problema es el disyuntor del sector derecho.', time: '09:10', isRead: true },
      { id: 'm3', senderId: 'professional', content: 'Encontré el problema: sobrecarga en el circuito. Voy a reemplazar el disyuntor y revisar la instalación completa.', time: '09:35', isRead: true },
      { id: 'm4', senderId: 'professional', content: '✅ Trabajo terminado. Reemplacé el disyuntor y revisé toda la instalación. Todo en orden. Podés confirmar cuando quieras.', time: '11:10', isRead: true },
    ],
  },
  {
    id: 'req-2',
    professionalId: 'pro-4',
    title: 'Pérdida de agua en cocina',
    description: 'Filtración debajo de la pileta. Aparece agua en el piso.',
    status: 'IN_PROGRESS',
    agreedAmount: 6000,
    paymentReleased: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: 'm5', senderId: 'system', type: 'system', content: 'Trabajo aceptado. Tu pago de $6.000 queda en custodia SPEL hasta que confirmes la finalización.', time: '08:42', isRead: true },
      { id: 'm6', senderId: 'professional', content: 'Confirmado para hoy a las 16hs. El pago ya está asegurado, arranco tranquilo.', time: '08:45', isRead: true },
      { id: 'm7', senderId: 'professional', content: 'Llegué al domicilio. Empezando 🔧', time: '16:03', isRead: false },
    ],
  },
  {
    id: 'req-3',
    professionalId: 'pro-1',
    title: 'Instalación luces LED sala',
    description: 'Cambiar toda la iluminación del living a LED embutidos.',
    status: 'COMPLETED',
    agreedAmount: 12000,
    paymentReleased: true,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      { id: 'm8', senderId: 'system', type: 'system', content: '✅ Pago de $12.000 liberado a Carlos Rodríguez. Gracias por usar SPEL.', time: '18:50', isRead: true },
      { id: 'm9', senderId: 'professional', content: 'Excelente trabajo hoy. Quedó espectacular el living con las luces empotradas.', time: '18:30', isRead: true },
    ],
  },
  {
    id: 'req-4',
    professionalId: 'pro-1',
    title: 'Corte de luz urgente',
    description: 'Sin luz en toda la casa. Empresa no responde.',
    status: 'REQUESTED',
    paymentReleased: false,
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    messages: [],
  },
]

// ─── Categories ───────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { slug: 'electricista', name: 'Electricidad',    icon: '⚡', level: 3, count: 14 },
  { slug: 'plomero',      name: 'Plomería',        icon: '🔧', level: 3, count: 11 },
  { slug: 'albanil',      name: 'Albañilería',     icon: '🏗️', level: 3, count: 8  },
  { slug: 'pintor',       name: 'Pintura',         icon: '🖌️', level: 2, count: 9  },
  { slug: 'carpintero',   name: 'Carpintería',     icon: '🪵', level: 2, count: 7  },
  { slug: 'gasista',      name: 'Gasista',         icon: '🔥', level: 4, count: 5  },
  { slug: 'aire-acond',   name: 'Aire acondicionado', icon: '❄️', level: 3, count: 6 },
  { slug: 'limpieza',     name: 'Limpieza',        icon: '🧹', level: 1, count: 22 },
  { slug: 'jardineria',   name: 'Jardinería',      icon: '🌿', level: 1, count: 12 },
  { slug: 'tecnico-pc',   name: 'Técnico PC',      icon: '💻', level: 2, count: 8  },
]

// ─── Status config — alineado con modelo de negocio SPEL ─────────────────────

export const STATUS_CONFIG: Record<ServiceStatus, { label: string; sublabel: string; color: string; bg: string; dot: string }> = {
  REQUESTED:        { label: 'Solicitud enviada',         sublabel: 'Esperando respuesta del profesional',    color: 'text-blue-700',   bg: 'bg-blue-50',   dot: 'bg-blue-400'   },
  ACCEPTED:         { label: 'Trabajo aceptado',          sublabel: 'Confirmar presupuesto para proteger pago', color: 'text-brand-700',  bg: 'bg-brand-50',  dot: 'bg-brand-500'  },
  IN_PROGRESS:      { label: 'En ejecución',              sublabel: 'Pago retenido en SPEL · seguro activo',   color: 'text-amber-700',  bg: 'bg-amber-50',  dot: 'bg-amber-400'  },
  PENDING_APPROVAL: { label: 'Pendiente de confirmación', sublabel: 'Revisá el trabajo y liberá el pago',      color: 'text-orange-700', bg: 'bg-orange-50', dot: 'bg-orange-400' },
  COMPLETED:        { label: 'Completado',                sublabel: 'Pago liberado al profesional',            color: 'text-green-700',  bg: 'bg-green-50',  dot: 'bg-green-500'  },
  AUTO_RELEASED:    { label: 'Pago liberado automát.',    sublabel: 'Sin respuesta · liberación automática',   color: 'text-purple-700', bg: 'bg-purple-50', dot: 'bg-purple-400' },
  CANCELLED:        { label: 'Cancelado',                 sublabel: 'Reembolso procesado',                     color: 'text-slate-600',  bg: 'bg-slate-100', dot: 'bg-slate-400'  },
  DISPUTED:         { label: 'En disputa',                sublabel: 'Equipo SPEL mediando',                    color: 'text-red-700',    bg: 'bg-red-50',    dot: 'bg-red-400'    },
}

// ─── Review tags ──────────────────────────────────────────────────────────────

export const REVIEW_TAGS = [
  { key: 'puntual',      label: 'Llegó a tiempo'   },
  { key: 'prolijo',      label: 'Trabajo prolijo'   },
  { key: 'precio_justo', label: 'Precio justo'      },
  { key: 'comunicativo', label: 'Buena comunicación'},
  { key: 'rapido',       label: 'Resolvió rápido'   },
  { key: 'recomendable', label: 'Lo recomiendo'     },
]

// ─── Validation config — 4 niveles de confianza SPEL ─────────────────────────

export const VALIDATION_CONFIG = {
  1: {
    label: 'Identidad verificada',
    description: 'DNI comprobado + antecedentes penales básicos',
    badge: 'bg-brand-50 text-brand-700',
    icon: '🪪',
    docs: ['DNI frente y dorso', 'Selfie de verificación', 'Antecedentes penales'],
    guarantee: 'Tu dinero está protegido independientemente del nivel.',
  },
  2: {
    label: 'Portfolio verificado',
    description: 'Identidad + trabajos anteriores comprobables',
    badge: 'bg-blue-50 text-blue-700',
    icon: '📁',
    docs: ['Nivel 1 completo', 'Portfolio de trabajos', 'Referencias verificadas'],
    guarantee: 'Historial de trabajos real y comprobado.',
  },
  3: {
    label: 'Certificación técnica',
    description: 'Formación técnica oficial + seguro de accidentes',
    badge: 'bg-amber-50 text-amber-700',
    icon: '🏆',
    docs: ['Nivel 2 completo', 'Certificados técnicos oficiales', 'Seguro de accidentes personales'],
    guarantee: 'Certificado para trabajos de alto riesgo. Seguro activo.',
  },
  4: {
    label: 'Matrícula oficial',
    description: 'Regulación estatal + seguro de responsabilidad civil',
    badge: 'bg-purple-50 text-purple-700',
    icon: '📜',
    docs: ['Nivel 3 completo', 'Matrícula oficial vigente', 'CUIT activo', 'Seguro de responsabilidad civil'],
    guarantee: 'Máxima habilitación legal. Seguro RC cubre daños en tu propiedad.',
  },
}

// ─── Flujo de trabajo — copy oficial SPEL ────────────────────────────────────

export const WORKFLOW_STEPS = [
  { step: 1, label: 'Solicitás',         desc: 'Describís el trabajo y elegís al profesional verificado', icon: '📋' },
  { step: 2, label: 'Acordás',           desc: 'Negociás el presupuesto por chat antes de pagar',          icon: '💬' },
  { step: 3, label: 'Pagás seguro',      desc: 'El dinero queda retenido en SPEL — no va al profesional',  icon: '🔒' },
  { step: 4, label: 'Se ejecuta',        desc: 'El profesional trabaja con el pago ya garantizado',        icon: '🔧' },
  { step: 5, label: 'Confirmás',         desc: 'Revisás el trabajo y tocás "Liberar pago"',                icon: '✅' },
  { step: 6, label: 'Se libera el pago', desc: 'Solo después de tu OK el dinero llega al profesional',     icon: '💚' },
]

// ─── Datos financieros mock (panel profesional) ──────────────────────────────

export const PRO_FINANCIALS = {
  totalEarned:      148500,   // total histórico cobrado
  monthEarned:       32000,   // mes actual
  retained:          14500,   // fondos actualmente retenidos en escrow
  released:         134000,   // fondos ya liberados
  pendingJobs:           2,   // trabajos pendientes de liberación
  completedJobs:        52,
  cancelledJobs:         1,
  commissionRate:    0.12,    // 12% SPEL
  avgJobValue:        4800,
  responseTimeMin:      18,   // minutos promedio de respuesta
  completionRate:     0.96,   // tasa de cumplimiento
}

// Detalle de pagos recientes
export const PAYMENT_HISTORY = [
  { id: 'pay-1', title: 'Reparación tablero eléctrico', client: 'María García', total: 8500, net: 7480, commission: 1020, status: 'retained',  date: '2026-03-28' },
  { id: 'pay-2', title: 'Pérdida de agua en cocina',    client: 'Carmen Torres', total: 6000, net: 5280, commission: 720,  status: 'retained',  date: '2026-03-27' },
  { id: 'pay-3', title: 'Instalación luces LED sala',   client: 'Juan Pérez',    total: 12000, net: 10560, commission: 1440, status: 'released', date: '2026-03-20' },
  { id: 'pay-4', title: 'Cableado oficina comercial',   client: 'Sofía Molina',  total: 18000, net: 15840, commission: 2160, status: 'released', date: '2026-03-12' },
  { id: 'pay-5', title: 'Tablero nueva construcción',   client: 'Lucas Herrera', total: 22000, net: 19360, commission: 2640, status: 'released', date: '2026-03-05' },
]

// ─── Ecosistema SPEL (mock modular) ──────────────────────────────────────────

export const ECOSYSTEM_MODULES = [
  {
    id: 'materials',
    name: 'SPEL Materiales',
    icon: '🧱',
    status: 'available' as const,
    description: 'Pedí los materiales necesarios directo desde la app. El comercio los entrega en el domicilio.',
    mockItems: [
      { name: 'Disyuntor bipolar 20A', qty: 1, price: 3200 },
      { name: 'Cable unipolar 4mm × 5m', qty: 1, price: 1800 },
      { name: 'Caja de distribución', qty: 1, price: 2400 },
    ],
    cta: 'Agregar materiales al trabajo',
    comingSoon: false,
  },
  {
    id: 'logistics',
    name: 'SPEL Logística',
    icon: '🚚',
    status: 'coming_soon' as const,
    description: 'Flete on-demand para traslado de materiales pesados al domicilio de trabajo.',
    mockItems: [],
    cta: 'Solicitar flete',
    comingSoon: true,
  },
  {
    id: 'insurance',
    name: 'SPEL Seguro',
    icon: '🛡️',
    status: 'available' as const,
    description: 'Microseguro automático por jornada laboral. Cubre accidentes personales del profesional.',
    mockItems: [],
    cta: 'Ver cobertura activa',
    comingSoon: false,
  },
  {
    id: 'rental',
    name: 'SPEL Herramientas',
    icon: '🔩',
    status: 'coming_soon' as const,
    description: 'Alquilá equipamiento especializado para trabajos de gran escala.',
    mockItems: [],
    cta: 'Ver herramientas disponibles',
    comingSoon: true,
  },
  {
    id: 'academy',
    name: 'SPEL Academy',
    icon: '🎓',
    status: 'available' as const,
    description: 'Cursos técnicos dictados por profesionales verificados. Ganá más con nuevas certificaciones.',
    mockItems: [],
    cta: 'Ver cursos disponibles',
    comingSoon: false,
  },
]

// SPEL Academy — cursos mock
export const ACADEMY_COURSES = [
  { id: 'c1', title: 'Instalaciones eléctricas en BT',      instructor: 'Carlos Rodríguez', level: 'Intermedio', duration: '6hs', price: 4500, enrolled: 142, rating: 4.8 },
  { id: 'c2', title: 'Plomería domiciliaria desde cero',    instructor: 'Roberto Gómez',    level: 'Inicial',     duration: '4hs', price: 3200, enrolled: 98,  rating: 4.7 },
  { id: 'c3', title: 'Paneles solares: instalación y certificación', instructor: 'Martín Fernández', level: 'Avanzado', duration: '8hs', price: 8900, enrolled: 67, rating: 4.9 },
  { id: 'c4', title: 'Cómo cobrar más con SPEL: posicionamiento de perfil', instructor: 'SPEL', level: 'Todos', duration: '1hs', price: 0, enrolled: 310, rating: 4.6 },
]

// ─── Estados del trabajo — flujo tipo Uber ────────────────────────────────────

export const WORK_FLOW_STATES = [
  { key: 'REQUESTED',        label: 'Solicitud enviada',       sublabel: 'Esperando respuesta del profesional',    icon: '📋', color: '#3b82f6' },
  { key: 'ACCEPTED',         label: 'Trabajo aceptado',        sublabel: 'Presupuesto acordado · pago a confirmar', icon: '🤝', color: '#1a9e6e' },
  { key: 'IN_PROGRESS',      label: 'En ejecución',            sublabel: 'Pago retenido en SPEL · seguro activo',   icon: '🔧', color: '#f59e0b' },
  { key: 'PENDING_APPROVAL', label: 'Listo para revisar',      sublabel: 'Revisá el trabajo y liberá el pago',      icon: '👁️', color: '#f97316' },
  { key: 'COMPLETED',        label: 'Trabajo completado',      sublabel: 'Pago liberado al profesional',            icon: '✅', color: '#1a9e6e' },
]

// ─── Mensajes del sistema (UX copy oficial) ──────────────────────────────────

export const SYSTEM_COPY = {
  escrowActive:       'Pago de ${amount} retenido en SPEL · se libera solo cuando confirmés.',
  workAccepted:       'Trabajo aceptado. El pago quedará bloqueado al confirmar el presupuesto.',
  paymentReleased:    'Pago liberado. ${amount} transferidos a ${name}.',
  autoRelease:        'Pago liberado automáticamente (sin respuesta en 72hs).',
  insuranceActive:    '🛡️ Seguro de accidentes activo durante este trabajo.',
  noBypass:           'El pago solo se libera dentro de SPEL. No aceptes pagos fuera de la plataforma.',
}
