import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { toggleSidebar } from '../../store/slices/uiSlice'
import { LayoutDashboard, Users, Truck, Calendar, FileText, BarChart3, Settings, Shield, ChevronLeft, UserCheck, AlertTriangle, MapPin, Wrench, ClipboardList, TrendingUp, DollarSign } from 'lucide-react'

const AdminSidebar: React.FC = () => {
  const dispatch = useDispatch()
  const { sidebarCollapsed } = useSelector((state: RootState) => state.ui)
  const { user } = useSelector((state: RootState) => state.auth)
  const location = useLocation()

  const navigationItems = [
    {
      title: 'Dashboard',
      href: '/',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      title: 'User Management',
      icon: Users,
      children: [
        { title: 'All Users', href: '/users', icon: Users },
        { title: 'KYC Approvals', href: '/users/kyc-approvals', icon: UserCheck },
      ],
    },
    {
      title: 'Fleet Management',
      icon: Truck,
      children: [
        { title: 'Fleet Overview', href: '/fleet', icon: MapPin },
        { title: 'Vehicles', href: '/fleet/vehicles', icon: Truck },
        { title: 'Drivers', href: '/fleet/drivers', icon: Users },
        { title: 'Maintenance', href: '/fleet/maintenance', icon: Wrench },
      ],
    },
    {
      title: 'Booking Management',
      icon: Calendar,
      children: [
        { title: 'All Bookings', href: '/bookings', icon: Calendar },
        { title: 'Emergency Response', href: '/bookings/emergency', icon: AlertTriangle },
      ],
    },
    {
      title: 'Compliance',
      icon: FileText,
      children: [
        { title: 'Overview', href: '/compliance', icon: Shield },
        { title: 'Manifests', href: '/compliance/manifests', icon: FileText },
        { title: 'Reports', href: '/compliance/reports', icon: ClipboardList },
        { title: 'Audit Trail', href: '/compliance/audit-trail', icon: FileText },
      ],
    },
    {
      title: 'Analytics',
      icon: BarChart3,
      children: [
        { title: 'Dashboard', href: '/analytics', icon: BarChart3 },
        { title: 'Executive Reports', href: '/analytics/executive-reports', icon: TrendingUp },
      ],
    },
    {
      title: 'Settings',
      icon: Settings,
      children: [
        { title: 'General', href: '/settings', icon: Settings },
        { title: 'Pricing Config', href: '/settings/pricing', icon: DollarSign },
        { title: 'System Config', href: '/settings/system', icon: Settings },
      ],
    },
  ]

  const isActiveRoute = (href: string, exact = false) => {
    if (exact) {
      return location.pathname === href
    }
    return location.pathname.startsWith(href)
  }

  return (
    <aside className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''} custom-scrollbar overflow-y-auto`}>
      {/* Logo and Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!sidebarCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">HazWaste</h1>
              <p className="text-xs text-muted-foreground">Admin Portal</p>
            </div>
          </div>
        )}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg hover:bg-accent transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigationItems.map((item, index) => (
          <div key={index}>
            {item.children ? (
              // Parent with children
              <div className="space-y-1">
                <div className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground ${sidebarCollapsed ? 'justify-center' : ''}`}>
                  <item.icon className="w-5 h-5" />
                  {!sidebarCollapsed && <span>{item.title}</span>}
                </div>
                {!sidebarCollapsed && (
                  <div className="ml-4 space-y-1">
                    {item.children.map((child, childIndex) => (
                      <NavLink
                        key={childIndex}
                        to={child.href}
                        className={({ isActive }) =>
                          `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                            isActive
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                          }`
                        }
                      >
                        <child.icon className="w-4 h-4" />
                        <span>{child.title}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Single item
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  } ${sidebarCollapsed ? 'justify-center' : ''}`
                }
              >
                <item.icon className="w-5 h-5" />
                {!sidebarCollapsed && <span>{item.title}</span>}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* User Info */}
      {!sidebarCollapsed && user && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-card">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

export default AdminSidebar
