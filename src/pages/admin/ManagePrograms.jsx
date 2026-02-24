import React, { useState } from 'react'
import '../../styles/pages/ManagePrograms.css'

const ManagePrograms = () => {
  const [programs, setPrograms] = useState([
    {
      id: 1,
      name: 'Yoga for Beginners',
      category: 'fitness',
      instructor: 'Sarah Miller',
      schedule: 'Mon, Wed, Fri - 6:00 PM',
      capacity: 30,
      enrolled: 24,
      status: 'Active',
      startDate: '2025-12-01'
    },
    {
      id: 2,
      name: 'Mindfulness Meditation',
      category: 'mental-health',
      instructor: 'Dr. Williams',
      schedule: 'Daily - 7:00 AM',
      capacity: 25,
      enrolled: 18,
      status: 'Active',
      startDate: '2025-11-15'
    },
    {
      id: 3,
      name: 'Nutrition Workshop',
      category: 'nutrition',
      instructor: 'Nutritionist Kate',
      schedule: 'Thu - 5:00 PM',
      capacity: 40,
      enrolled: 32,
      status: 'Planning',
      startDate: '2026-01-10'
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: 'fitness',
    instructor: '',
    schedule: '',
    capacity: '',
  })

  const handleAddProgram = () => {
    if (formData.name && formData.instructor && formData.capacity) {
      const newProgram = {
        id: Math.max(...programs.map(p => p.id), 0) + 1,
        ...formData,
        capacity: parseInt(formData.capacity),
        enrolled: 0,
        status: 'Planning',
        startDate: new Date().toISOString().split('T')[0],
      }
      setPrograms([...programs, newProgram])
      setFormData({ name: '', category: 'fitness', instructor: '', schedule: '', capacity: '' })
      setShowForm(false)
    }
  }

  const handleDeleteProgram = (id) => {
    setPrograms(programs.filter(p => p.id !== id))
  }

  const handleActivateProgram = (id) => {
    setPrograms(programs.map(p => 
      p.id === id ? { ...p, status: 'Active' } : p
    ))
  }

  return (
    <div className="manage-programs">
      <div className="page-header">
        <h1>Manage Wellness Programs</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add New Program
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Create New Program</h2>
          <div className="form-group">
            <label>Program Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Program name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="fitness">Fitness</option>
                <option value="mental-health">Mental Health</option>
                <option value="nutrition">Nutrition</option>
                <option value="general">General Wellness</option>
              </select>
            </div>

            <div className="form-group">
              <label>Capacity</label>
              <input
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                placeholder="Max participants"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Instructor</label>
            <input
              type="text"
              value={formData.instructor}
              onChange={(e) => setFormData({...formData, instructor: e.target.value})}
              placeholder="Instructor name"
            />
          </div>

          <div className="form-group">
            <label>Schedule</label>
            <input
              type="text"
              value={formData.schedule}
              onChange={(e) => setFormData({...formData, schedule: e.target.value})}
              placeholder="e.g., Mon, Wed, Fri - 6:00 PM"
            />
          </div>

          <div className="form-actions">
            <button className="save-btn" onClick={handleAddProgram}>Create Program</button>
            <button className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="programs-table">
        <table>
          <thead>
            <tr>
              <th>Program Name</th>
              <th>Category</th>
              <th>Instructor</th>
              <th>Schedule</th>
              <th>Enrolled</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.map(program => (
              <tr key={program.id}>
                <td>{program.name}</td>
                <td><span className="badge">{program.category}</span></td>
                <td>{program.instructor}</td>
                <td>{program.schedule}</td>
                <td>{program.enrolled}/{program.capacity}</td>
                <td>
                  <span className={`status ${program.status.toLowerCase()}`}>
                    {program.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    {program.status === 'Planning' && (
                      <button 
                        className="action-btn activate"
                        onClick={() => handleActivateProgram(program.id)}
                      >
                        Activate
                      </button>
                    )}
                    <button 
                      className="action-btn edit"
                      onClick={() => {}}
                    >
                      Edit
                    </button>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDeleteProgram(program.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManagePrograms
