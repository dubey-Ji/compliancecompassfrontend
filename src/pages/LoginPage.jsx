import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Divider from '../components/Divider'
import SocialButtons from '../components/SocialButtons'
import AuthLayout from '../layouts/AuthLayout'
import socialProviders from '../data/socialProviders.jsx'
import { emailRegex } from '../utils/validation'
import { authService } from '../services/authService'
import { setToken } from '../utils/api'

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => {
    return emailRegex.test(email.trim()) && password.length > 0
  }, [email, password])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!canSubmit || isSubmitting) return

    setIsSubmitting(true)
    setError('')

    try {
      const response = await authService.login(email.trim(), password)

      if (response.success && response.data?.token) {
        setToken(response.data.token)
        if (response.data.user.organization_id) {
          navigate("/dashboard");
        } else {
          navigate('/onboarding')
        }
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Login failed. Please try again.'
      )
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Log in to access your compliance dashboard."
      footerLink={{
        text: "Don't have an account?",
        cta: 'Sign up',
        to: '/signup',
      }}
    >
      <SocialButtons providers={socialProviders} labelPrefix="Log in with" />
      <Divider text="Or continue with email" />
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}
      <AuthForm
        view="login"
        email={email}
        password={password}
        rememberMe={rememberMe}
        termsAccepted
        primaryLabel={isSubmitting ? 'Signing in…' : 'Log in'}
        isSubmitting={isSubmitting}
        canSubmit={canSubmit}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onRememberChange={setRememberMe}
        onTermsChange={() => {}}
        onForgotClick={() => navigate('/forgot-password')}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  )
}

export default LoginPage

