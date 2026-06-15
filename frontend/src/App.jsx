import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/hooks/useTheme.jsx'
import { AuthProvider } from '@/hooks/useAuth'
import { RequestsProvider } from '@/hooks/useRequests'
import { GlobalAuthModals } from '@/components/AppProviders'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { MainLayout } from '@/layouts/MainLayout'
import { LandingPage } from '@/pages/LandingPage'
import { EmergencyRequest } from '@/pages/EmergencyRequest'
import { RequestsPage } from '@/pages/RequestsPage'
import { NearbyDonorsMap } from '@/map/NearbyDonorsMap'
import { DonorDashboard } from '@/dashboard/DonorDashboard'
import { UserProfile } from '@/profile/UserProfile'
import { HospitalPortal } from '@/pages/HospitalPortal'
import { AIMatchDashboard } from '@/pages/AIMatchDashboard'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RequestsProvider>
          <BrowserRouter>
            <GlobalAuthModals />
            <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/emergency" element={<EmergencyRequest />} />
              <Route path="/requests" element={<RequestsPage />} />
            <Route path="/map" element={<NearbyDonorsMap />} />
            <Route path="/ai-match" element={<AIMatchDashboard />} />
            <Route path="/hospital" element={<HospitalPortal />} />
            <Route path="/dashboard" element={<ProtectedRoute><DonorDashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            </Route>
          </Routes>
          </BrowserRouter>
        </RequestsProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
