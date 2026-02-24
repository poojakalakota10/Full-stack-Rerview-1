import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import StudentHome from './student/StudentHome'
import ResourcesPage from './student/ResourcesPage'
import ProgramsPage from './student/ProgramsPage'
import SupportPage from './student/SupportPage'
import Sidebar from '../components/Sidebar'
import '../styles/Dashboard.css'

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠', path: '/student' },
    { id: 'resources', label: 'Health Resources', icon: '📚', path: '/student/resources' },
    { id: 'programs', label: 'Wellness Programs', icon: '🏋️', path: '/student/programs' },
    { id: 'support', label: 'Support Services', icon: '🆘', path: '/student/support' },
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
          <Route path="/" element={<StudentHome />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default StudentDashboard
