import React, { useState } from 'react'
import '../../styles/pages/ProgramsPage.css'

const ProgramsPage = () => {
  const [programs] = useState([
    {
      id: 1,
      name: 'Yoga for Beginners',
      category: 'fitness',
      icon: '🧘',
      description: 'Learn basic yoga poses and breathing techniques',
      schedule: 'Mon, Wed, Fri - 6:00 PM',
      duration: '4 weeks',
      participants: 24,
      joined: true
    },
    {
      id: 2,
      name: 'Mindfulness Meditation',
      category: 'mental-health',
      icon: '🧠',
      description: 'Develop meditation practice for stress reduction',
      schedule: 'Daily - 7:00 AM',
      duration: '8 weeks',
      participants: 18,
      joined: true
    },
    {
      id: 3,
      name: 'Nutrition Workshop',
      category: 'nutrition',
      icon: '🥗',
      description: 'Interactive sessions on balanced diet and healthy eating',
      schedule: 'Thu - 5:00 PM',
      duration: '6 weeks',
      participants: 32,
      joined: false
    },
    {
      id: 4,
      name: 'Running Club',
      category: 'fitness',
      icon: '🏃',
      description: 'Join our community running group for all fitness levels',
      schedule: 'Sat, Sun - 7:00 AM',
      duration: 'Ongoing',
      participants: 45,
      joined: false
    },
    {
      id: 5,
      name: 'Sleep Wellness Program',
      category: 'general',
      icon: '😴',
      description: 'Improve your sleep quality with science-backed methods',
      schedule: 'Wed - 8:00 PM',
      duration: '4 weeks',
      participants: 15,
      joined: false
    },
    {
      id: 6,
      name: 'Mental Health Support Group',
      category: 'mental-health',
      icon: '🤝',
      description: 'Peer support group for mental wellbeing discussions',
      schedule: 'Tue - 6:00 PM',
      duration: 'Ongoing',
      participants: 22,
      joined: false
    },
  ])

  const [joinedPrograms, setJoinedPrograms] = useState(programs.filter(p => p.joined).map(p => p.id))

  const handleJoinProgram = (programId) => {
    if (joinedPrograms.includes(programId)) {
      setJoinedPrograms(joinedPrograms.filter(id => id !== programId))
    } else {
      setJoinedPrograms([...joinedPrograms, programId])
    }
  }

  return (
    <div className="programs-page">
      <div className="page-header">
        <h1>Wellness Programs</h1>
        <p>Participate in guided wellness programs to achieve your health goals</p>
      </div>

      <div className="programs-grid">
        {programs.map(program => (
          <div key={program.id} className="program-card">
            <div className="program-icon">{program.icon}</div>
            <h3>{program.name}</h3>
            <p className="program-description">{program.description}</p>
            
            <div className="program-details">
              <div className="detail">
                <span className="label">Schedule:</span>
                <span className="value">{program.schedule}</span>
              </div>
              <div className="detail">
                <span className="label">Duration:</span>
                <span className="value">{program.duration}</span>
              </div>
              <div className="detail">
                <span className="label">Participants:</span>
                <span className="value">{program.participants}</span>
              </div>
            </div>

            <button
              className={`join-btn ${joinedPrograms.includes(program.id) ? 'joined' : ''}`}
              onClick={() => handleJoinProgram(program.id)}
            >
              {joinedPrograms.includes(program.id) ? '✓ Joined' : 'Join Program'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgramsPage
