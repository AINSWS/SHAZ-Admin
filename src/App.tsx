import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from './store/store'
import { Toaster } from 'sonner'

// Layout Components
import AdminLayout from './components/layout/AdminLayout'
import AuthLayout from './components/layout/AuthLayout'

// Auth Components
import LoginPage from './pages/auth/LoginPage'

// Dashboard Components
import DashboardPage from './pages/dashboard/DashboardPage'

// User Management
import UsersPage from './pages/users/UsersPage'
import UserDetailsPage from './pages/users/UserDetailsPage'
import KYCApprovalsPage from './pages/users/KYCApprovalsPage'

// Fleet Management
import FleetPage from './pages/fleet/FleetPage'
import VehiclesPage from './pages/fleet/VehiclesPage'
import DriversPage from './pages/fleet/DriversPage'
import MaintenancePage from './pages/fleet/MaintenancePage'

// Booking Management
import BookingsPage from './pages/bookings/BookingsPage'
import BookingDetailsPage from './pages/bookings/BookingDetailsPage'
import EmergencyResponsePage from './pages/bookings/EmergencyResponsePage'

// Compliance Management
import CompliancePage from './pages/compliance/CompliancePage'
import ManifestsPage from './pages/compliance/ManifestsPage'
import ReportsPage from './pages/compliance/ReportsPage'
import AuditTrailPage from './pages/compliance/AuditTrailPage'

// Analytics
import AnalyticsPage from './pages/analytics/AnalyticsPage'
import ExecutiveReportsPage from './pages/analytics/ExecutiveReportsPage'

// System Configuration
import SettingsPage from './pages/settings/SettingsPage'
import PricingConfigPage from './pages/settings/PricingConfigPage'
import SystemConfigPage from './pages/settings/SystemConfigPage'

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}

function App() {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    // Initialize app settings, check auth status, etc.
    console.log('HazWaste Admin Portal initialized')
  }, [dispatch])

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={
          <AuthLayout>
            <LoginPage />
          </AuthLayout>
        } />

        {/* Protected Admin Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          {/* Dashboard */}
          <Route index element={<DashboardPage />} />
          
          {/* User Management */}
          <Route path="users" element={<UsersPage />} />
          <Route path="users/:userId" element={<UserDetailsPage />} />
          <Route path="users/kyc-approvals" element={<KYCApprovalsPage />} />
          
          {/* Fleet Management */}
          <Route path="fleet" element={<FleetPage />} />
          <Route path="fleet/vehicles" element={<VehiclesPage />} />
          <Route path="fleet/drivers" element={<DriversPage />} />
          <Route path="fleet/maintenance" element={<MaintenancePage />} />
          
          {/* Booking Management */}
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="bookings/:bookingId" element={<BookingDetailsPage />} />
          <Route path="bookings/emergency" element={<EmergencyResponsePage />} />
          
          {/* Compliance Management */}
          <Route path="compliance" element={<CompliancePage />} />
          <Route path="compliance/manifests" element={<ManifestsPage />} />
          <Route path="compliance/reports" element={<ReportsPage />} />
          <Route path="compliance/audit-trail" element={<AuditTrailPage />} />
          
          {/* Analytics */}
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="analytics/executive-reports" element={<ExecutiveReportsPage />} />
          
          {/* Settings */}
          <Route path="settings" element={<SettingsPage />} />
          <Route path="settings/pricing" element={<PricingConfigPage />} />
          <Route path="settings/system" element={<SystemConfigPage />} />
        </Route>

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Toast Notifications */}
      <Toaster 
        position="top-right" 
        richColors 
        closeButton 
        duration={5000}
      />
    </div>
  )
}

export default App
