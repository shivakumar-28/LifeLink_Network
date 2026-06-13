import { AuthModal } from '@/components/AuthModal'
import { DonorRegistrationModal } from '@/components/DonorRegistrationModal'
import { useAuth } from '@/hooks/useAuth'

export function GlobalAuthModals() {
  const { donorModalOpen, closeDonorRegistration } = useAuth()

  return (
    <>
      <AuthModal />
      <DonorRegistrationModal open={donorModalOpen} onClose={closeDonorRegistration} />
    </>
  )
}
