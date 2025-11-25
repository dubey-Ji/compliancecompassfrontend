import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Filter,
  Image as ImageIcon,
  Layers,
  Link as LinkIcon,
  Link2,
  Maximize2,
  MoreHorizontal,
  RotateCcw,
  Search,
  Upload,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
  Plug,
  Unlink,
} from 'lucide-react'
import { evidenceItems, evidenceStats } from '../data/evidence'

const categories = ['all', 'Access', 'Risk', 'HR']
const types = ['all', 'screenshot', 'pdf', 'link', 'integration', 'spreadsheet']
const statuses = ['all', 'accepted', 'needs_review', 'deprecated']

const statusStyles = {
  accepted: 'bg-green-50 text-green-700 border-green-200',
  needs_review: 'bg-amber-50 text-amber-700 border-amber-200',
  deprecated: 'bg-slate-100 text-slate-500 border-slate-200',
}

const typeIcons = {
  screenshot: ImageIcon,
  pdf: FileText,
  link: Link2,
  integration: Plug,
  spreadsheet: FileText,
  default: FileText,
}

const uploadSteps = [
  { id: 1, title: 'Choose Type' },
  { id: 2, title: 'Input Content' },
  { id: 3, title: 'Link Controls' },
  { id: 4, title: 'Details' },
  { id: 5, title: 'Confirmation' },
]

const uploadOptions = [
  { id: 'file', label: 'Upload File', icon: FileText, description: 'Documents, CSV, ZIP' },
  { id: 'screenshot', label: 'Screenshot', icon: ImageIcon, description: 'PNG, JPG' },
  { id: 'link', label: 'Add Link', icon: LinkIcon, description: 'Jira, Confluence, etc.' },
  { id: 'integration', label: 'Import from Integration', icon: Plug, description: 'GitHub, AWS' },
]

const suggestedControls = [
  { id: 'CC6.2', name: 'MFA Enforcement' },
  { id: 'CC6.3', name: 'Least Privilege' },
  { id: 'CC7.1', name: 'Credential Rotation' },
]

function EvidenceLibrary() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showUnlinkedOnly, setShowUnlinkedOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEvidence, setSelectedEvidence] = useState(null)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [uploadStep, setUploadStep] = useState(1)
  const [uploadType, setUploadType] = useState(null)

  const unlinkedCount = evidenceItems.filter((item) => item.linkedControls.length === 0).length

  const filteredEvidence = useMemo(() => {
    return evidenceItems.filter((item) => {
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
      const matchesType = typeFilter === 'all' || item.type === typeFilter
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter
      const matchesLinkState = !showUnlinkedOnly || item.linkedControls.length === 0
      const matchesSearch =
        !searchQuery.trim() ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.linkedControls.some((control) =>
          control.id.toLowerCase().includes(searchQuery.toLowerCase())
        )

      return matchesCategory && matchesType && matchesStatus && matchesLinkState && matchesSearch
    })
  }, [categoryFilter, typeFilter, statusFilter, showUnlinkedOnly, searchQuery])

  const handleOpenUpload = () => {
    setUploadModalOpen(true)
    setUploadStep(1)
    setUploadType(null)
  }

  const closeUploadModal = () => {
    setUploadModalOpen(false)
    setUploadStep(1)
    setUploadType(null)
  }

  const currentUploadStepTitle = uploadSteps.find((step) => step.id === uploadStep)?.title

  const renderUploadStepContent = () => {
    if (uploadStep === 1) {
      return (
        <div className="grid grid-cols-2 gap-4">
          {uploadOptions.map((option) => {
            const Icon = option.icon
            const isActive = uploadType === option.id
            return (
              <button
                key={option.id}
                onClick={() => {
                  setUploadType(option.id)
                  setUploadStep(2)
                }}
                className={`border rounded-2xl p-4 text-left hover:border-indigo-300 hover:bg-indigo-50 transition-colors ${
                  isActive ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white'
                }`}
              >
                <Icon className="w-6 h-6 text-indigo-700 mb-3" />
                <p className="font-semibold text-slate-900">{option.label}</p>
                <p className="text-sm text-slate-500">{option.description}</p>
              </button>
            )
          })}
        </div>
      )
    }

    if (uploadStep === 2) {
      if (uploadType === 'link') {
        return (
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700">Evidence URL</label>
            <input
              type="url"
              placeholder="https://jira.yourcompany.com/browse/CC-123"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
        )
      }

      if (uploadType === 'integration') {
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Select a connected integration:</p>
            <div className="space-y-3">
              {[
                { name: 'GitHub', description: 'Latest pull requests & checks' },
                { name: 'AWS', description: 'IAM reports & CloudTrail logs' },
                { name: 'Azure AD', description: 'User provisioning data' },
              ].map((integration) => (
                <label
                  key={integration.name}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 cursor-pointer"
                >
                  <input type="radio" name="integration" className="text-indigo-600" />
                  <div>
                    <p className="font-medium text-slate-900">{integration.name}</p>
                    <p className="text-xs text-slate-500">{integration.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )
      }

      return (
        <div className="rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/60 p-10 text-center">
          <Upload className="w-10 h-10 mx-auto text-indigo-600 mb-4" />
          <p className="text-base font-medium text-slate-900">Drag & drop file, or click to browse</p>
          <p className="text-sm text-slate-500 mt-1">Supported: PDF, CSV, PNG, JPG, DOCX</p>
        </div>
      )
    }

    if (uploadStep === 3) {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">Linked Controls</p>
              <p className="text-xs text-slate-500">Map evidence to controls for audit readiness.</p>
            </div>
            <button className="text-xs text-slate-500 hover:text-amber-600">Skip for now</button>
          </div>
          <div className="space-y-3">
            <input
              type="search"
              placeholder="Search controls..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <div className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50">
              <p className="text-xs font-semibold text-slate-600">
                Based on category &apos;Access Control&apos;, we suggest:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestedControls.map((control) => (
                  <button
                    key={control.id}
                    className="px-3 py-1.5 rounded-full border border-slate-300 bg-white text-xs font-medium hover:border-indigo-300 hover:text-indigo-700"
                  >
                    {control.id} · {control.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    }

    if (uploadStep === 4) {
      return (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Title</label>
            <input
              type="text"
              placeholder="MFA enforcement screenshot"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Date Applicable</label>
            <input
              type="date"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div className="col-span-2 space-y-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea
              rows="4"
              placeholder="What does this evidence prove? Include context for auditors."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
        </div>
      )
    }

    return (
      <div className="text-center space-y-3 py-6">
        <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
        <p className="text-lg font-semibold text-slate-900">Evidence ready for review</p>
        <p className="text-sm text-slate-500">MFA_Screenshot.png linked to 2 controls.</p>
      </div>
    )
  }

  const handleAdvanceUpload = () => {
    if (uploadStep < 5) {
      setUploadStep(uploadStep + 1)
    } else {
      closeUploadModal()
    }
  }

  const handleBackUpload = () => {
    if (uploadStep === 1) {
      closeUploadModal()
    } else {
      setUploadStep(uploadStep - 1)
    }
  }

  const kpiCards = [
    {
      label: 'Total Items',
      value: evidenceStats.totalItems,
      icon: Layers,
      badgeColor: 'bg-slate-100 text-slate-700',
      iconColor: 'text-slate-600',
    },
    {
      label: 'Linked',
      value: evidenceStats.linkedItems,
      icon: LinkIcon,
      badgeColor: 'bg-green-50 text-green-700',
      iconColor: 'text-green-600',
    },
    {
      label: 'Unlinked',
      value: evidenceStats.unlinkedItems,
      icon: Unlink,
      badgeColor: 'bg-amber-50 text-amber-700',
      iconColor: 'text-amber-600',
      action: () => setShowUnlinkedOnly(true),
    },
    {
      label: 'Auto-Generated',
      value: evidenceStats.autoGenerated,
      icon: Zap,
      badgeColor: 'bg-indigo-50 text-indigo-700',
      iconColor: 'text-indigo-700',
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          {/* <p className="text-sm font-medium text-indigo-600 uppercase">Audit trail</p> */}
          <h1 className="text-3xl font-semibold text-slate-900">Evidence Library</h1>
          <p className="text-base text-slate-500">All uploaded and automated evidence in one place.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Generate from Integrations
          </button>
          <button
            onClick={handleOpenUpload}
            className="px-5 py-2 rounded-lg bg-indigo-900 text-white text-sm font-semibold hover:bg-indigo-800"
          >
            Upload Evidence
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase">{card.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${card.badgeColor}`}>
                  KPI
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${card.iconColor}`} />
                <span className="text-3xl font-semibold text-slate-900">{card.value}</span>
              </div>
              {card.action && (
                <button
                  onClick={card.action}
                  className="text-xs font-medium text-amber-600 hover:underline"
                >
                  Review unlinked
                </button>
              )}
            </div>
          )
        })}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Evidence Coverage</p>
            <p className="text-3xl font-semibold text-slate-900">
              {Math.round(evidenceStats.coverage * 100)}%
            </p>
            <p className="text-sm text-slate-500">Mapped to controls</p>
          </div>
          <div className="relative w-20 h-20">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#e2e8f0"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#312e81"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 32}
                strokeDashoffset={2 * Math.PI * 32 * (1 - evidenceStats.coverage)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-indigo-900">
              {Math.round(evidenceStats.coverage * 100)}%
            </span>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-20 bg-white border-y border-slate-200 -mx-6 px-6 py-3 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Filter className="w-4 h-4" />
          Filters
        </div>
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              Category: {category === 'all' ? 'All' : category}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          {types.map((type) => (
            <option key={type} value={type}>
              Type: {type === 'all' ? 'All' : type}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              Status: {status === 'all' ? 'All' : status.replace('_', ' ')}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={showUnlinkedOnly}
            onChange={() => setShowUnlinkedOnly(!showUnlinkedOnly)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Show unlinked only
        </label>
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by filename or control..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </section>

      {unlinkedCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5" />
            <p className="text-sm font-medium">
              {unlinkedCount} evidence items are not mapped to controls. This may affect audit readiness.
            </p>
          </div>
          <button
            onClick={() => setShowUnlinkedOnly(true)}
            className="text-sm font-semibold text-amber-800 hover:underline"
          >
            Review Unlinked Items
          </button>
        </div>
      )}

      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50 text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Title</th>
                  <th className="px-6 py-3 text-left">Linked Controls</th>
                  <th className="px-6 py-3 text-left">Source</th>
                  <th className="px-6 py-3 text-left">Added By</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEvidence.map((item) => {
                  const Icon = typeIcons[item.type] || typeIcons.default
                  return (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-slate-700" />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-500">
                          {item.category} · {item.fileExtension} · {item.size}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        {item.linkedControls.length === 0 ? (
                          <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1">
                            Unlinked
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {item.linkedControls.map((control) => (
                              <span
                                key={control.id}
                                className="text-xs font-medium px-2.5 py-1 rounded-full border border-slate-200 text-slate-700 bg-slate-50"
                              >
                                {control.id}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-800">{item.source}</div>
                        <p className="text-xs text-slate-500 capitalize">{item.sourceType}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-900 flex items-center justify-center font-semibold">
                            {item.addedBy.initials}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{item.addedBy.name}</p>
                            <p className="text-xs text-slate-500">{item.addedBy.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${statusStyles[item.status]}`}
                        >
                          {item.status === 'accepted'
                            ? 'Accepted'
                            : item.status === 'needs_review'
                              ? 'Needs Review'
                              : 'Deprecated'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedEvidence(item)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                          >
                            View
                          </button>
                          <button className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-indigo-200">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
        </div>
      </section>
      {selectedEvidence && (
        <EvidenceDetailModal evidence={selectedEvidence} onClose={() => setSelectedEvidence(null)} />
      )}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <header className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-slate-500 tracking-wide">Evidence Upload</p>
                <h2 className="text-xl font-semibold text-slate-900">{currentUploadStepTitle}</h2>
                <p className="text-sm text-slate-500">Step {uploadStep} of 5</p>
              </div>
              <button
                onClick={closeUploadModal}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </header>
            <div className="px-6 py-5 border-b border-slate-100">
              <div className="flex items-center justify-between">
                {uploadSteps.map((step, index) => {
                  const completed = uploadStep > step.id
                  const current = uploadStep === step.id
                  return (
                    <div key={step.id} className="flex-1 flex items-center gap-2">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold ${
                          current
                            ? 'bg-indigo-900 text-white'
                            : completed
                              ? 'bg-green-100 text-green-700'
                              : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {completed ? <CheckCircle2 className="w-4 h-4" /> : step.id}
                      </div>
                      <span className="text-xs font-medium text-slate-600">{step.title}</span>
                      {index < uploadSteps.length - 1 && (
                        <div className="flex-1 h-px bg-slate-200" aria-hidden="true" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{renderUploadStepContent()}</div>
            <footer className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handleBackUpload}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {uploadStep === 1 ? 'Cancel' : 'Back'}
              </button>
              <button
                onClick={handleAdvanceUpload}
                className="px-5 py-2.5 rounded-lg bg-indigo-900 text-white text-sm font-semibold hover:bg-indigo-800"
              >
                {uploadStep === 5 ? 'Finish' : 'Continue'}
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  )
}

function EvidenceDetailModal({ evidence, onClose }) {
  if (!evidence) return null
  const TypeIcon = typeIcons[evidence.type] || typeIcons.default
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl h-[85vh] flex flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-sm text-slate-500">Evidence Detail</p>
            <h2 className="text-xl font-semibold text-slate-900">{evidence.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </header>
        <div className="flex-1 grid grid-cols-5 overflow-hidden">
          <section className="col-span-3 bg-slate-100 h-full flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <TypeIcon className="w-5 h-5 text-indigo-700" />
                <span className="text-sm font-medium text-slate-800 uppercase">{evidence.type}</span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[evidence.status]}`}
                >
                  {evidence.status === 'accepted'
                    ? 'Accepted'
                    : evidence.status === 'needs_review'
                      ? 'Needs Review'
                      : 'Deprecated'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[ZoomIn, ZoomOut, RotateCcw, Maximize2].map((ControlIcon) => (
                  <button
                    key={ControlIcon.displayName || ControlIcon.name}
                    className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-indigo-700 hover:border-indigo-200"
                  >
                    <ControlIcon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center p-6">
              {evidence.previewType === 'image' ? (
                <img
                  src={evidence.previewUrl}
                  alt={evidence.title}
                  className="max-h-full max-w-full rounded-xl border border-slate-200 shadow-lg object-contain"
                />
              ) : (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3 w-full">
                  <TypeIcon className="w-12 h-12 text-slate-400 mx-auto" />
                  <p className="text-sm text-slate-500">Preview not available for this file type.</p>
                </div>
              )}
            </div>
          </section>
          <aside className="col-span-2 bg-white h-full border-l border-slate-200 flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <section className="p-6 space-y-6">
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-500 uppercase">Status</label>
                  <select className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600">
                    <option value="accepted">Accepted</option>
                    <option value="needs_review">Needs Review</option>
                    <option value="deprecated">Deprecated</option>
                  </select>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-800">Linked Controls</p>
                    <button className="text-xs font-medium text-indigo-700 hover:underline">
                      + Link another control
                    </button>
                  </div>
                  <div className="space-y-2">
                    {evidence.linkedControls.length === 0 ? (
                      <p className="text-sm text-slate-500">No controls linked yet.</p>
                    ) : (
                      evidence.linkedControls.map((control) => (
                        <div
                          key={control.id}
                          className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-900">{control.id}</p>
                            <p className="text-xs text-slate-500">{control.name}</p>
                          </div>
                          <button className="text-xs text-slate-400 hover:text-red-500">Unlink</button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span className="font-medium text-slate-800">Source</span>
                    <span>{evidence.source}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span className="font-medium text-slate-800">Added</span>
                    <span>
                      {evidence.addedBy.date} by {evidence.addedBy.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span className="font-medium text-slate-800">File Size</span>
                    <span>{evidence.size}</span>
                  </div>
                </div>
              </section>
            </div>
            <div className="border-t border-slate-200 px-6 py-4 flex items-center gap-3 justify-end">
              <button className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Replace File
              </button>
              <button className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Download
              </button>
              <button className="px-4 py-2 rounded-lg border border-red-200 text-sm font-medium text-red-600 hover:bg-red-50">
                Delete
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default EvidenceLibrary


