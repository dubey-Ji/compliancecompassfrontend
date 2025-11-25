import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ChevronRight,
  Download,
  Lock,
  Sparkles,
  Zap,
} from 'lucide-react'

const readinessScore = 62
const statusStats = [
  { label: 'Passed', value: 18, color: 'text-green-700' },
  { label: 'In Progress', value: 22, color: 'text-amber-700' },
  { label: 'Failed', value: 8, color: 'text-red-700' },
  { label: 'Not Started', value: 12, color: 'text-slate-500' },
  { label: 'Total Controls', value: 60, color: 'text-slate-900' },
]

const categoryBreakdown = [
  { name: 'Access Control', score: 68, passed: 4, failed: 2 },
  { name: 'Change Management', score: 58, passed: 3, failed: 3 },
  { name: 'Incident Response', score: 74, passed: 6, failed: 1 },
  { name: 'Vendor Management', score: 46, passed: 2, failed: 4 },
  { name: 'Logging & Monitoring', score: 63, passed: 5, failed: 2 },
  { name: 'Business Continuity', score: 52, passed: 3, failed: 3 },
]

const criticalIssues = [
  { control: 'CC6.2 MFA Enforcement', reason: 'Required for audit.' },
  { control: 'CC8.1 Change Approval', reason: 'No documented reviewer.' },
  { control: 'CC7.3 Incident SLAs', reason: 'Runbooks missing responder list.' },
]

const evidenceGaps = [
  { control: 'CC8.1 Change Approval', requirement: '1 Item Required' },
  { control: 'CC6.3 Least Privilege', requirement: '2 Items Required' },
  { control: 'CC9.2 Backup Validation', requirement: '1 Item Required' },
]

const gapAnalysisRows = [
  {
    severity: 'Critical',
    control: 'CC6.3 Least Privilege',
    reason: 'Too many admins in production repo.',
    fix: 'Restrict admin permissions in GitHub.',
  },
  {
    severity: 'Major',
    control: 'CC8.1 Change Approval',
    reason: 'No linked evidence for approvals.',
    fix: 'Enforce PR review template and upload approvals.',
  },
  {
    severity: 'Major',
    control: 'CC9.2 Backup Validation',
    reason: 'No monthly restore test record.',
    fix: 'Run restore test and attach execution log.',
  },
  {
    severity: 'Minor',
    control: 'CC7.4 Incident Metrics',
    reason: 'MTTR tracking missing for last quarter.',
    fix: 'Enable incident metrics export in PagerDuty.',
  },
]

const exportFormats = [
  { id: 'internal', label: 'PDF - Internal', desc: 'Includes remediation owners.' },
  { id: 'auditor', label: 'PDF - Auditor', desc: 'Clean download for attestations.' },
  { id: 'csv', label: 'CSV - Raw Data', desc: 'All controls with statuses.' },
]

function ReportsPage() {
  const [auditorView, setAuditorView] = useState(false)
  const [activeTab, setActiveTab] = useState('summary')
  const [exportModalOpen, setExportModalOpen] = useState(false)
  const [exportFormat, setExportFormat] = useState('auditor')
  const [exportOptions, setExportOptions] = useState({
    evidenceLinks: true,
    timestampLog: false,
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [scoreProgress, setScoreProgress] = useState(0)

  useEffect(() => {
    let rafId
    const duration = 900
    const start = performance.now()

    const animate = (now) => {
      const elapsed = Math.min((now - start) / duration, 1)
      setScoreProgress(Math.round(elapsed * readinessScore))
      if (elapsed < 1) {
        rafId = requestAnimationFrame(animate)
      }
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const circumference = useMemo(() => 2 * Math.PI * 70, [])
  const progressOffset = circumference - (scoreProgress / 100) * circumference

  const handleGenerateReport = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setExportModalOpen(false)
    }, 1800)
  }

  const toggleOption = (key) => {
    setExportOptions((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const renderSummaryView = () => (
    <div className="space-y-8">
      {/* Zone B */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-6">
            <div className="relative flex items-center justify-center">
              <svg className="w-56 h-56" viewBox="0 0 160 160">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="14"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={progressOffset}
                  style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
                />
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  className="text-4xl font-semibold fill-slate-900"
                >
                  {scoreProgress}%
                </text>
              </svg>
              <span className="absolute bottom-4 px-3 py-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full">
                Moderate Progress
              </span>
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">Key gaps must be resolved before audit.</p>
              <p className="text-sm text-slate-500 mt-1">
                Focus remediation on failed and unstarted controls to unlock readiness.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {statusStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 bg-slate-50 border border-slate-200 rounded-xl p-4"
              >
                <span className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone C */}
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Category Breakdown</h3>
          <p className="text-sm text-slate-500">Assess how each control family contributes to readiness.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoryBreakdown.map((category) => (
            <div key={category.name} className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-medium text-slate-900">{category.name}</p>
                <span className="text-sm font-semibold text-slate-500">{category.score}%</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{ width: `${category.score}%` }} />
                </div>
                <p className="text-xs text-slate-500">
                  {category.passed} Passed • {category.failed} Failed
                </p>
              </div>
              <button className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                View Controls
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Zone D */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="text-base font-semibold text-slate-900">Critical Issues Blocking Readiness</h3>
        </div>
        <div className="space-y-3">
          {criticalIssues.map((issue) => (
            <div
              key={issue.control}
              className="bg-red-50 border border-red-100 rounded-lg p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-red-700">{issue.control}</p>
                <p className="text-sm text-red-600">{issue.reason}</p>
              </div>
              {!auditorView && (
                <button className="px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                  Fix
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Zone E */}
      {!auditorView && (
        <section className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">Automation Opportunities</p>
              <p className="text-sm text-slate-600">
                Connecting GitHub will automatically satisfy 3 controls including Branch Protection and PR Reviews.
              </p>
            </div>
          </div>
          <div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-900 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-indigo-800 transition-colors">
              <Zap className="w-4 h-4" />
              Connect GitHub
            </button>
          </div>
        </section>
      )}

      {/* Zone F */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Evidence Gaps</h3>
            <p className="text-sm text-slate-500">Provide the missing artifacts to unlock these controls.</p>
          </div>
          {auditorView && (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Lock className="w-4 h-4 text-slate-400" />
              Immutable evidence view
            </div>
          )}
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-6 py-3">Control</th>
                <th className="px-6 py-3">Requirement</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {evidenceGaps.map((gap) => (
                <tr key={gap.control}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {auditorView && <Lock className="w-4 h-4 text-slate-400" />}
                      <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                        {gap.control}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{gap.requirement}</td>
                  <td className="px-6 py-4">
                    {!auditorView ? (
                      <button className="ml-auto px-3 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:border-indigo-300 hover:text-indigo-700 transition-colors">
                        Upload Evidence
                      </button>
                    ) : (
                      <span className="text-sm text-slate-400">Locked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )

  const renderGapAnalysis = () => (
    <section className="bg-white border border-slate-200 rounded-2xl">
      <header className="px-6 py-4 border-b border-slate-200">
        <h3 className="text-base font-semibold text-slate-900">Detailed Gap Analysis</h3>
        <p className="text-sm text-slate-500 mt-1">
          Prioritized remediation list with recommended actions.
        </p>
      </header>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
            <tr>
              <th className="px-6 py-3">Severity</th>
              <th className="px-6 py-3">Control</th>
              <th className="px-6 py-3">Gap Reason</th>
              <th className="px-6 py-3">Suggested Fix</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {gapAnalysisRows.map((row) => (
              <tr key={row.control} className="align-top">
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${
                      row.severity === 'Critical'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : row.severity === 'Major'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-green-50 text-green-700 border border-green-200'
                    }`}
                  >
                    {row.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-slate-900">{row.control}</p>
                  <p className="text-xs text-slate-500">SOC 2 CC</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">{row.reason}</td>
                <td className="px-6 py-4 text-sm text-slate-700">{row.fix}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button className="px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:border-indigo-300 hover:text-indigo-700 transition-colors">
                      View Permissions
                    </button>
                    {!auditorView && (
                      <button className="px-3 py-2 text-xs font-medium text-white bg-indigo-900 rounded-lg hover:bg-indigo-800 transition-colors">
                        Assign Owner
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )

  return (
    <div className="p-6 space-y-6">
      {/* Zone A */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Readiness Report</h1>
              <p className="text-sm text-slate-500">Your current SOC 2 readiness status and next steps.</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">Last Generated: March 12, 2025 – 3:42 PM</p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">Auditor View Mode</span>
            <button
              onClick={() => setAuditorView((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                auditorView ? 'bg-indigo-900' : 'bg-slate-200'
              }`}
              aria-pressed={auditorView}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  auditorView ? 'translate-x-5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <button
            onClick={() => setExportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-900 rounded-lg shadow-sm hover:bg-indigo-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Report
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'summary', label: 'Readiness Summary' },
          { id: 'gaps', label: 'Gap Analysis' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-full border ${
              activeTab === tab.id
                ? 'bg-white border-indigo-200 text-indigo-900'
                : 'bg-transparent border-slate-200 text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'summary' ? renderSummaryView() : renderGapAnalysis()}

      {exportModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">Export Readiness Report</h2>
            </div>
            <div className="px-6 py-5 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-700">Format</p>
                <div className="grid gap-3">
                  {exportFormats.map((format) => (
                    <button
                      key={format.id}
                      onClick={() => setExportFormat(format.id)}
                      className={`text-left p-4 border rounded-xl transition-colors ${
                        exportFormat === format.id
                          ? 'border-indigo-300 bg-indigo-50'
                          : 'border-slate-200 hover:border-indigo-200'
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-900">{format.label}</p>
                      <p className="text-xs text-slate-500 mt-1">{format.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-700">Include</p>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={exportOptions.evidenceLinks}
                    onChange={() => toggleOption('evidenceLinks')}
                    className="rounded border-slate-300 text-indigo-900 focus:ring-indigo-900"
                  />
                  <span className="text-sm text-slate-600">Evidence Links</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={exportOptions.timestampLog}
                    onChange={() => toggleOption('timestampLog')}
                    className="rounded border-slate-300 text-indigo-900 focus:ring-indigo-900"
                  />
                  <span className="text-sm text-slate-600">Timestamp Log</span>
                </label>
              </div>
              {isGenerating && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-indigo-900 border-t-transparent rounded-full animate-spin" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Generating report...</p>
                    <p className="text-xs text-slate-500">This may take up to 10 seconds.</p>
                  </div>
                </div>
              )}
            </div>
            <div className="px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
              <button
                onClick={() => setExportModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                disabled={isGenerating}
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateReport}
                className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 rounded-lg shadow-sm hover:bg-indigo-800 transition-colors disabled:opacity-60"
                disabled={isGenerating}
              >
                Generate PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReportsPage


