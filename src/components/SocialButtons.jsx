function SocialButtons({ providers, labelPrefix }) {
  return (
    <div className="social-grid">
      {providers.map((provider) => (
        <button key={provider.id} type="button" className="social-btn">
          <span className="icon">{provider.icon}</span>
          {labelPrefix} {provider.label} <span className="text-xs text-gray-500">coming soon</span>
        </button>
      ))}
    </div>
  )
}

export default SocialButtons

