import CheckboxField from './CheckboxField'
import Hint from './Hint'
import InlineActions from './InlineActions'
import PrimaryButton from './PrimaryButton'
import TextField from './TextField'

function AuthForm({
  view,
  name,
  email,
  password,
  confirmPassword,
  rememberMe,
  termsAccepted,
  primaryLabel,
  isSubmitting,
  canSubmit,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onRememberChange,
  onTermsChange,
  onForgotClick,
  onSubmit,
}) {
  return (
    <form className="form-stack" onSubmit={onSubmit}>
      {view === 'signup' && (
        <TextField
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          required
        />
      )}

      <TextField
        label="Work Email"
        type="email"
        placeholder="you@company.com"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        required
      />

      {(view === 'signup' || view === 'login') && (
        <TextField
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          required
          minLength={8}
        />
      )}

      {view === 'signup' && (
        <TextField
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(event) => onConfirmPasswordChange(event.target.value)}
          required
          minLength={8}
        />
      )}

      {view === 'signup' && (
        <CheckboxField
          checked={termsAccepted}
          onChange={onTermsChange}
          required
        >
          I agree to the <a href="#">Terms of Service</a> and{' '}
          <a href="#">Privacy Policy</a>.
        </CheckboxField>
      )}

      {view === 'login' && (
        <InlineActions
          rememberChecked={rememberMe}
          onRememberChange={onRememberChange}
          onForgotClick={onForgotClick}
        />
      )}

      {view === 'forgot' && (
        <Hint>We&apos;ll send a secure link to reset your password.</Hint>
      )}

      <PrimaryButton disabled={!canSubmit || isSubmitting} loading={isSubmitting}>
        {primaryLabel}
      </PrimaryButton>
    </form>
  )
}

export default AuthForm

