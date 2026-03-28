# SPEL — Demo Interactivo

Prototipo navegable de alta fidelidad. Solo para validación interna.

## Stack
Next.js 14 · React 18 · TypeScript · Tailwind CSS · sin base de datos

## Correr localmente

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Subir a Vercel (link para compartir)

### Opción A — Vercel CLI (recomendado)
```bash
npm install -g vercel
vercel login
vercel --prod
# → imprime: https://spel-demo-xxxx.vercel.app
```

### Opción B — GitHub + Vercel UI
1. Subir esta carpeta a un repositorio en GitHub
2. Entrar a https://vercel.com/new
3. Importar el repositorio
4. Hacer click en Deploy
5. En ~60 segundos tenés el link

## Subir a GitHub

```bash
git init
git add .
git commit -m "SPEL demo inicial"
gh repo create spel-demo --public --push
# (requiere GitHub CLI instalado)
```

O manualmente:
1. Crear repositorio en https://github.com/new
2. `git remote add origin https://github.com/tu-usuario/spel-demo.git`
3. `git push -u origin main`

## Navegar el prototipo

El botón **"Demo ⚡"** (esquina inferior derecha) salta a cualquier pantalla:

| Sección | Descripción |
|---------|-------------|
| Sin cuenta | Landing, búsqueda, perfil, urgencia |
| Cliente | Home, trabajos activos, chat+escrow, review |
| Profesional | Dashboard (trabajos/finanzas/ecosistema), panel |
| Admin | Validaciones, control, finanzas |

## Flujos principales

1. **Urgencia sin registro** → Demo > "Urgencia (guest)"
2. **Ciclo completo con escrow** → Demo > "Chat + escrow" → confirmar → review
3. **Panel financiero del profesional** → Demo > "Dashboard pro" → tab Finanzas
4. **Ecosistema SPEL** → Demo > "Dashboard pro" → tab Ecosistema
5. **Admin operativo** → Demo > "Panel admin"

## Estructura

```
src/
├── app/page.tsx                    # Router de pantallas
├── contexts/AppContext.tsx          # Estado global
├── lib/mock-data.ts                 # Todos los datos simulados
└── components/
    ├── ui/                          # Primitivos: Button, Card, Badge...
    ├── layout/TopNav · DemoNav      # Navegación
    └── features/                   # Una pantalla por archivo
        ├── HomeScreen
        ├── SearchScreen
        ├── ProfessionalProfileScreen  (tabs: Perfil / Verificaciones / Academy)
        ├── RequestDetailScreen        (chat + escrow + review)
        ├── DashboardScreens           (cliente y profesional, tab Finanzas + Ecosistema)
        ├── AdminScreen                (4 tabs operativos)
        ├── AuthScreens
        ├── UrgentChatScreen
        └── NewRequestScreen
```
