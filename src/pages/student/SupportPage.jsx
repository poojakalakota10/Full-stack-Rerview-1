import React, { useState } from 'react'
import '../../styles/pages/SupportPage.css'

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('services')
  const [selectedService, setSelectedService] = useState(null)

  const supportServices = [
    {
      id: 1,
      name: 'Counseling Services',
      icon: '🎯',
      availability: 'Mon-Fri, 9 AM - 5 PM',
      contact: 'counseling@university.edu',
      phone: '(555) 123-4567',
      description: 'Professional counseling for mental health support'
    },
    {
      id: 2,
      name: 'Health Center',
      icon: '⚕️',
      availability: '24/7',
      contact: 'health@university.edu',
      phone: '(555) 123-4568',
      description: 'Medical services and health advice'
    },
    {
      id: 3,
      name: 'Peer Support',
      icon: '🤝',
      availability: 'Mon-Sun, 6 PM - 10 PM',
      contact: 'peers@university.edu',
      phone: '(555) 123-4569',
      description: 'Student peer support and mentoring'
    },
    {
      id: 4,
      name: 'Nutritionist',
      icon: '🥗',
      availability: 'Tue-Thu, 10 AM - 4 PM',
      contact: 'nutrition@university.edu',
      phone: '(555) 123-4570',
      description: 'Nutrition advice and dietary planning'
    },
    {
      id: 5,
      name: 'Crisis Hotline',
      icon: '🆘',
      availability: '24/7',
      contact: 'crisis@university.edu',
      phone: '(555) 123-HELP (4357)',
      description: 'Emergency mental health support'
    },
  ]

  const faqItems = [
    {
      id: 1,
      question: 'How do I schedule a counseling appointment?',
      answer: 'You can schedule an appointment by calling the counseling services office or visiting their website. Most services offer walk-in hours as well.'
    },
    {
      id: 2,
      question: 'Is counseling confidential?',
      answer: 'Yes, all counseling services are confidential and protected by privacy laws. Information is only shared with consent or in emergency situations.'
    },
    {
      id: 3,
      question: 'Are there any costs for health services?',
      answer: 'Most services are covered by your student health fees. Some may require additional fees, but financial assistance is available.'
    },
    {
      id: 4,
      question: 'Can I access services online?',
      answer: 'Yes, many services offer virtual appointments. Check with each service for their online availability.'
    },
    {
      id: 5,
      question: 'What if I need emergency help?',
      answer: 'For emergencies, call 911 or contact our crisis hotline at (555) 123-HELP available 24/7.'
    },
  ]

  const [faqs, setFaqs] = useState(faqItems)

  const toggleFaq = (id) => {
    setFaqs(faqs.map(faq => 
      faq.id === id ? { ...faq, expanded: !faq.expanded } : faq
    ))
  }

  return (
    <div className="support-page">
      <div className="page-header">
        <h1>Support Services</h1>
        <p>Access comprehensive support services for your health and wellness</p>
      </div>

      <div className="support-tabs">
        <button 
          className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          Support Services
        </button>
        <button 
          className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
          onClick={() => setActiveTab('faq')}
        >
          FAQ
        </button>
      </div>

      {activeTab === 'services' && (
        <div className="services-section">
          <div className="services-grid">
            {supportServices.map(service => (
              <div 
                key={service.id} 
                className={`service-card ${selectedService?.id === service.id ? 'expanded' : ''}`}
                onClick={() => setSelectedService(selectedService?.id === service.id ? null : service)}
              >
                <div className="service-header">
                  <span className="service-icon">{service.icon}</span>
                  <h3>{service.name}</h3>
                </div>
                
                {selectedService?.id === service.id && (
                  <div className="service-details">
                    <p className="service-description">{service.description}</p>
                    <div className="service-info">
                      <div className="info-item">
                        <span className="label">Availability:</span>
                        <span className="value">{service.availability}</span>
                      </div>
                      <div className="info-item">
                        <span className="label">Email:</span>
                        <span className="value">{service.contact}</span>
                      </div>
                      <div className="info-item">
                        <span className="label">Phone:</span>
                        <span className="value">{service.phone}</span>
                      </div>
                    </div>
                    <button className="contact-btn">Contact Service →</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'faq' && (
        <div className="faq-section">
          <div className="faq-list">
            {faqs.map(faq => (
              <div key={faq.id} className="faq-item">
                <button 
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="icon">{faq.expanded ? '−' : '+'}</span>
                </button>
                {faq.expanded && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SupportPage
