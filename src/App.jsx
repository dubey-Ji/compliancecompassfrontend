import { Navigate, Route, Routes } from 'react-router-dom'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import LoginPage from './pages/LoginPage'
import OnboardingWizard from './pages/OnboardingWizard'
import SignUpPage from './pages/SignUpPage'
import VerifyEmailPage from './pages/VerifyEmailPage'
import Dashboard from './pages/Dashboard'
import ControlsList from './pages/ControlsList'
import ControlDetails from './pages/ControlDetails'
import IntegrationsList from './pages/IntegrationsList'
import IntegrationDetails from './pages/IntegrationDetails'
import EvidenceLibrary from './pages/EvidenceLibrary'
import ReportsPage from './pages/ReportsPage'
import Settings from './pages/Settings'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import AppLayout from './layouts/AppLayout'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" replace />} />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingWizard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/controls"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ControlsList />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/controls/:controlId"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ControlDetails />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/integrations"
        element={
          <ProtectedRoute>
            <AppLayout>
              <IntegrationsList />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/integrations/:integrationId"
        element={
          <ProtectedRoute>
            <AppLayout>
              <IntegrationDetails />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/evidence"
        element={
          <ProtectedRoute>
            <AppLayout>
              <EvidenceLibrary />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/reports"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ReportsPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/settings"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Settings />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignUpPage />
          </PublicRoute>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPasswordPage />
          </PublicRoute>
        }
      />
      <Route
        path="/verify-email"
        element={
          <PublicRoute>
            <VerifyEmailPage />
          </PublicRoute>
        }
      />
      <Route path="*" element={<Navigate to="/signup" replace />} />
    </Routes>
  )
}

export default App
