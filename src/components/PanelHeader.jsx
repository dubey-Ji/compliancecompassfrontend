function PanelHeader({ title, subtitle, highlight }) {
  return (
    <header className="panel-head">
      <h1>{title}</h1>
      {subtitle && (
        <p>
          {subtitle}
          {highlight}
        </p>
      )}
    </header>
  )
}

export default PanelHeader

