import { useMemo, useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronRight,
  Plug,
  UploadCloud,
  Link2,
  StickyNote,
  Play,
  Shield,
  CheckCircle2,
  XCircle,
  Clock3,
  CircleDashed,
  Info,
  Sparkles,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { STATUS_CONFIG, SEVERITY_CONFIG } from '../data/controls'
import { fetchControl, getCurrentProjectId, transformControl } from '../services/controlsService'

const evidenceIconMap = {
  file: UploadCloud,
  link: Link2,
  note: StickyNote,
}

const tabs = ['Overview', 'Evidence', 'Automation', 'Guidance']

function ControlDetails() {
  const { controlId } = useParams()
  const navigate = useNavigate()

  const [control, setControl] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('Overview')
  const [status, setStatus] = useState('Not Started')

  // Fetch control from API
  useEffect(() => {
    const loadControl = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const projectId = getCurrentProjectId()
        if (!projectId) {
          throw new Error('Project ID not found. Please select a project first.')
        }
        
        const backendControl = await fetchControl(projectId, controlId)
        
        if (!backendControl) {
          throw new Error('Control not found')
        }
        
        const transformedControl = transformControl(backendControl)
        setControl(transformedControl)
        setStatus(transformedControl.status)
      } catch (err) {
        console.error('Error fetching control:', err)
        setError(err.message || 'Failed to load control')
      } finally {
        setLoading(false)
      }
    }
    
    if (controlId) {
      loadControl()
    }
  }, [controlId])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-lg font-semibold text-slate-900">Loading control...</p>
        </div>
      </div>
    )
  }

  if (error || !control) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-semibold text-slate-900">
            {error || 'Control not found'}
          </p>
          <p className="mt-2 text-sm text-slate-500">Pick another control from the list.</p>
          <button
            onClick={() => navigate('/controls')}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-900 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Controls
          </button>
        </div>
      </div>
    )
  }

  const statusBadge = STATUS_CONFIG[status]
  const statusIconMap = { CheckCircle2, XCircle, Clock3, CircleDashed }
  const StatusIcon = statusBadge ? statusIconMap[statusBadge.icon] || CheckCircle2 : CheckCircle2

  const machineVerdictBadge = control.machineVerdictTone || 'bg-slate-100 text-slate-700'

  const primaryCta = control.automatable ? 'Run Automation' : 'Upload Evidence'

  const handleRunAutomation = () => {
    // Placeholder for future wiring
  }

  return (
    <div className="p-6">
      <div className="space-y-6">
        {/* Zone A: Page Header */}
        <div className="space-y-4">
          <Link
            to="/controls"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Controls
          </Link>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="font-mono text-xs text-slate-500">{control.id}</span>
                <ChevronRight className="h-3 w-3 text-slate-400" />
                <span className="text-slate-600">SOC 2 • Security</span>
              </div>
              <h1 className="text-3xl font-semibold text-slate-900">{control.title}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {control.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${SEVERITY_CONFIG[control.severity]}`}
                >
                  Severity: {control.severity}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300">
                Export Control
              </button>
              <button className="inline-flex items-center justify-center rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-800">
                Record Activity
              </button>
            </div>
          </div>
        </div>

        {/* Zone B: Status Ribbon */}
        <section className="rounded-2xl border-y border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase text-slate-500">Status</span>
              <div className="inline-flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusBadge?.badge}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {status}
                </span>
                <select
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {control.statusPicker.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase text-slate-500">Machine Verdict</span>
              <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${machineVerdictBadge}`}>
                {control.machineVerdict}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase text-slate-500">Last Checked</span>
              <span className="text-sm font-semibold text-slate-900">{control.lastChecked}</span>
            </div>
          </div>
        </section>

        {/* Zone C: Main Content */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Tabs */}
            <div className="flex flex-wrap border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-sm font-medium ${
                    activeTab === tab
                      ? 'border-b-2 border-indigo-600 text-indigo-900'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Overview' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Description</p>
                    <p className="mt-1 text-slate-700">{control.description}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Why it matters</p>
                    <p className="mt-1 text-slate-700">{control.whyItMatters}</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
                  <p className="text-sm font-medium text-slate-500">Relevant Systems</p>
                  <div className="flex flex-wrap gap-2">
                    {control.relevantSystems.map((system) => (
                      <span
                        key={system}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {system}
                      </span>
                    ))}
                  </div>
                </div>
                {control.integrationCallout && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Plug className="h-5 w-5 text-indigo-600" />
                      <div>
                        <p className="text-sm font-semibold text-indigo-900">Integration Ready</p>
                        <p className="mt-1 text-sm text-indigo-700">{control.integrationCallout}</p>
                        <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">
                          Connect Integration
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Evidence' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">
                    <UploadCloud className="h-4 w-4" />
                    Upload Evidence
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300">
                    <Link2 className="h-4 w-4" />
                    Add Link
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300">
                    <StickyNote className="h-4 w-4" />
                    Add Note
                  </button>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="grid grid-cols-[200px_1fr_120px_140px_80px] gap-4 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span>Type</span>
                    <span>Reference</span>
                    <span>Added By</span>
                    <span>Date</span>
                    <span className="text-right">Actions</span>
                  </div>
                  {control.evidence.length > 0 ? (
                    <div className="divide-y divide-slate-200">
                      {control.evidence.map((item) => {
                        const EvidenceIcon = evidenceIconMap[item.type] || UploadCloud
                        return (
                          <div
                            key={item.id}
                            className="grid grid-cols-[200px_1fr_120px_140px_80px] items-center gap-4 px-6 py-4 text-sm text-slate-700"
                          >
                            <div className="inline-flex items-center gap-2 text-slate-600">
                              <EvidenceIcon className="h-4 w-4" />
                              <span className="capitalize">{item.type}</span>
                            </div>
                            <span className="font-medium text-slate-900">{item.name}</span>
                            <div className="inline-flex items-center gap-2">
                              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-800">
                                {item.addedBy}
                              </span>
                              <span className="text-xs text-slate-500">Owner</span>
                            </div>
                            <span className="text-slate-500">{item.date}</span>
                            <div className="text-right text-indigo-600 text-xs font-medium">
                              View
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="px-6 py-12 text-center">
                      <p className="text-sm font-semibold text-slate-900">No evidence added yet.</p>
                      <p className="mt-2 text-sm text-slate-500">
                        Upload files, link systems, or leave a note to show progress.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'Automation' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{control.automationStatus}</p>
                      <p className="text-sm text-slate-500">
                        {control.automationResults.summary}
                      </p>
                    </div>
                    <button
                      onClick={handleRunAutomation}
                      className="inline-flex items-center gap-2 rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
                    >
                      <Play className="h-4 w-4" />
                      {primaryCta}
                    </button>
                  </div>
                  {control.automationIntegrations.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-xs uppercase text-slate-500">Integrations</p>
                      <div className="space-y-3">
                        {control.automationIntegrations.map((integration) => (
                          <div
                            key={integration.name}
                            className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <Sparkles className="h-4 w-4 text-indigo-600" />
                              <div>
                                <p className="text-sm font-semibold text-slate-900">
                                  {integration.name}
                                </p>
                                <p className="text-xs text-slate-500">{integration.detail}</p>
                              </div>
                            </div>
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                integration.status === 'Connected'
                                  ? 'bg-green-50 text-green-700 border border-green-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}
                            >
                              {integration.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Shield className="h-4 w-4 text-indigo-600" />
                      Automation Results
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      {control.automationResults.timestamp || 'Not yet executed.'}
                    </p>
                    {control.automationResults.ran && (
                      <div
                        className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                          control.automationResults.verdict === 'PASS'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {control.automationResults.verdict}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Guidance' && (
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm space-y-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-green-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Good Evidence
                  </div>
                  <ul className="list-disc space-y-2 pl-5 text-sm text-green-800">
                    {control.guidance.goodExamples.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm space-y-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-red-700">
                    <AlertCircle className="h-4 w-4" />
                    Weak Evidence
                  </div>
                  <ul className="list-disc space-y-2 pl-5 text-sm text-red-800">
                    {control.guidance.badExamples.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Info className="h-4 w-4 text-indigo-600" />
                    Downloads
                  </div>
                  <div className="space-y-2">
                    {control.guidance.downloads.map((download) => (
                      <a
                        key={download.label}
                        href={download.href}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-indigo-700 hover:bg-slate-50"
                      >
                        {download.label}
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Zone D: Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase text-slate-500">Severity</p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${SEVERITY_CONFIG[control.severity]}`}
                  >
                    {control.severity}
                  </span>
                </div>
                <div>
                  <p className="text-xs uppercase text-slate-500">Current Status</p>
                  <span
                    className={`mt-1 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusBadge?.badge}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                    {status}
                  </span>
                </div>
                <div>
                  <p className="text-xs uppercase text-slate-500">Evidence</p>
                  <p className="text-2xl font-semibold text-slate-900">
                    {control.evidenceCount}
                    <span className="ml-1 text-sm font-medium text-slate-500">items</span>
                  </p>
                </div>
              </div>
              <hr className="border-slate-200" />
              <button
                onClick={handleRunAutomation}
                className="w-full rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                {primaryCta}
              </button>
              <button className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300">
                View Audit Log
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default ControlDetails

