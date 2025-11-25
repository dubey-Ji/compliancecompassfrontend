import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Clock3,
  XCircle,
  CircleDashed,
  Cog,
  Puzzle,
  ScrollText,
  Search,
  Sparkles,
  CircleCheck,
  Activity,
  GaugeCircle,
  ChevronRight,
} from 'lucide-react'
import {
  controls,
  STATUS_CONFIG,
  CATEGORY_OPTIONS,
  STATUS_OPTIONS,
  SEVERITY_OPTIONS,
  AUTOMATION_CONFIG,
  SEVERITY_CONFIG,
} from '../data/controls'

const ICONS = { CheckCircle2, Clock3, XCircle, CircleDashed, Cog, Puzzle, ScrollText }

const stats = [
  { label: 'Passed', value: 12, icon: CheckCircle2, tone: 'text-green-600' },
  { label: 'In Progress', value: 18, icon: Clock3, tone: 'text-amber-600' },
  { label: 'Failed', value: 4, icon: XCircle, tone: 'text-red-600' },
  { label: 'Not Started', value: 26, icon: CircleDashed, tone: 'text-slate-400' },
  { label: 'Automatable', value: 22, icon: Sparkles, tone: 'text-indigo-600' },
]

function ControlsList() {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [automatableOnly, setAutomatableOnly] = useState(false)
  const [withEvidenceOnly, setWithEvidenceOnly] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredControls = useMemo(() => {
    return controls.filter((control) => {
      if (categoryFilter !== 'All' && control.category !== categoryFilter) return false
      if (statusFilter !== 'All' && control.status !== statusFilter) return false
      if (severityFilter !== 'All' && control.severity !== severityFilter) return false
      if (automatableOnly && !control.automatable) return false
      if (withEvidenceOnly && !control.hasEvidence) return false
      if (
        searchTerm &&
        !`${control.id} ${control.title}`.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [categoryFilter, statusFilter, severityFilter, automatableOnly, withEvidenceOnly, searchTerm])

  const renderStatusIcon = (status) => {
    const config = STATUS_CONFIG[status]
    const Icon = ICONS[config?.icon] || CircleCheck
    return (
      <span
        className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${config?.classes}`}
      >
        <Icon className="w-4 h-4" />
      </span>
    )
  }

  const renderAutomationIcon = (automation) => {
    const config = AUTOMATION_CONFIG[automation]
    const Icon = ICONS[config?.icon] || Activity
    return (
      <span className={`inline-flex items-center gap-2 text-sm font-medium ${config?.tone}`}>
        <Icon className="w-4 h-4" />
        <span className="hidden xl:inline">{config?.label}</span>
      </span>
    )
  }

  return (
    <div className="p-6">
      <div className="space-y-8">
        {/* Zone A: Header */}
        <header className="space-y-2">
          {/* <p className="text-sm font-medium text-indigo-600">Controls</p> */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">SOC 2 Controls</h1>
              <p className="text-slate-500">
                Track, evidence, and automate compliance controls.
              </p>
            </div>
            {/* <button className="inline-flex items-center justify-center rounded-lg bg-indigo-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-800">
              Add Control
            </button> */}
          </div>
        </header>

        {/* Zone B: Progress Summary */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm flex items-center gap-3"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 ${stat.tone}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-500 tracking-wide">{stat.label}</p>
                <p className="text-xl font-semibold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Zone C: Filters & Search */}
        <section className="sticky top-20 z-20">
          <div className="flex flex-col gap-4 rounded-2xl border-y border-slate-200 bg-white px-6 py-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <select
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Categories' : option}
                  </option>
                ))}
              </select>
              <select
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Statuses' : option}
                  </option>
                ))}
              </select>
              <select
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
              >
                {SEVERITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All Severities' : option}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setAutomatableOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${
                  automatableOnly
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <Cog className="h-4 w-4" />
                Automatable
              </button>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  checked={withEvidenceOnly}
                  onChange={(e) => setWithEvidenceOnly(e.target.checked)}
                />
                With Evidence
              </label>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search controls..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 rounded-xl border border-slate-200 bg-white px-10 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Zone D: Controls Table */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-[auto_110px_1.5fr_1.5fr_120px_150px_120px_50px] items-center gap-4 border-b border-slate-200 px-6 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">
            <span>Status</span>
            <span>ID</span>
            <span>Control Title</span>
            <span>Category</span>
            <span>Severity</span>
            <span>Automation</span>
            <span>Evidence</span>
            <span className="text-right">Action</span>
          </div>
          <div className="divide-y divide-slate-200">
            {filteredControls.map((control) => (
              <Link
                to={`/controls/${control.id}`}
                key={control.id}
                className="grid grid-cols-[auto_110px_1.5fr_1.5fr_120px_150px_120px_50px] items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
              >
                {renderStatusIcon(control.status)}
                <span className="font-mono text-xs text-slate-500">{control.id}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{control.title}</p>
                  <p className="text-xs text-slate-500">Updated {control.lastChecked}</p>
                </div>
                <p className="text-sm text-slate-600">{control.category}</p>
                <span
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${SEVERITY_CONFIG[control.severity]}`}
                >
                  {control.severity}
                </span>
                <div className="flex items-center">
                  {renderAutomationIcon(control.automation)}
                </div>
                <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {control.evidenceCount} {control.evidenceCount === 1 ? 'item' : 'items'}
                </span>
                <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
              </Link>
            ))}
            {filteredControls.length === 0 && (
              <div className="px-6 py-10 text-center text-sm text-slate-500">
                No controls match the current filters.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default ControlsList

