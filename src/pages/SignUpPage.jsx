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

function SignUpPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => {
    return (
      name.trim().length > 0 &&
      emailRegex.test(email.trim()) &&
      password.length >= 8 &&
      password === confirmPassword &&
      termsAccepted
    )
  }, [name, email, password, confirmPassword, termsAccepted])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!canSubmit || isSubmitting) return

    setIsSubmitting(true)
    setError('')

    try {
      const response = await authService.register(
        name.trim(),
        email.trim(),
        password
      )

      if (response.success && response.data?.token) {
        setToken(response.data.token)
        navigate('/onboarding')
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Registration failed. Please try again.'
      )
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your secure account."
      subtitle="Start your SOC2 readiness journey in minutes."
      footerLink={{
        text: 'Already have an account?',
        cta: 'Log in',
        to: '/login',
      }}
    >
      <SocialButtons providers={socialProviders} labelPrefix="Sign up with" />
      <Divider text="Or continue with email" />
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}
      <AuthForm
        view="signup"
        name={name}
        email={email}
        password={password}
        confirmPassword={confirmPassword}
        rememberMe={false}
        termsAccepted={termsAccepted}
        primaryLabel={isSubmitting ? 'Creating account…' : 'Create account'}
        isSubmitting={isSubmitting}
        canSubmit={canSubmit}
        onNameChange={setName}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onConfirmPasswordChange={setConfirmPassword}
        onRememberChange={() => {}}
        onTermsChange={setTermsAccepted}
        onForgotClick={() => {}}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  )
}

export default SignUpPage

