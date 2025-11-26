import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { fetchProjects, getCurrentProject, setCurrentProject } from '../services/projectService'
import {
  LayoutDashboard,
  Shield,
  Server,
  Plug,
  FileText,
  BarChart3,
  Settings,
  ChevronDown,
  Bell,
  HelpCircle,
  Menu,
  X,
} from 'lucide-react'

function AppLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [projectSwitcherOpen, setProjectSwitcherOpen] = useState(false)
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [loadingProjects, setLoadingProjects] = useState(true)
  const projectSwitcherRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        projectSwitcherRef.current &&
        !projectSwitcherRef.current.contains(event.target)
      ) {
        setProjectSwitcherOpen(false)
      }
    }

    if (projectSwitcherOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [projectSwitcherOpen])

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoadingProjects(true)
        const response = await fetchProjects()
        
        // The API returns { success: true, data: [...projects], message: "..." }
        // fetchProjects() returns response.data from axios, which is the API response object
        const projectsList = response?.data || []
        setProjects(projectsList)

        // Check if there's already a selected project in localStorage
        let currentProject = getCurrentProject()

        // If no project is selected or the selected project is not in the list, select the first one
        if (!currentProject || !projectsList.find(p => p.id === currentProject.id)) {
          if (projectsList.length > 0) {
            currentProject = projectsList[0]
            setCurrentProject(currentProject)
          }
        }

        setSelectedProject(currentProject)
      } catch (error) {
        console.error('Failed to load projects:', error)
      } finally {
        setLoadingProjects(false)
      }
    }

    loadProjects()
  }, [])

  const handleProjectSwitch = (project) => {
    setCurrentProject(project)
    setSelectedProject(project)
    setProjectSwitcherOpen(false)
    // Optionally reload the page or refresh data
    window.location.reload()
  }

  const handleLogout = async () => {
    try {
      await authService.logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout failed', error)
    }
  }

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Controls', href: '/controls', icon: Shield },
    // { name: 'Systems', href: '/dashboard/systems', icon: Server },
    { name: 'Integrations', href: '/dashboard/integrations', icon: Plug },
    { name: 'Evidence', href: '/dashboard/evidence', icon: FileText },
    { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
  ]

  const isActive = (href) => {
    if (href === '/dashboard') {
      return location.pathname === '/dashboard'
    }
    return location.pathname.startsWith(href)
  }

  const activeNavItem = navigation.find((item) => isActive(item.href))
  const headerTitle =
    activeNavItem?.name ||
    (location.pathname.startsWith('/dashboard/settings') ? 'Settings' : 'Overview')

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-slate-50 border-r border-slate-200 z-50 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Top Section */}
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-lg font-semibold text-slate-900">Acme SOC2</h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-500 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative" ref={projectSwitcherRef}>
              <button
                onClick={() => setProjectSwitcherOpen(!projectSwitcherOpen)}
                className="w-full flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <span className="text-sm font-medium text-slate-900 truncate">
                  {loadingProjects ? 'Loading...' : selectedProject?.name || 'Select Project'}
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${projectSwitcherOpen ? 'rotate-180' : ''}`} />
              </button>
              {projectSwitcherOpen && projects.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleProjectSwitch(project)}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 transition-colors ${
                        selectedProject?.id === project.id
                          ? 'bg-indigo-50 text-indigo-900 font-medium'
                          : 'text-slate-700'
                      }`}
                    >
                      {project.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        active
                          ? 'bg-indigo-50 text-indigo-900 border-r-2 border-indigo-900 font-medium'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-slate-200 space-y-2">
            <Link
              to="/dashboard/settings"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname.startsWith('/dashboard/settings')
                ? 'bg-indigo-50 text-indigo-900 font-medium'
                : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm">Settings</span>
            </Link>
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">John Doe</p>
                <p className="text-xs text-slate-500 truncate">john@acme.com</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 hover:border-indigo-300 hover:text-indigo-900 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16">
          <div className="flex items-center justify-between h-full px-4 lg:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-slate-500 hover:text-slate-700"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-slate-900">{headerTitle}</h2>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/docs"
                className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <HelpCircle className="w-5 h-5" />
              </Link>
              <button className="text-slate-600 hover:text-slate-900 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="px-4 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
                Feedback
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
      </div>
    </div>
  )
}

export default AppLayout

