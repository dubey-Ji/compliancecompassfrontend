function PrimaryButton({ disabled, loading, children }) {
  return (
    <button type="submit" className="primary-btn" disabled={disabled}>
      {loading && <span className="spinner" />}
      {children}
    </button>
  )
}

export default PrimaryButton

