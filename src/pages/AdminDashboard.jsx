import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AdminHome from './admin/AdminHome'
import ManageResources from './admin/ManageResources'
import ManagePrograms from './admin/ManagePrograms'
import Analytics from './admin/Analytics'
import Sidebar from '../components/Sidebar'
import '../styles/Dashboard.css'

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: '📊', path: '/admin' },
    { id: 'resources', label: 'Manage Resources', icon: '📋', path: '/admin/resources' },
    { id: 'programs', label: 'Manage Programs', icon: '⚙️', path: '/admin/programs' },
    { id: 'analytics', label: 'Analytics', icon: '📈', path: '/admin/analytics' },
  ]

  return (
    <div className="dashboard">
      <Sidebar 
        items={menuItems} 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="dashboard-content">
        <button 
          className="toggle-sidebar-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/resources" element={<ManageResources />} />
          <Route path="/programs" element={<ManagePrograms />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </div>
  )
}

export default AdminDashboard
