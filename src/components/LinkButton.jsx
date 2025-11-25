function LinkButton({ children, onClick }) {
  return (
    <button type="button" className="link-inline" onClick={onClick}>
      {children}
    </button>
  )
}

export default LinkButton

