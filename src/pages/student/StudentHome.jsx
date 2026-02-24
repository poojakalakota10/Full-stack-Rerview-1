import React from 'react'
import '../../styles/pages/StudentHome.css'

const StudentHome = () => {
  const stats = [
    { icon: '📚', label: 'Resources Accessed', value: 24 },
    { icon: '🏋️', label: 'Programs Joined', value: 5 },
    { icon: '💧', label: 'Wellness Goals Met', value: 18 },
  ]

  const recentActivities = [
    { id: 1, type: 'resource', text: 'Viewed "Stress Management Tips"', time: '2 hours ago' },
    { id: 2, type: 'program', text: 'Completed Yoga Session', time: '1 day ago' },
    { id: 3, type: 'resource', text: 'Read Healthy Eating Guide', time: '2 days ago' },
  ]

  return (
    <div className="student-home">
      <div className="welcome-section">
        <h1>Welcome to Your Wellness Journey</h1>
        <p>Manage your health and well-being with our comprehensive resources and programs</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-section">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="activity-item">
              <span className="activity-icon">
                {activity.type === 'resource' ? '📚' : '🏋️'}
              </span>
              <div className="activity-content">
                <p>{activity.text}</p>
                <small>{activity.time}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-links">
        <h2>Quick Access</h2>
        <div className="links-grid">
          <a href="/student/resources" className="quick-link">
            <span>📚</span>
            <span>Browse Resources</span>
          </a>
          <a href="/student/programs" className="quick-link">
            <span>🏋️</span>
            <span>Join Programs</span>
          </a>
          <a href="/student/support" className="quick-link">
            <span>🆘</span>
            <span>Get Support</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default StudentHome
