'use client'
import { useApp } from '@/contexts/AppContext'
import { HomeScreen }              from '@/components/features/HomeScreen'
import { SearchScreen }            from '@/components/features/SearchScreen'
import { ProfessionalProfileScreen } from '@/components/features/ProfessionalProfileScreen'
import { UrgentChatScreen }        from '@/components/features/UrgentChatScreen'
import { LoginScreen, RegisterScreen } from '@/components/features/AuthScreens'
import {
  ClientHomeScreen,
  ClientRequestsScreen,
  ProDashboardScreen,
  ProProfileEditScreen,
} from '@/components/features/DashboardScreens'
import { RequestDetailScreen }     from '@/components/features/RequestDetailScreen'
import { NewRequestScreen }        from '@/components/features/NewRequestScreen'
import { AdminScreen }             from '@/components/features/AdminScreen'

export default function RootPage() {
  const { screen, role } = useApp()

  switch (screen) {
    case 'home':            return <HomeScreen />
    case 'search':          return <SearchScreen />
    case 'pro-profile':     return <ProfessionalProfileScreen />
    case 'urgent-modal':    return <UrgentChatScreen />
    case 'auth-login':      return <LoginScreen />
    case 'auth-register':   return <RegisterScreen />
    case 'client-home':     return <ClientHomeScreen />
    case 'client-requests': return <ClientRequestsScreen />
    case 'pro-requests':    return <ClientRequestsScreen />
    case 'request-detail':     return <RequestDetailScreen mode="client" />
    case 'pro-request-detail': return <RequestDetailScreen mode="professional" />
    case 'request-new':     return <NewRequestScreen />
    case 'pro-dashboard':   return <ProDashboardScreen />
    case 'pro-profile-edit':return <ProProfileEditScreen />
    case 'admin':           return <AdminScreen />
    default:                return <HomeScreen />
  }
}
