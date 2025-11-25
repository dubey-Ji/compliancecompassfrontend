import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import VerifyCard from '../components/VerifyCard'

function VerifyEmailPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const email = useMemo(() => searchParams.get('email') || 'your email', [searchParams])

  return (
    <AuthLayout
      title="Check your inbox."
      subtitle="We sent a verification link to"
      highlight={
        <>
          {' '}
          <strong>{email}</strong>.
        </>
      }
    >
      <VerifyCard
        onResend={() => navigate('/forgot-password')}
        onBack={() => navigate('/login')}
      />
    </AuthLayout>
  )
}

export default VerifyEmailPage

