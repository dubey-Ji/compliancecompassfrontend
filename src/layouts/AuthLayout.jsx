import BrandChip from '../components/BrandChip'
import FooterPrompt from '../components/FooterPrompt'
import LinkButton from '../components/LinkButton'
import PanelHeader from '../components/PanelHeader'
import TrustBadge from '../components/TrustBadge'

function AuthLayout({
  title,
  subtitle,
  highlight,
  footerLink,
  backLink,
  children,
}) {
  return (
    <div className="auth-shell">
      <main className="auth-left">
        <BrandChip />
        <div className="panel">
          <PanelHeader title={title} subtitle={subtitle} highlight={highlight} />

          <section className="panel-body">{children}</section>

          {footerLink && (
            <FooterPrompt text={footerLink.text} cta={footerLink.cta} to={footerLink.to} />
          )}

          {backLink && (
            <div className="panel-footer">
              <LinkButton onClick={backLink.onClick}>
                {backLink.label || '< Back'}
              </LinkButton>
            </div>
          )}
        </div>
      </main>

      <TrustBadge />
    </div>
  )
}

export default AuthLayout

