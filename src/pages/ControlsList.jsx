import { useMemo, useState, useEffect } from 'react'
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
  ChevronLeft,
  Loader2,
} from 'lucide-react'
import {
  STATUS_CONFIG,
  AUTOMATION_CONFIG,
  SEVERITY_CONFIG,
} from '../data/controls'
import { fetchControls, fetchControlsStats, getCurrentProjectId, transformControl } from '../services/controlsService'

const ICONS = { CheckCircle2, Clock3, XCircle, CircleDashed, Cog, Puzzle, ScrollText }

function ControlsList() {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [automatableOnly, setAutomatableOnly] = useState(false)
  const [withEvidenceOnly, setWithEvidenceOnly] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [controls, setControls] = useState([])
  const [statsData, setStatsData] = useState(null) // Store stats from API
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [projectId, setProjectId] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  })

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [categoryFilter, statusFilter, severityFilter, automatableOnly, searchTerm])

  // Fetch controls from API
  useEffect(() => {
    const loadControls = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Get project ID from localStorage
        // In a real app, you might get this from context, route params, or a project selector
        const currentProjectId = getCurrentProjectId()
        
        if (!currentProjectId) {
          throw new Error('Project ID not found. Please complete onboarding or select a project first.')
        }
        
        setProjectId(currentProjectId)
        
        // Build filters for API call
        const apiFilters = {
          status: statusFilter !== 'All' ? statusFilter.toLowerCase().replace(' ', '_') : null,
          category: categoryFilter !== 'All' ? categoryFilter : null,
          severity: severityFilter !== 'All' ? severityFilter : null,
          automatable: automatableOnly ? true : null,
          search: searchTerm || null,
          page: currentPage,
          pageSize: pageSize,
        }
        
        const response = await fetchControls(currentProjectId, apiFilters)
        
        if (response?.data?.controls) {
          const transformedControls = response.data.controls.map(transformControl)
          setControls(transformedControls)
          
          // Store pagination info
          if (response?.data?.pagination) {
            setPagination(response.data.pagination)
          }
        }
      } catch (err) {
        console.error('Error fetching controls:', err)
        setError(err.message || 'Failed to load controls')
      } finally {
        setLoading(false)
      }
    }
    
    loadControls()
  }, [categoryFilter, statusFilter, severityFilter, automatableOnly, searchTerm, currentPage, pageSize])

  // Fetch stats once when project ID is available
  useEffect(() => {
    const loadStats = async () => {
      if (!projectId) return
      
      try {
        const response = await fetchControlsStats(projectId)
        if (response?.data) {
          setStatsData(response.data)
        }
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
    
    loadStats()
  }, [projectId])

  // Build stats array from API response
  const stats = useMemo(() => {
    return [
      { label: 'Passed', value: statsData?.totalControlsPassed ?? 0, icon: CheckCircle2, tone: 'text-green-600' },
      { label: 'In Progress', value: statsData?.totalControlsInProgress ?? 0, icon: Clock3, tone: 'text-amber-600' },
      { label: 'Failed', value: statsData?.totalControlsFailed ?? 0, icon: XCircle, tone: 'text-red-600' },
      { label: 'Not Started', value: statsData?.totalControlsNotStarted ?? 0, icon: CircleDashed, tone: 'text-slate-400' },
      { label: 'Automatable', value: statsData?.totalControlsAutomated ?? 0, icon: Sparkles, tone: 'text-indigo-600' },
    ]
  }, [statsData])

  // Static filter options (statuses/severities are known values)
  const filterOptions = useMemo(() => {
    // Categories can be derived from controls or kept static
    const categories = ['All', ...new Set(controls.map((c) => c.category).filter(Boolean))]
    const statuses = ['All', 'Passed', 'Failed', 'In Progress', 'Not Started']
    const severities = ['All', 'High', 'Medium', 'Low']
    
    return { categories, statuses, severities }
  }, [controls])

  // Apply client-side filter for "withEvidenceOnly" since backend doesn't support it
  const filteredControls = useMemo(() => {
    let filtered = [...controls]
    
    if (withEvidenceOnly) {
      filtered = filtered.filter((control) => control.hasEvidence)
    }
    
    return filtered
  }, [controls, withEvidenceOnly])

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
                {filterOptions.categories.map((option) => (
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
                {filterOptions.statuses.map((option) => (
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
                {filterOptions.severities.map((option) => (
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
            {loading && (
              <div className="px-6 py-12 text-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-600 mx-auto mb-2" />
                <p className="text-sm text-slate-500">Loading controls...</p>
              </div>
            )}
            {error && (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-semibold text-red-600 mb-2">Error loading controls</p>
                <p className="text-sm text-slate-500">{error}</p>
              </div>
            )}
            {!loading && !error && filteredControls.map((control) => (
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
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${SEVERITY_CONFIG[control.severity] || 'bg-slate-100 text-slate-700'}`}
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
            {!loading && !error && filteredControls.length === 0 && (
              <div className="px-6 py-10 text-center text-sm text-slate-500">
                No controls match the current filters.
              </div>
            )}
          </div>
          
          {/* Pagination Controls */}
          {!loading && !error && pagination.totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span>
                  Showing{' '}
                  <span className="font-semibold text-slate-900">
                    {(currentPage - 1) * pageSize + 1}
                  </span>{' '}
                  to{' '}
                  <span className="font-semibold text-slate-900">
                    {Math.min(currentPage * pageSize, pagination.total)}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-slate-900">{pagination.total}</span> controls
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Page Size Selector */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-slate-600">Show:</label>
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value))
                      setCurrentPage(1)
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                </div>
                
                {/* Pagination Buttons */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  
                  {/* Page Numbers */}
                  <div className="flex items-center gap-1">
                    {(() => {
                      const pages = []
                      const totalPages = pagination.totalPages
                      const maxVisible = 7
                      
                      if (totalPages <= maxVisible) {
                        // Show all pages if total is 7 or less
                        for (let i = 1; i <= totalPages; i++) {
                          pages.push(i)
                        }
                      } else {
                        // Always show first page
                        pages.push(1)
                        
                        let startPage, endPage
                        
                        if (currentPage <= 3) {
                          // Near the start: show 1, 2, 3, 4, ..., last
                          startPage = 2
                          endPage = 4
                        } else if (currentPage >= totalPages - 2) {
                          // Near the end: show 1, ..., n-3, n-2, n-1, n
                          startPage = totalPages - 3
                          endPage = totalPages - 1
                        } else {
                          // In the middle: show 1, ..., current-1, current, current+1, ..., last
                          startPage = currentPage - 1
                          endPage = currentPage + 1
                        }
                        
                        // Add ellipsis after first page if there's a gap
                        if (startPage > 2) {
                          pages.push('ellipsis-start')
                        }
                        
                        // Add middle pages (skip if they would duplicate first or last)
                        for (let i = startPage; i <= endPage; i++) {
                          if (i !== 1 && i !== totalPages) {
                            pages.push(i)
                          }
                        }
                        
                        // Add ellipsis before last page if there's a gap
                        if (endPage < totalPages - 1) {
                          pages.push('ellipsis-end')
                        }
                        
                        // Always show last page
                        pages.push(totalPages)
                      }
                      
                      return pages.map((page, index) => {
                        if (page === 'ellipsis-start' || page === 'ellipsis-end') {
                          return (
                            <span
                              key={`ellipsis-${index}`}
                              className="px-2 text-sm text-slate-500"
                            >
                              ...
                            </span>
                          )
                        }
                        
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                              currentPage === page
                                ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {page}
                          </button>
                        )
                      })
                    })()}
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(pagination.totalPages, prev + 1))}
                    disabled={currentPage === pagination.totalPages}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Next page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default ControlsList

