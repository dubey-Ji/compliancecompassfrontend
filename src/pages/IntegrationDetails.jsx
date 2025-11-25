import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react'
import { integrationsData } from '../data/integrations'

const tabConfig = [
  { key: 'overview', label: 'Overview' },
  { key: 'setup', label: 'Setup' },
  { key: 'automatedControls', label: 'Automated Controls' },
  { key: 'syncHistory', label: 'Sync History' },
  { key: 'dataAccess', label: 'Data Access' },
]

const statusBannerConfig = {
  connected: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: CheckCircle2,
    text: '✅ Connected',
    actionLabel: 'Sync Now',
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    icon: AlertCircle,
    text: '❌ Sync Error',
    actionLabel: 'Reconnect',
  },
  needs_attention: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: AlertTriangle,
    text: '⚠️ Needs Attention',
    actionLabel: 'Review',
  },
  not_connected: {
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    icon: Clock,
    text: 'Not Connected',
    actionLabel: 'Connect Now',
  },
}

function IntegrationDetails() {
  const { integrationId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const integration = integrationsData.find((item) => item.id === integrationId)
  const [activeTab, setActiveTab] = useState(location.state?.tab || 'overview')
  const [isSyncing, setIsSyncing] = useState(false)

  useEffect(() => {
    if (!integration) {
      navigate('/dashboard/integrations')
    }
  }, [integration, navigate])

  const lastSynced = integration?.syncHistory?.find((entry) => entry.status === 'success')?.timeAgo

  const banner = integration ? statusBannerConfig[integration.status] : null

  const tabContent = useMemo(() => {
    if (!integration) return null

    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900">What this automates</h3>
              <ul className="space-y-3">
                {integration.automates?.map((item) => (
                  <li key={item} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                    <p className="text-sm text-slate-600">{item}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900">Controls Powered</h3>
              <div className="space-y-3">
                {integration.controlsPowered?.map((control) => (
                  <Link
                    key={control.id}
                    to={`/controls/${control.id}`}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 transition"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">{control.id}</p>
                      <p className="text-sm text-slate-500">{control.name}</p>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-slate-400 rotate-180" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )
      case 'setup':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h3 className="text-base font-semibold text-slate-900">OAuth Mode</h3>
              <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold hover:bg-slate-50 transition">
                <img src={integration.logo} alt="" className="w-5 h-5 object-contain" />
                Connect via {integration.name}
              </button>
              <div>
                <p className="text-xs uppercase text-slate-500 mb-2">Permissions Requested</p>
                <ul className="space-y-2 text-sm text-slate-600">
                  {integration.credentials?.oauth?.permissions?.map((permission) => (
                    <li key={permission} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2" />
                      {permission}
                    </li>
                  )) || <p className="text-slate-400">No OAuth scopes required.</p>}
                </ul>
              </div>
            </section>
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
              <h3 className="text-base font-semibold text-slate-900">API / Key Mode</h3>
              {integration.credentials?.apiKey?.fields ? (
                <form className="space-y-4">
                  {integration.credentials.apiKey.fields.map((field) => (
                    <div key={field} className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">{field}</label>
                      <input
                        type="text"
                        placeholder={`Enter ${field}`}
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    className="w-full py-2.5 rounded-lg bg-indigo-900 text-white text-sm font-semibold hover:bg-indigo-800"
                  >
                    Save Credentials
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600">Connect via AWS steps:</p>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600">
                    {integration.credentials?.aws?.steps?.map((step) => (
                      <li key={step}>{step}</li>
                    )) || <li>No manual steps required.</li>}
                  </ol>
                </div>
              )}
            </section>
          </div>
        )
      case 'automatedControls':
        return (
          <section className="bg-white border border-slate-200 rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
                    <th className="px-6 py-3 font-medium">Control ID</th>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Last Result</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {integration.automatedControls?.map((control) => (
                    <tr key={control.id} className="border-b border-slate-100">
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">{control.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{control.name}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${
                            control.result === 'pass'
                              ? 'text-green-600 bg-green-50 border border-green-200'
                              : control.result === 'fail'
                                ? 'text-red-600 bg-red-50 border border-red-200'
                                : 'text-amber-600 bg-amber-50 border border-amber-200'
                          }`}
                        >
                          {control.result === 'pass'
                            ? 'PASS'
                            : control.result === 'fail'
                              ? 'FAIL'
                              : 'PENDING'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-indigo-600 font-medium">
                        <Link to={`/controls/${control.id}`}>View Details</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      case 'syncHistory':
        return (
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="relative pl-6">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-slate-200" />
              <div className="space-y-6">
                {integration.syncHistory?.map((entry, index) => (
                  <div key={`${entry.message}-${index}`} className="relative pl-6">
                    <div
                      className={`absolute left-[-10px] top-1.5 w-3 h-3 rounded-full border ${
                        entry.status === 'success'
                          ? 'bg-green-500 border-green-200'
                          : entry.status === 'error'
                            ? 'bg-red-500 border-red-200'
                            : 'bg-amber-500 border-amber-200'
                      }`}
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-900">{entry.message}</p>
                      <span className="text-xs text-slate-400">{entry.timeAgo}</span>
                    </div>
                    <p className="text-sm text-slate-500">{entry.details}</p>
                  </div>
                )) || <p className="text-sm text-slate-500">No sync activity yet.</p>}
              </div>
            </div>
          </section>
        )
      case 'dataAccess':
        return (
          <div className="space-y-6">
            <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900">Data Usage</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {integration.dataAccess?.reads?.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500">
                {integration.dataAccess?.disclaimer || 'We never access sensitive payloads.'}
              </p>
            </section>
            <section className="bg-white border border-red-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-red-600">Danger Zone</h3>
              <p className="text-sm text-slate-600">
                Delete all stored integration data. This action cannot be undone.
              </p>
              <button className="px-4 py-2 rounded-lg border border-red-200 text-sm font-semibold text-red-600 hover:bg-red-50">
                Delete Integration Data
              </button>
            </section>
          </div>
        )
      default:
        return null
    }
  }, [activeTab, integration])

  if (!integration) {
    return null
  }

  const handleBannerAction = () => {
    if (integration.status === 'connected') {
      setIsSyncing(true)
      setTimeout(() => setIsSyncing(false), 1500)
    } else {
      setActiveTab('setup')
    }
  }

  return (
    <div className="p-6">
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Zone A: Header */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/dashboard/integrations')}
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Integrations
          </button>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <img
                src={integration.logo}
                alt={`${integration.name} logo`}
                className="w-12 h-12 rounded-xl border border-slate-200 p-1 bg-white object-contain"
              />
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">{integration.name} Integration</h1>
                <p className="text-base text-slate-500">
                  Automates change management, PR controls, and branch protection checks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Zone B: Connection Banner */}
        {banner && (
          <div
            className={`rounded-2xl border ${banner.bg} ${banner.border} p-5 flex flex-wrap gap-4 items-center justify-between`}
          >
            {(() => {
              const BannerIcon = banner.icon
              return (
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <BannerIcon className="w-5 h-5 text-current" />
                  <p className="font-medium">
                    {banner.text}
                    {integration.status === 'connected' && (
                      <span className="text-slate-500">
                        {' '}
                        • Last synced {isSyncing ? 'just now' : lastSynced || 'recently'}
                      </span>
                    )}
                    {integration.status === 'error' && <span className="text-slate-500">: Token revoked</span>}
                    {integration.status === 'needs_attention' && (
                      <span className="text-slate-500">: {integration.attentionMessage || 'Re-auth soon'}</span>
                    )}
                    {integration.status === 'not_connected' && (
                      <span className="text-slate-500">
                        : Connect {integration.name} to enable automated checks.
                      </span>
                    )}
                  </p>
                </div>
              )
            })()}
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <button
                onClick={handleBannerAction}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${
                  integration.status === 'connected'
                    ? 'border border-indigo-200 text-indigo-900 bg-white hover:bg-indigo-50'
                    : 'bg-indigo-900 text-white hover:bg-indigo-800'
                }`}
              >
                {integration.status === 'connected' && (
                  <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                )}
                {banner.actionLabel}
              </button>
            </div>
          </div>
        )}

        {/* Zone C: Tabs */}
        <div>
          <div className="flex flex-wrap border-b border-slate-200">
            {tabConfig.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`mr-6 pb-3 text-sm font-medium border-b-2 ${
                  activeTab === tab.key
                    ? 'text-indigo-900 border-indigo-600'
                    : 'text-slate-500 border-transparent hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-6">{tabContent}</div>
        </div>
      </div>
    </div>
  )
}

export default IntegrationDetails

