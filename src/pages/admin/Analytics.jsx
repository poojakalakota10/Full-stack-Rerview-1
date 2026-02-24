import React, { useState } from 'react'
import '../../styles/pages/Analytics.css'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('month')

  const metrics = [
    { label: 'Total Student Access', value: '2,847', change: '+12%', icon: '📊' },
    { label: 'Resource Views', value: '15,234', change: '+18%', icon: '👁️' },
    { label: 'Program Enrollments', value: '523', change: '+25%', icon: '📚' },
    { label: 'Support Contacts', value: '346', change: '+8%', icon: '💬' },
  ]

  const resourceStats = [
    { name: 'Mental Health', views: 3245, engagement: '78%' },
    { name: 'Fitness', views: 2890, engagement: '85%' },
    { name: 'Nutrition', views: 2456, engagement: '72%' },
    { name: 'General Wellness', views: 1987, engagement: '65%' },
  ]

  const programStats = [
    { name: 'Yoga for Beginners', enrollment: 24, completion: '92%' },
    { name: 'Mindfulness Meditation', enrollment: 18, completion: '95%' },
    { name: 'Nutrition Workshop', enrollment: 32, completion: '88%' },
    { name: 'Running Club', enrollment: 45, completion: '76%' },
  ]

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h1>Analytics & Metrics</h1>
        <div className="time-filter">
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-card">
            <div className="metric-icon">{metric.icon}</div>
            <div className="metric-info">
              <p className="metric-label">{metric.label}</p>
              <p className="metric-value">{metric.value}</p>
              <p className="metric-change positive">{metric.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="analytics-container">
        <div className="analytics-section">
          <h2>Resource Performance</h2>
          <div className="stats-table">
            <div className="table-header">
              <div className="col">Resource Category</div>
              <div className="col">Total Views</div>
              <div className="col">Engagement</div>
            </div>
            {resourceStats.map((stat, idx) => (
              <div key={idx} className="table-row">
                <div className="col">{stat.name}</div>
                <div className="col">{stat.views}</div>
                <div className="col">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: stat.engagement }}
                    ></div>
                    <span className="progress-text">{stat.engagement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-section">
          <h2>Program Performance</h2>
          <div className="stats-table">
            <div className="table-header">
              <div className="col">Program Name</div>
              <div className="col">Enrollments</div>
              <div className="col">Completion Rate</div>
            </div>
            {programStats.map((stat, idx) => (
              <div key={idx} className="table-row">
                <div className="col">{stat.name}</div>
                <div className="col">{stat.enrollment}</div>
                <div className="col">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: stat.completion }}
                    ></div>
                    <span className="progress-text">{stat.completion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h2>Key Insights</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <h4>Top Resource</h4>
            <p className="insight-value">Mental Health Articles</p>
            <p className="insight-detail">3,245 views this month</p>
          </div>
          <div className="insight-card">
            <h4>Most Popular Program</h4>
            <p className="insight-value">Running Club</p>
            <p className="insight-detail">45 active participants</p>
          </div>
          <div className="insight-card">
            <h4>User Satisfaction</h4>
            <p className="insight-value">4.5/5 ⭐</p>
            <p className="insight-detail">Based on 234 reviews</p>
          </div>
          <div className="insight-card">
            <h4>Peak Access Time</h4>
            <p className="insight-value">6:00 PM - 9:00 PM</p>
            <p className="insight-detail">42% of daily traffic</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
