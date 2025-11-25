function InlineActions({
  rememberChecked,
  onRememberChange,
  onForgotClick,
  rememberLabel = 'Remember me',
  forgotLabel = 'Forgot password?',
}) {
  return (
    <div className="form-inline">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={rememberChecked}
          onChange={(event) => onRememberChange(event.target.checked)}
        />
        <span>{rememberLabel}</span>
      </label>
      <button type="button" className="link-inline" onClick={onForgotClick}>
        {forgotLabel}
      </button>
    </div>
  )
}

export default InlineActions

