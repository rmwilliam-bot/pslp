import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './components/Layout/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import AdminApplicationsPage from './pages/AdminApplicationsPage'
import AdminApplicationDetailsPage from './pages/AdminApplicationDetailsPage'
import LoginPage from './pages/LoginPage'
import ApplicantDashboardPage from './pages/ApplicantDashboardPage'
import ApplicantApplicationsPage from './pages/ApplicantApplicationsPage'
import ApplicantInstrumentsPage from './pages/ApplicantInstrumentsPage'
import ApplicationDetailsPage from './pages/ApplicationDetailsPage'
import ApplicationFormPage from './pages/ApplicationFormPage'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import LicenseExpiryPage from './pages/LicenseExpiryTable'
import ApplicationProgressPage from './pages/ApplicationProgressTable'
import ActiveLicenseProductsPage from './pages/ActiveLicenseProductsTable'
import TaskReviewPage from './pages/TaskReviewTable'  

/**
 * Protected Route with role access control
 */
const ProtectedRoute: React.FC<{
  children: React.ReactNode
  allowedRoles?: Array<'admin' | 'reviewer' | 'applicant'>
}> = ({ children, allowedRoles }) => {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'applicant' ? '/applicant' : '/'} replace />
  }

  return <>{children}</>
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          {/* Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* ADMIN AREA */}
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={['admin', 'reviewer']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="applications" element={<AdminApplicationsPage />} />
            <Route path="license-expiry" element={<LicenseExpiryPage />} />
            <Route path="application-progress" element={<ApplicationProgressPage />} />
            <Route path="active-license-products" element={<ActiveLicenseProductsPage />} />
            <Route path="task-review" element={<TaskReviewPage />} />
            <Route path="applications/:id" element={<AdminApplicationDetailsPage />} />
          </Route>

          {/* APPLICANT AREA */}
          <Route
            path="/applicant"
            element={
              <DashboardLayout />
            }
          >
            <Route index element={<ApplicantDashboardPage />} />
            <Route path="applications" element={<ApplicantApplicationsPage />} />
            <Route path="applications/:id" element={<ApplicationDetailsPage />} />
            <Route path="instruments" element={<ApplicantInstrumentsPage />} />
            <Route path="apply" element={<ApplicationFormPage />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
