import { Link } from 'react-router-dom'

function FooterPrompt({ text, cta, onAction, to }) {
  return (
    <footer className="panel-footer">
      <p>
        {text}{' '}
        {to ? (
          <Link to={to}>{cta}</Link>
        ) : (
          <button type="button" onClick={onAction}>
            {cta}
          </button>
        )}
      </p>
    </footer>
  )
}

export default FooterPrompt

