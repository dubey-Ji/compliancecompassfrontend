import {
  Github,
  Mail,
  FileCheck,
  CheckCircle2,
  Clock,
  XCircle,
  Circle,
  Download,
  ExternalLink,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const stats = {
    total: 60,
    passed: 5,
    inProgress: 10,
    failed: 2,
    notStarted: 43,
  }

  const readiness = Math.round(
    ((stats.passed / stats.total) * 100 + (stats.inProgress / stats.total) * 50) * 10
  ) / 10

  const nextActions = [
    {
      icon: Github,
      title: 'Connect GitHub',
      subtext: 'Enable automated code review checks.',
      action: 'Connect',
      type: 'integration',
    },
    {
      icon: Mail,
      title: 'Connect Google Workspace',
      subtext: 'Verify MFA enforcement.',
      action: 'Connect',
      type: 'integration',
    },
    {
      icon: FileCheck,
      title: 'Review Control CC6.2',
      subtext: 'MFA Enforcement is not started.',
      action: 'Review',
      type: 'task',
    },
  ]

  const systems = [
    { name: 'Google Workspace', status: 'configured' },
    { name: 'AWS', status: 'not-configured' },
    { name: 'GitHub', status: 'configured' },
  ]

  const integrations = [
    { name: 'GitHub', status: 'connected', lastSync: '2h ago' },
    { name: 'Google WS', status: 'not-connected' },
    { name: 'AWS', status: 'not-connected' },
  ]

  const recentActivity = [
    { event: 'Initial control set generated', user: 'System', time: '5 mins ago' },
    { event: 'Project created: Acme SOC2', user: 'You', time: '10 mins ago' },
    { event: 'Onboarding completed', user: 'You', time: '15 mins ago' },
  ]

  const handleActionClick = (action, title) => {
    if (action === 'Connect') {
      // Simulated toast - in real app, use a toast library
      alert(`Navigating to Integrations...`)
    } else {
      // Navigate to control review
      alert(`Opening ${title}...`)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Zone 1: Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Acme SOC2 Project</h1>
          <p className="text-sm text-slate-500 mt-1">
            Target: SOC2 Type II • Created: Nov 21, 2025
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
            Status: In Progress
          </span>
          <button className="px-4 py-2 bg-indigo-900 text-white rounded-lg hover:bg-indigo-800 transition-colors text-sm font-medium"
          onClick={() => navigate('/controls')}>
            View Controls
          </button>
          <button
            disabled
            className="px-4 py-2 border border-slate-300 text-slate-400 rounded-lg cursor-not-allowed text-sm font-medium"
          >
            Download Report
          </button>
        </div>
      </div>

      {/* Zone 2: Readiness Summary */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Readiness Summary</h2>
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
          {/* Circular Progress */}
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-slate-200"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(readiness / 100) * 351.86} 351.86`}
                  className="text-indigo-600"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-900">{readiness}%</div>
                  <div className="text-xs text-slate-500">Ready</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
                <div className="text-sm text-slate-500">Total Controls</div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div className="text-2xl font-bold text-slate-900">{stats.passed}</div>
                </div>
                <div className="text-sm text-slate-500">Passed</div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <div className="text-2xl font-bold text-slate-900">{stats.inProgress}</div>
                </div>
                <div className="text-sm text-slate-500">In Progress</div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="text-2xl font-bold text-slate-900">{stats.failed}</div>
                </div>
                <div className="text-sm text-slate-500">Failed</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="flex h-3 rounded-full overflow-hidden bg-slate-100">
              <div
                className="bg-green-500"
                style={{ width: `${(stats.passed / stats.total) * 100}%` }}
              />
              <div
                className="bg-amber-500"
                style={{ width: `${(stats.inProgress / stats.total) * 100}%` }}
              />
              <div
                className="bg-red-500"
                style={{ width: `${(stats.failed / stats.total) * 100}%` }}
              />
              <div
                className="bg-slate-300"
                style={{ width: `${(stats.notStarted / stats.total) * 100}%` }}
              />
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Passed
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                In Progress
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                Failed
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                Not Started ({stats.notStarted})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone 3 & 4: Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Zone 3: Next Actions */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recommended Actions</h2>
          <div className="space-y-3">
            {nextActions.map((action, idx) => {
              const Icon = action.icon
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                  onClick={() => handleActionClick(action.action, action.title)}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                    <Icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-slate-900">{action.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{action.subtext}</p>
                  </div>
                  <button className="flex-shrink-0 px-3 py-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors">
                    {action.action}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Zone 4: Systems & Integrations */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Systems Card */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Systems in Scope</h2>
            <div className="space-y-3">
              {systems.map((system, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                >
                  <span className="text-sm text-slate-900">{system.name}</span>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                      system.status === 'configured'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {system.status === 'configured' ? 'Configured' : 'Not Configured'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Integrations Card */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Integrations Status</h2>
            <div className="space-y-3">
              {integrations.map((integration, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        integration.status === 'connected' ? 'bg-green-500' : 'bg-slate-300'
                      }`}
                    />
                    <span className="text-sm text-slate-900">{integration.name}</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {integration.status === 'connected'
                      ? `Connected - Synced ${integration.lastSync}`
                      : 'Not Connected'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Zone 5: Recent Activity */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">Event</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">User</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-700">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity, idx) => (
                <tr key={idx} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 px-4 text-sm text-slate-900">{activity.event}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{activity.user}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{activity.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

