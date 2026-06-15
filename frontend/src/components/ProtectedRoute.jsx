import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isInitializing, openAuth } = useAuth()
  const location = useLocation()

  useEffect(() => {
    if (!isInitializing && !isAuthenticated) {
      openAuth('signin', { redirect: location.pathname })
    }
  }, [isInitializing, isAuthenticated, openAuth, location.pathname])

  if (isInitializing) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <Loader2 className="h-8 w-8 animate-spin text-red-500" />
          <p className="text-sm font-medium">Verifying your session...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />
  }

  return children
}
