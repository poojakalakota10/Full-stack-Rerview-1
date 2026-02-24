import React, { useState } from 'react'
import '../../styles/pages/ResourcesPage.css'

const ResourcesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [resources] = useState([
    {
      id: 1,
      title: 'Stress Management Techniques',
      category: 'mental-health',
      description: 'Learn effective techniques to manage and reduce stress in daily life',
      type: 'Article',
      icon: '🧠',
      duration: '8 min read'
    },
    {
      id: 2,
      title: 'Anxiety and Panic Attacks',
      category: 'mental-health',
      description: 'Understanding anxiety and practical strategies to manage panic attacks',
      type: 'Video',
      icon: '🎥',
      duration: '12 min'
    },
    {
      id: 3,
      title: 'Depression Support Guide',
      category: 'mental-health',
      description: 'Comprehensive guide on recognizing and seeking help for depression',
      type: 'Guide',
      icon: '📖',
      duration: '15 min read'
    },
    {
      id: 4,
      title: 'Nutrition Basics',
      category: 'nutrition',
      description: 'Essential nutritional principles for healthy eating habits',
      type: 'Article',
      icon: '🥗',
      duration: '10 min read'
    },
    {
      id: 5,
      title: 'Meal Planning Guide',
      category: 'nutrition',
      description: 'Step-by-step guide to plan healthy meals for the week',
      type: 'Guide',
      icon: '📋',
      duration: '12 min read'
    },
    {
      id: 6,
      title: 'Healthy Snack Ideas',
      category: 'nutrition',
      description: 'Quick and nutritious snacks to maintain energy throughout the day',
      type: 'Video',
      icon: '🎥',
      duration: '5 min'
    },
    {
      id: 7,
      title: 'Beginner Fitness Routine',
      category: 'fitness',
      description: 'Start your fitness journey with these beginner-friendly exercises',
      type: 'Video',
      icon: '🎥',
      duration: '15 min'
    },
    {
      id: 8,
      title: 'Home Workouts Guide',
      category: 'fitness',
      description: 'Effective home workouts requiring minimal or no equipment',
      type: 'Guide',
      icon: '📖',
      duration: '20 min read'
    },
    {
      id: 9,
      title: 'Sleep and Rest Guide',
      category: 'general',
      description: 'Tips for improving sleep quality and establishing good sleep habits',
      type: 'Article',
      icon: '😴',
      duration: '10 min read'
    },
  ])

  const categories = [
    { id: 'all', name: 'All Resources' },
    { id: 'mental-health', name: 'Mental Health' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'fitness', name: 'Fitness' },
    { id: 'general', name: 'General Wellness' },
  ]

  const filteredResources = selectedCategory === 'all' 
    ? resources 
    : resources.filter(r => r.category === selectedCategory)

  return (
    <div className="resources-page">
      <div className="page-header">
        <h1>Health & Wellness Resources</h1>
        <p>Explore our comprehensive collection of health and wellness materials</p>
      </div>

      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="resources-grid">
        {filteredResources.map(resource => (
          <div key={resource.id} className="resource-card">
            <div className="resource-icon">{resource.icon}</div>
            <h3>{resource.title}</h3>
            <p className="resource-description">{resource.description}</p>
            <div className="resource-meta">
              <span className="resource-type">{resource.type}</span>
              <span className="resource-duration">{resource.duration}</span>
            </div>
            <button className="access-btn">Access Resource →</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResourcesPage
