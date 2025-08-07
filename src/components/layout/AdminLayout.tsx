import React from 'react'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'

const AdminLayout: React.FC = () => {
  const { sidebarCollapsed } = useSelector((state: RootState) => state.ui)

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar />
      
      {/* Main Content */}
      <div className={`${sidebarCollapsed ? 'admin-main expanded' : 'admin-main'}`}>
        {/* Header */}
        <AdminHeader />
        
        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
