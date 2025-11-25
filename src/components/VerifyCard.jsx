import Hint from './Hint'
import LinkButton from './LinkButton'

function VerifyCard({ onResend, onBack }) {
  return (
    <div className="verify-card">
      <div className="mail-icon" aria-hidden="true">
        <svg viewBox="0 0 64 64">
          <rect x="8" y="16" width="48" height="32" rx="6" />
          <polyline points="8,20 32,36 56,20" />
          <polyline points="16,44 32,32 48,44" />
        </svg>
      </div>
      <Hint large>
        Didn&apos;t receive the email? <LinkButton onClick={onResend}>Click to resend</LinkButton>
      </Hint>
      <button type="button" className="secondary-btn" onClick={onBack}>
        Back to Log In
      </button>
    </div>
  )
}

export default VerifyCard

