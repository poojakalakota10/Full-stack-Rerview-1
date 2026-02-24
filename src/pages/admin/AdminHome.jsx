import React from 'react'
import '../../styles/pages/AdminHome.css'

const AdminHome = () => {
  const stats = [
    { icon: '👥', label: 'Total Students', value: 1250, trend: '+5%' },
    { icon: '📚', label: 'Resources', value: 84, trend: '+8' },
    { icon: '⚙️', label: 'Active Programs', value: 12, trend: '+2' },
    { icon: '📈', label: 'Engagement Rate', value: '78%', trend: '+3%' },
  ]

  const recentActivities = [
    { id: 1, action: 'New resource added', resource: 'Sleep Wellness Guide', time: '1 hour ago' },
    { id: 2, action: 'Program updated', resource: 'Yoga for Beginners', time: '3 hours ago' },
    { id: 3, action: 'Student feedback', resource: '5-star rating received', time: '5 hours ago' },
    { id: 4, action: 'Report generated', resource: 'Monthly analytics', time: '1 day ago' },
  ]

  return (
    <div className="admin-home">
      <div className="welcome-section">
        <h1>Admin Dashboard</h1>
        <p>Manage wellness resources, programs, and track platform metrics</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-trend">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="activities-section">
        <h2>Recent Activities</h2>
        <div className="activity-list">
          {recentActivities.map(activity => (
            <div key={activity.id} className="activity-item">
              <span className="activity-icon">📝</span>
              <div className="activity-content">
                <p><strong>{activity.action}</strong></p>
                <small>{activity.resource}</small>
              </div>
              <span className="activity-time">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <a href="/admin/resources" className="action-card">
            <span className="action-icon">📚</span>
            <span>Manage Resources</span>
          </a>
          <a href="/admin/programs" className="action-card">
            <span className="action-icon">⚙️</span>
            <span>Manage Programs</span>
          </a>
          <a href="/admin/analytics" className="action-card">
            <span className="action-icon">📊</span>
            <span>View Analytics</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default AdminHome
