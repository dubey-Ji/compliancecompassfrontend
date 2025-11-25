function Hint({ children, large }) {
  const className = large ? 'hint large' : 'hint'
  return <p className={className}>{children}</p>
}

export default Hint

