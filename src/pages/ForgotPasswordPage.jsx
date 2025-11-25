import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Divider from '../components/Divider'
import SocialButtons from '../components/SocialButtons'
import AuthLayout from '../layouts/AuthLayout'
import socialProviders from '../data/socialProviders.jsx'
import { emailRegex } from '../utils/validation'

function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canSubmit = useMemo(() => emailRegex.test(email.trim()), [email])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canSubmit || isSubmitting) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      navigate(`/verify-email?email=${encodeURIComponent(email.trim())}`)
    }, 900)
  }

  return (
    <AuthLayout
      title="Reset your password."
      subtitle="Enter your work email and we'll send you a recovery link."
      backLink={{
        label: '< Back to Log In',
        onClick: () => navigate('/login'),
      }}
    >
      <SocialButtons providers={socialProviders} labelPrefix="Sign in with" />
      <Divider text="Or continue with email" />
      <AuthForm
        view="forgot"
        email={email}
        password=""
        rememberMe={false}
        termsAccepted
        primaryLabel={isSubmitting ? 'Sending link…' : 'Send reset link'}
        isSubmitting={isSubmitting}
        canSubmit={canSubmit}
        onEmailChange={setEmail}
        onPasswordChange={() => {}}
        onRememberChange={() => {}}
        onTermsChange={() => {}}
        onForgotClick={() => {}}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  )
}

export default ForgotPasswordPage

