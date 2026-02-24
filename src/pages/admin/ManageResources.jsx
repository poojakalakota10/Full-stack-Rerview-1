import React, { useState } from 'react'
import '../../styles/pages/ManageResources.css'

const ManageResources = () => {
  const [resources, setResources] = useState([
    {
      id: 1,
      title: 'Stress Management Techniques',
      category: 'mental-health',
      type: 'Article',
      author: 'Dr. Johnson',
      status: 'Published',
      views: 245,
      created: '2025-12-01'
    },
    {
      id: 2,
      title: 'Anxiety and Panic Attacks',
      category: 'mental-health',
      type: 'Video',
      author: 'Dr. Smith',
      status: 'Published',
      views: 180,
      created: '2025-11-28'
    },
    {
      id: 3,
      title: 'Nutrition Basics',
      category: 'nutrition',
      type: 'Article',
      author: 'Nutritionist Kate',
      status: 'Draft',
      views: 0,
      created: '2025-12-05'
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    category: 'general',
    type: 'Article',
    author: '',
  })

  const handleAddResource = () => {
    if (formData.title && formData.author) {
      const newResource = {
        id: Math.max(...resources.map(r => r.id), 0) + 1,
        ...formData,
        status: 'Draft',
        views: 0,
        created: new Date().toISOString().split('T')[0],
      }
      setResources([...resources, newResource])
      setFormData({ title: '', category: 'general', type: 'Article', author: '' })
      setShowForm(false)
    }
  }

  const handleDeleteResource = (id) => {
    setResources(resources.filter(r => r.id !== id))
  }

  const handlePublish = (id) => {
    setResources(resources.map(r => 
      r.id === id ? { ...r, status: 'Published' } : r
    ))
  }

  return (
    <div className="manage-resources">
      <div className="page-header">
        <h1>Manage Health Resources</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          + Add New Resource
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Create New Resource</h2>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Resource title"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="general">General Wellness</option>
                <option value="mental-health">Mental Health</option>
                <option value="nutrition">Nutrition</option>
                <option value="fitness">Fitness</option>
              </select>
            </div>

            <div className="form-group">
              <label>Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="Article">Article</option>
                <option value="Video">Video</option>
                <option value="Guide">Guide</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              placeholder="Author name"
            />
          </div>

          <div className="form-actions">
            <button className="save-btn" onClick={handleAddResource}>Save Resource</button>
            <button className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="resources-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Author</th>
              <th>Status</th>
              <th>Views</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map(resource => (
              <tr key={resource.id}>
                <td>{resource.title}</td>
                <td><span className="badge">{resource.category}</span></td>
                <td>{resource.type}</td>
                <td>{resource.author}</td>
                <td>
                  <span className={`status ${resource.status.toLowerCase()}`}>
                    {resource.status}
                  </span>
                </td>
                <td>{resource.views}</td>
                <td>{resource.created}</td>
                <td>
                  <div className="actions">
                    {resource.status === 'Draft' && (
                      <button 
                        className="action-btn publish"
                        onClick={() => handlePublish(resource.id)}
                      >
                        Publish
                      </button>
                    )}
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDeleteResource(resource.id)}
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

export default ManageResources
