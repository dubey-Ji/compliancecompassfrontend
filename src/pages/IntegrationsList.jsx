import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  Filter,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { integrationMetrics, integrationsData } from '../data/integrations'

const statusConfig = {
  connected: { label: 'Connected', badge: 'text-green-600 bg-green-50 border-green-200' },
  error: { label: 'Error', badge: 'text-red-600 bg-red-50 border-red-200' },
  needs_attention: {
    label: 'Needs Attention',
    badge: 'text-amber-600 bg-amber-50 border-amber-200',
  },
  not_connected: {
    label: 'Not Connected',
    badge: 'text-slate-500 bg-slate-100 border-slate-200',
  },
}

const statusFilterOptions = [
  { value: 'all', label: 'Status: All' },
  { value: 'connected', label: 'Connected' },
  { value: 'error', label: 'Errors' },
  { value: 'needs_attention', label: 'Needs Attention' },
  { value: 'not_connected', label: 'Not Connected' },
]

const categoryOptions = [
  { value: 'all', label: 'Category: All' },
  { value: 'Infrastructure', label: 'Infrastructure' },
  { value: 'Identity', label: 'Identity' },
  { value: 'Version Control', label: 'Version Control' },
  { value: 'Workflow', label: 'Workflow' },
  { value: 'Monitoring', label: 'Monitoring' },
  { value: 'Collaboration', label: 'Collaboration' },
]

const sortOptions = [
  { value: 'impact', label: 'Most Impactful' },
  { value: 'alpha', label: 'Alphabetical' },
]

function IntegrationsList() {
  const navigate = useNavigate()
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('impact')
  const [searchQuery, setSearchQuery] = useState('')
  const [syncingId, setSyncingId] = useState(null)

  const recommendedIntegrations = integrationsData.filter((integration) => integration.recommended)

  const filteredIntegrations = useMemo(() => {
    let list = [...integrationsData]

    if (statusFilter !== 'all') {
      list = list.filter((integration) => integration.status === statusFilter)
    }

    if (categoryFilter !== 'all') {
      list = list.filter((integration) => integration.category === categoryFilter)
    }

    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase()
      list = list.filter(
        (integration) =>
          integration.name.toLowerCase().includes(term) ||
          integration.description.toLowerCase().includes(term)
      )
    }

    if (sortBy === 'impact') {
      list.sort((a, b) => (b.impactScore || 0) - (a.impactScore || 0))
    } else {
      list.sort((a, b) => a.name.localeCompare(b.name))
    }

    return list
  }, [statusFilter, categoryFilter, searchQuery, sortBy])

  const handleConnect = (integration) => {
    navigate(`/dashboard/integrations/${integration.id}`, { state: { tab: 'setup' } })
  }

  const handleManage = (integration) => {
    navigate(`/dashboard/integrations/${integration.id}`)
  }

  const handleSync = (integration) => {
    setSyncingId(integration.id)
    setTimeout(() => setSyncingId(null), 1500)
  }

  const renderCardFooter = (integration) => {
    if (integration.status === 'connected') {
      return (
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleManage(integration)}
            className="flex-1 py-2.5 text-sm font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
          >
            Manage
          </button>
          <button
            onClick={() => handleSync(integration)}
            className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:text-indigo-700 hover:border-indigo-200 transition-colors"
            aria-label="Sync Now"
          >
            <RefreshCw
              className={`w-4 h-4 ${syncingId === integration.id ? 'animate-spin text-indigo-600' : ''}`}
            />
          </button>
        </div>
      )
    }

    if (integration.status === 'error') {
      return (
        <button
          onClick={() => handleConnect(integration)}
          className="w-full py-2.5 text-sm font-semibold rounded-lg border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
        >
          Reconnect
        </button>
      )
    }

    return (
      <button
        onClick={() => handleConnect(integration)}
        className="w-full py-2.5 text-sm font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
      >
        Connect
      </button>
    )
  }

  const renderEmptyState = () => (
    <div className="col-span-full flex flex-col items-center justify-center gap-4 bg-white border border-dashed border-slate-200 rounded-2xl py-16">
      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-4xl">
        🔌
      </div>
      <div className="text-center max-w-lg space-y-2">
        <p className="text-xl font-semibold text-slate-900">Let&apos;s automate your compliance</p>
        <p className="text-sm text-slate-500">
          Connecting GitHub or AWS allows automatic evidence collection and unlocks high-value
          controls in minutes.
        </p>
      </div>
      <div className="flex gap-3 flex-wrap justify-center">
        <button
          onClick={() => handleConnect(integrationsData.find((item) => item.id === 'github'))}
          className="px-4 py-2 rounded-lg bg-indigo-900 text-white text-sm font-medium hover:bg-indigo-800"
        >
          Connect GitHub
        </button>
        <button
          onClick={() => handleConnect(integrationsData.find((item) => item.id === 'aws'))}
          className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Connect AWS
        </button>
      </div>
    </div>
  )

  return (
    <div className="p-6">
      <div className="space-y-6 mx-auto">
        {/* Zone A: Header */}
        <div className="space-y-2">
          {/* <p className="text-sm font-medium text-indigo-600">Automation Engine</p> */}
          <h1 className="text-3xl font-semibold text-slate-900">Integrations</h1>
          <p className="text-base text-slate-500">
            Connect systems to automate evidence collection and compliance checks.
          </p>
        </div>

        {/* Zone B: Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Automatable Controls', value: integrationMetrics.controlsUnlocked },
            { label: 'Systems Active', value: integrationMetrics.systemsActive },
            { label: 'High-Value Integrations Pending', value: integrationMetrics.pendingValue },
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-1"
            >
              <span className="text-xs uppercase tracking-wide text-slate-500">{metric.label}</span>
              <span className="text-2xl font-semibold text-slate-900">{metric.value}</span>
            </div>
          ))}
        </div>

        {/* Zone C: Recommended */}
        {recommendedIntegrations.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h2 className="text-lg font-semibold text-slate-900">Recommended for SOC 2 Readiness</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendedIntegrations.map((integration) => (
                <article
                  key={integration.id}
                  className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white border border-indigo-100 flex items-center justify-center">
                        <img
                          src={integration.logo}
                          alt={`${integration.name} logo`}
                          className="w-8 h-8 object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-slate-900">{integration.name}</p>
                        <p className="text-sm text-slate-600">
                          Automates code reviews & branch protection.
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-white text-indigo-700 border border-indigo-100">
                      Unlocks {integration.controlsUnlocked} Controls
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <ShieldCheck className="w-4 h-4 text-indigo-600" />
                      <span>Automates code reviews & branch protection.</span>
                    </div>
                    <button
                      onClick={() => handleConnect(integration)}
                      className="px-5 py-2 rounded-lg bg-indigo-900 text-white text-sm font-medium hover:bg-indigo-800 transition-colors"
                    >
                      Connect
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Zone D: Filters & Search */}
        <div className="sticky top-16 z-20 bg-white border-y border-slate-200 -mx-6 px-6 py-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Filter className="w-4 h-4" />
              Filters
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {statusFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search integrations..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Zone E: Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.length === 0
            ? renderEmptyState()
            : filteredIntegrations.map((integration) => {
                const status = statusConfig[integration.status]
                return (
                  <article
                    key={integration.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col gap-4 hover:shadow-md transition-all"
                  >
                    <header className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden">
                          <img
                            src={integration.logo}
                            alt={`${integration.name} logo`}
                            className="w-8 h-8 object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">{integration.name}</h3>
                          <p className="text-sm text-slate-500">{integration.category}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${status.badge}`}
                      >
                        {syncingId === integration.id ? 'Syncing...' : status.label}
                      </span>
                    </header>
                    <div className="space-y-3">
                      <p className="text-sm text-slate-600">{integration.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {integration.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-1">{renderCardFooter(integration)}</div>
                  </article>
                )
              })}
        </div>
      </div>
    </div>
  )
}

export default IntegrationsList

