import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  FolderOpen,
  Lock,
  Monitor,
  ShieldCheck,
  ShieldEllipsis,
  Smartphone,
  Upload,
  Users,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const SECTIONS = [
  {
    id: 'organization',
    title: 'Organization Settings',
    description: 'Manage org name, logo, domains',
    icon: Building,
  },
  {
    id: 'project',
    title: 'Project Settings',
    description: 'Tune scope and automation',
    icon: FolderOpen,
  },
  {
    id: 'team',
    title: 'Team Members',
    description: 'Control access and roles',
    icon: Users,
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password, MFA, sessions',
    icon: ShieldCheck,
  },
  {
    id: 'billing',
    title: 'Billing & Plan',
    description: 'Plan, invoices, audit log',
    icon: CreditCard,
  },
  {
    id: 'audit',
    title: 'Audit Log',
    description: 'Track every change',
    icon: FileText,
  },
]

const initialOrg = {
  name: 'Compliance Compass',
  domain: 'compliancecompass.io',
  supportEmail: 'support@compliancecompass.io',
  securityEmail: 'security@compliancecompass.io',
  logo: '',
}

const frameworksPreset = [
  {
    id: 'soc2',
    label: 'SOC 2 Type II',
    description: 'Active & validated',
    locked: true,
    enabled: true,
  },
  {
    id: 'iso',
    label: 'ISO 27001',
    description: 'Upgrade to unlock automation',
    locked: false,
    enabled: false,
    disabled: true,
  },
]

const automationDefaults = [
  {
    id: 'weekly-checks',
    title: 'Automatically run integration checks weekly',
    description: 'Keeps evidence fresh without manual runs.',
    defaultEnabled: true,
  },
  {
    id: 'notify-fails',
    title: 'Notify me when automation fails',
    description: 'Instant Slack + email alerts when something breaks.',
    defaultEnabled: true,
  },
  {
    id: 'scheduled-summaries',
    title: 'Send Monday automation summary',
    description: 'Digest of failures, new findings, and reminders.',
    defaultEnabled: false,
  },
]

const initialMembers = [
  {
    id: 1,
    name: 'Alice Moreno',
    email: 'alice@acme.com',
    role: 'Owner',
    joined: 'Mar 12, 2024',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Marcus Lee',
    email: 'marcus@acme.com',
    role: 'Admin',
    joined: 'May 4, 2024',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Priya Singh',
    email: 'priya@acme.com',
    role: 'Editor',
    joined: 'Aug 19, 2024',
    status: 'Pending',
  },
]

const sessionsSeed = [
  {
    id: 1,
    device: 'MacBook Pro · Chrome',
    location: 'San Francisco, CA',
    lastActive: '2 minutes ago',
    ip: '10.12.0.42',
    icon: Monitor,
  },
  {
    id: 2,
    device: 'iPhone 15 · Safari',
    location: 'San Mateo, CA',
    lastActive: 'Today at 8:11 AM',
    ip: '172.16.4.11',
    icon: Smartphone,
  },
  {
    id: 3,
    device: 'Windows VM · Edge',
    location: 'Unknown',
    lastActive: 'Yesterday 6:40 PM',
    ip: '34.198.11.25',
    icon: Monitor,
  },
]

const invoicesSeed = [
  { id: 'inv_1022', label: 'October 2025', amount: '$1,200', status: 'Paid' },
  { id: 'inv_1021', label: 'September 2025', amount: '$1,200', status: 'Paid' },
  { id: 'inv_1020', label: 'August 2025', amount: '$1,200', status: 'Paid' },
]

const auditRows = [
  { id: 1, message: 'Alice uploaded evidence to CC6.2', timestamp: 'Today • 2:30 PM' },
  { id: 2, message: 'System ran automation', timestamp: 'Yesterday • 4:12 PM' },
  { id: 3, message: 'Marcus updated project scope', timestamp: 'Nov 18 • 11:01 AM' },
]

const STATUS_STYLES = {
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
}

function Settings() {
  const fileInputRef = useRef(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const initialView = searchParams.get('view') || 'overview'
  const [view, setView] = useState(initialView)
  const [orgProfile, setOrgProfile] = useState(initialOrg)
  const [savingSection, setSavingSection] = useState('')
  const [toast, setToast] = useState(null)
  const [frameworks, setFrameworks] = useState(frameworksPreset)
  const [automationPrefs, setAutomationPrefs] = useState(
    automationDefaults.reduce((acc, item) => {
      acc[item.id] = item.defaultEnabled
      return acc
    }, {})
  )
  const [members, setMembers] = useState(initialMembers)
  const [inviteForm, setInviteForm] = useState({ email: '', role: 'Viewer' })
  const [sessions, setSessions] = useState(sessionsSeed)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const toastIdRef = useRef(0)

  const pushToast = (message) => {
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, message })
  }

  useEffect(() => {
    setView(initialView)
  }, [initialView])

  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timeout)
  }, [toast])

  const handleNavigate = (nextView) => {
    if (nextView === 'overview') {
      setSearchParams({})
    } else {
      setSearchParams({ view: nextView })
    }
  }

  const simulateSave = async (sectionId) => {
    setSavingSection(sectionId)
    await new Promise((resolve) => setTimeout(resolve, 1100))
    setSavingSection('')
    pushToast('Changes saved')
  }

  const handleLogoUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setOrgProfile((prev) => ({ ...prev, logo: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  const toggleFramework = (frameworkId) => {
    setFrameworks((prev) =>
      prev.map((framework) => {
        if (framework.id !== frameworkId || framework.locked || framework.disabled) {
          return framework
        }
        return { ...framework, enabled: !framework.enabled }
      })
    )
  }

  const toggleAutomation = (id) => {
    setAutomationPrefs((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleInvite = (event) => {
    event.preventDefault()
    if (!inviteForm.email) return
    setMembers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: inviteForm.email.split('@')[0],
        email: inviteForm.email,
        role: inviteForm.role,
        joined: 'Just now',
        status: 'Pending',
      },
    ])
    setInviteForm({ email: '', role: 'Viewer' })
    pushToast('Invite sent')
  }

  const removeSession = (sessionId) => {
    setSessions((prev) => prev.filter((session) => session.id !== sessionId))
    pushToast('Session revoked')
  }

  const logOutAll = () => {
    setSessions([])
    pushToast('All sessions logged out')
  }

  const organizationName = orgProfile.name

  const renderOverview = () => (
    <div className="space-y-6 animate-[fadeSlide_0.32s_ease]">
      <div>
        {/* <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">Settings</p> */}
        <div className="mt-3 space-y-3">
          <h1 className="text-3xl font-semibold text-slate-900">Manage everything in one place</h1>
          <p className="text-base text-slate-500 max-w-3xl">
            Manage your organization, project, users, and security preferences.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((section) => {
          const Icon = section.icon
          return (
            <button
              key={section.id}
              onClick={() => handleNavigate(section.id)}
              className="bg-white border border-slate-200 rounded-xl p-6 text-left hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="text-indigo-600 bg-indigo-50 p-3 rounded-lg w-fit mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-slate-900">{section.title}</p>
                <p className="text-sm text-slate-500">{section.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 mt-6 group-hover:translate-x-1 transition-transform" />
            </button>
          )
        })}
      </div>
    </div>
  )

  const renderSectionShell = (content, sectionId) => {
    const meta = SECTIONS.find((section) => section.id === sectionId)
    if (!meta) return null
    return (
      <div className="space-y-6 animate-[fadeSlide_0.3s_ease]">
        <div className="flex flex-col gap-4">
          <button
            onClick={() => handleNavigate('overview')}
            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Settings
          </button>
          <div>
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">{meta.title}</p>
            <h2 className="text-3xl font-semibold text-slate-900 mt-3">{meta.description}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavigate(section.id)}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  section.id === sectionId
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-900'
                    : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>
        {content}
      </div>
    )
  }

  const renderOrganization = () =>
    renderSectionShell(
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Organization Profile</p>
              <p className="text-base text-slate-500 mt-1">Update name, logo, and domain</p>
            </div>
            <button
              onClick={() => simulateSave('org-profile')}
              className="bg-indigo-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-800 transition-colors flex items-center gap-2 disabled:opacity-60"
              disabled={savingSection === 'org-profile'}
            >
              {savingSection === 'org-profile' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-[auto,1fr]">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-indigo-50 border border-slate-200 flex items-center justify-center overflow-hidden">
                {orgProfile.logo ? (
                  <img src={orgProfile.logo} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <ShieldEllipsis className="w-10 h-10 text-indigo-600" />
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                <Upload className="w-4 h-4" />
                Upload Logo
              </button>
            </div>
            <div className="grid gap-6">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Organization Name</span>
                <input
                  type="text"
                  value={orgProfile.name}
                  onChange={(event) =>
                    setOrgProfile((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-slate-900"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Primary Domain</span>
                <input
                  type="text"
                  value={orgProfile.domain}
                  readOnly
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 bg-slate-50 text-slate-500"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Contact Info</p>
              <p className="text-base text-slate-500 mt-1">Where we reach you for support incidents</p>
            </div>
            <button
              onClick={() => simulateSave('contact')}
              className="bg-indigo-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-800 transition-colors flex items-center gap-2 disabled:opacity-60"
              disabled={savingSection === 'contact'}
            >
              {savingSection === 'contact' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Support Email</span>
              <input
                type="email"
                value={orgProfile.supportEmail}
                onChange={(event) =>
                  setOrgProfile((prev) => ({ ...prev, supportEmail: event.target.value }))
                }
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-slate-900"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Security Contact Email</span>
              <input
                type="email"
                value={orgProfile.securityEmail}
                onChange={(event) =>
                  setOrgProfile((prev) => ({ ...prev, securityEmail: event.target.value }))
                }
                className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-slate-900"
              />
            </label>
          </div>
        </div>

        <div className="border border-red-200 rounded-2xl overflow-hidden">
          <div className="bg-red-50 border-b border-red-100 p-4 text-red-800 font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Danger Zone
          </div>
          <div className="bg-white p-6 space-y-4">
            <p className="text-sm text-slate-600">
              Deleting this organization will permanently remove all controls, evidence, and projects.
            </p>
            <button
              onClick={() => setDeleteModalOpen(true)}
              className="px-4 py-2 border border-red-200 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-50 transition-colors w-fit"
            >
              Delete Organization
            </button>
          </div>
        </div>
      </div>,
      'organization'
    )

  const renderFrameworkCard = (framework) => (
    <button
      key={framework.id}
      onClick={() => toggleFramework(framework.id)}
      disabled={framework.locked || framework.disabled}
      className={`flex items-center justify-between border rounded-xl px-4 py-3 text-left transition-colors ${
        framework.enabled
          ? 'border-indigo-200 bg-indigo-50/50'
          : 'border-slate-200 hover:border-slate-300'
      } ${framework.disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
      <div>
        <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">
          {framework.label}
          {framework.locked && <Lock className="w-4 h-4 text-slate-400" />}
        </p>
        <p className="text-sm text-slate-500 mt-1">{framework.description}</p>
      </div>
      {framework.locked ? (
        <CheckCircle2 className="w-5 h-5 text-indigo-600" />
      ) : (
        <span
          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            framework.enabled ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'
          }`}
        >
          {framework.enabled && <Check className="w-3 h-3" />}
        </span>
      )}
    </button>
  )

  const renderToggle = (toggle) => (
    <div
      key={toggle.id}
      className="flex items-center justify-between border border-slate-200 rounded-xl px-4 py-4"
    >
      <div>
        <p className="text-sm font-semibold text-slate-900">{toggle.title}</p>
        <p className="text-sm text-slate-500 mt-1">{toggle.description}</p>
      </div>
      <button
        onClick={() => toggleAutomation(toggle.id)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          automationPrefs[toggle.id] ? 'bg-indigo-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
            automationPrefs[toggle.id] ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )

  const renderProject = () =>
    renderSectionShell(
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-500 uppercase">Project Metadata</p>
              <p className="text-2xl font-semibold text-slate-900">SOC 2: Platform</p>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Active
              </div>
            </div>
            <button
              onClick={() => simulateSave('project-meta')}
              className="bg-indigo-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-800 transition-colors flex items-center gap-2 disabled:opacity-60"
              disabled={savingSection === 'project-meta'}
            >
              {savingSection === 'project-meta' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-900">Frameworks</p>
            <div className="space-y-3">{frameworks.map((framework) => renderFrameworkCard(framework))}</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Scope Configuration</p>
              <p className="text-base text-slate-500 mt-1">Organize in-scope vs out-of-scope systems</p>
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-indigo-900 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
              Manage Systems
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <p className="text-sm font-semibold text-slate-900">In Scope</p>
              <div className="flex flex-wrap gap-2">
                {['GitHub', 'AWS', 'Datadog'].map((system) => (
                  <span
                    key={system}
                    className="px-3 py-1.5 text-sm font-medium bg-indigo-50 text-indigo-900 border border-indigo-100 rounded-full"
                  >
                    {system}
                  </span>
                ))}
              </div>
            </div>
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <p className="text-sm font-semibold text-slate-900">Out of Scope</p>
              <div className="flex flex-wrap gap-2">
                {['Salesforce', 'Jira'].map((system) => (
                  <span
                    key={system}
                    className="px-3 py-1.5 text-sm font-medium bg-slate-100 text-slate-400 border border-slate-200 rounded-full"
                  >
                    {system}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Automation Preferences</p>
              <p className="text-base text-slate-500 mt-1">
                Decide what runs automatically and how you stay informed
              </p>
            </div>
            <button
              onClick={() => simulateSave('automation')}
              className="bg-indigo-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-800 transition-colors flex items-center gap-2 disabled:opacity-60"
              disabled={savingSection === 'automation'}
            >
              {savingSection === 'automation' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
          <div className="space-y-3">{automationDefaults.map((toggle) => renderToggle(toggle))}</div>
        </div>
      </div>,
      'project'
    )

  const renderTeam = () =>
    renderSectionShell(
      <div className="space-y-8">
        <form
          onSubmit={handleInvite}
          className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 lg:flex-row lg:items-end"
        >
          <div className="flex-1">
            <label className="text-sm font-medium text-slate-700">Email Address</label>
            <input
              type="email"
              value={inviteForm.email}
              onChange={(event) => setInviteForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="person@company.com"
              className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-slate-900"
            />
          </div>
          <div className="w-full lg:w-60">
            <label className="text-sm font-medium text-slate-700">Role</label>
            <select
              value={inviteForm.role}
              onChange={(event) => setInviteForm((prev) => ({ ...prev, role: event.target.value }))}
              className="mt-2 w-full border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
            >
              {['Viewer', 'Editor', 'Admin'].map((roleOption) => (
                <option key={roleOption}>{roleOption}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="bg-indigo-900 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-sm hover:bg-indigo-800 transition-colors"
          >
            Send Invite
          </button>
        </form>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Team Members</p>
              <p className="text-sm text-slate-500 mt-1">Track who has access to this workspace</p>
            </div>
            <span className="text-sm font-semibold text-slate-500">{members.length} members</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                  <th className="py-3 px-6">User</th>
                  <th className="py-3 px-6">Role</th>
                  <th className="py-3 px-6">Joined</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((member) => (
                  <tr key={member.id} className="text-sm text-slate-700">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-900 font-semibold flex items-center justify-center">
                        {member.name
                          .split(' ')
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{member.name}</p>
                        <p className="text-sm text-slate-500">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-700">{member.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-500">{member.joined}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full border ${STATUS_STYLES[member.status]}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          member.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-400'
                        }`}
                      />
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-3 text-sm">
                      <button className="text-indigo-700 font-semibold hover:text-indigo-900">Edit</button>
                      <button className="text-slate-500 hover:text-red-600">Remove</button>
                    </div>
                  </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>,
      'team'
    )

  const renderSecurity = () =>
    renderSectionShell(
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase">Authentication</p>
            <p className="text-base text-slate-500 mt-1">
              Manage passwords and Multi-Factor Authentication requirements
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border border-slate-200 rounded-xl p-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Password</p>
                <p className="text-sm text-slate-500">Last updated 34 days ago</p>
              </div>
              <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:border-slate-300">
                Change Password
              </button>
            </div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border border-red-200 rounded-xl p-4 bg-red-50/30">
              <div>
                <p className="text-sm font-semibold text-slate-900">Two-Factor Authentication</p>
                <p className="text-sm text-red-600 font-medium">Not Enabled</p>
              </div>
              <button className="px-4 py-2 border border-red-200 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-50">
                Enable 2FA
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase">Active Sessions</p>
              <p className="text-sm text-slate-500 mt-1">Devices currently authenticated</p>
            </div>
            <button
              onClick={logOutAll}
              className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:border-slate-300"
            >
              Log out of all sessions
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {sessions.length === 0 && (
              <p className="px-6 py-4 text-sm text-slate-500">No active sessions.</p>
            )}
            {sessions.map((session) => {
              const Icon = session.icon
              return (
                <div key={session.id} className="px-6 py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{session.device}</p>
                      <p className="text-sm text-slate-500">
                        {session.location} · {session.ip}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm text-slate-500">{session.lastActive}</p>
                    <button
                      onClick={() => removeSession(session.id)}
                      className="px-4 py-2 text-sm text-slate-700 border border-slate-200 rounded-lg hover:border-slate-300"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>,
      'security'
    )

  const renderBilling = () =>
    renderSectionShell(
      <div className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase">Plan</p>
                <p className="text-2xl font-semibold text-slate-900 mt-2">Pro Plan</p>
              </div>
              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1">
                Current
              </span>
            </div>
            <div className="grid gap-3 text-sm text-slate-500">
              <p>Seats used: <span className="font-semibold text-slate-900">1/5</span></p>
              <p>Projects: <span className="font-semibold text-slate-900">2/3</span></p>
            </div>
            <button className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:border-slate-300">
              Manage Plan
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase">Payment Method</p>
                <p className="text-base text-slate-900 mt-1">Visa ending 4242</p>
              </div>
              <button className="px-4 py-2 text-sm font-semibold text-indigo-900 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
                Update
              </button>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">Invoices</p>
              <div className="space-y-2">
                {invoicesSeed.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{invoice.label}</p>
                      <p className="text-xs text-slate-500">{invoice.status}</p>
                    </div>
                    <button className="text-indigo-700 font-semibold hover:text-indigo-900">Download PDF</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>,
      'billing'
    )

  const renderAudit = () =>
    renderSectionShell(
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-500 uppercase">Audit Log</p>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="text-sm text-slate-700 space-y-2">
                  <span>Date Range</span>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100">
                    <option>Past 30 days</option>
                    <option>Past 90 days</option>
                  </select>
                </label>
                <label className="text-sm text-slate-700 space-y-2">
                  <span>User</span>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100">
                    <option>All users</option>
                    <option>Alice</option>
                    <option>Marcus</option>
                  </select>
                </label>
                <label className="text-sm text-slate-700 space-y-2">
                  <span>Event Type</span>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100">
                    <option>Any event</option>
                    <option>Evidence</option>
                    <option>Automation</option>
                  </select>
                </label>
              </div>
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-indigo-900 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors">
              Export CSV
            </button>
          </div>
          <div className="border border-slate-200 rounded-2xl divide-y divide-slate-200">
            {auditRows.map((row) => (
              <div key={row.id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <BadgeCheck className="w-4 h-4 text-indigo-600" />
                  {row.message}
                </div>
                <p className="text-sm text-slate-500">{row.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>,
      'audit'
    )

  const renderCurrentView = () => {
    switch (view) {
      case 'organization':
        return renderOrganization()
      case 'project':
        return renderProject()
      case 'team':
        return renderTeam()
      case 'security':
        return renderSecurity()
      case 'billing':
        return renderBilling()
      case 'audit':
        return renderAudit()
      default:
        return renderOverview()
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-6">{renderCurrentView()}</div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-[fadeSlide_0.3s_ease]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toast.message}
        </div>
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <div className="flex items-center gap-3 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <p className="text-lg font-semibold">Delete Organization</p>
            </div>
            <p className="text-sm text-slate-600">
              This cannot be undone. Type <span className="font-semibold text-slate-900">{organizationName}</span> to confirm.
            </p>
            <input
              type="text"
              value={deleteConfirm}
              onChange={(event) => setDeleteConfirm(event.target.value)}
              className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-300"
              placeholder={organizationName}
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setDeleteConfirm('')
                  setDeleteModalOpen(false)
                }}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                disabled={deleteConfirm !== organizationName}
                onClick={() => {
                  if (deleteConfirm !== organizationName) return
                  setDeleteModalOpen(false)
                  setDeleteConfirm('')
                  pushToast('Deletion request queued')
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings

