# Student Wellness Platform

A comprehensive React-based web application designed to support student health and wellness. This platform provides access to health resources, wellness programs, and support services while offering admin functionality for managing content and tracking metrics.

## Features

### For Students
- **Health Resources**: Browse mental health, nutrition, fitness, and general wellness articles, videos, and guides
- **Wellness Programs**: Join and participate in guided wellness programs including yoga, meditation, nutrition workshops, and fitness clubs
- **Support Services**: Access mental health counseling, health center information, peer support, nutritionist services, and crisis hotlines
- **Personal Dashboard**: View personalized wellness journey with stats and recent activity

### For Administrators
- **Resource Management**: Create, publish, and manage health resources with categorization
- **Program Management**: Create, activate, and manage wellness programs with enrollment tracking
- **Analytics Dashboard**: Track platform usage metrics, resource performance, and program engagement
- **Usage Tracking**: Monitor student access patterns and program participation rates

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **Styling**: CSS3 with responsive design
- **State Management**: React Hooks (useState)

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx       # Top navigation bar
│   └── Sidebar.jsx          # Sidebar navigation
├── pages/
│   ├── LoginPage.jsx        # Authentication page (login + signup)
│   ├── SignupPage.jsx       # User registration page
│   ├── StudentDashboard.jsx # Student main dashboard
│   ├── AdminDashboard.jsx   # Admin main dashboard
│   ├── student/
│   │   ├── StudentHome.jsx
│   │   ├── ResourcesPage.jsx
│   │   ├── ProgramsPage.jsx
│   │   └── SupportPage.jsx
│   └── admin/
│       ├── AdminHome.jsx
│       ├── ManageResources.jsx
│       ├── ManagePrograms.jsx
│       └── Analytics.jsx
├── styles/
│   ├── index.css
│   ├── App.css
│   ├── Navigation.css
│   ├── LoginPage.css
│   ├── Dashboard.css
│   ├── Sidebar.css
│   └── pages/              # Page-specific styles
├── App.jsx
└── main.jsx
```

## Installation

1. **Navigate to project directory**
```bash
cd "Student Wellness"
```

2. **Install dependencies**
```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```
The application will open in your browser at `http://localhost:3000`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Demo Credentials

### Student Login
- Email: `student@university.edu`
- Password: `password123`

### Admin Login
- Email: `admin@university.edu`
- Password: `admin123`

## Features in Detail

### Student Dashboard
- **Home**: Quick access to wellness stats, recent activities, and quick links
- **Resources**: Searchable library of health and wellness materials
- **Programs**: Browse and join wellness programs with enrollment tracking
- **Support**: Access support services directory with contact information and FAQs

### Admin Dashboard
- **Dashboard**: Overview of platform metrics and recent activities
- **Manage Resources**: Add, edit, publish, and delete health resources
- **Manage Programs**: Create and manage wellness programs
- **Analytics**: View detailed performance metrics and user engagement data

## Responsive Design

The platform is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (below 768px)

## Key Components

### Navigation
- Sticky header with user information
- Logout functionality
- Responsive design with collapsible menu

### Sidebar Navigation
- Context-aware menu items based on user role
- Active route highlighting
- Collapsible on mobile devices

### Dashboard Layouts
- Flexible grid layouts
- Card-based information display
- Interactive forms and tables

## Color Scheme
- Primary Gradient: `#667eea` to `#764ba2` (Purple)
- Background: `#f5f7fa` (Light gray)
- Text Primary: `#333` (Dark gray)
- Text Secondary: `#666` (Medium gray)
- Accent: `#ddd` (Light borders)

## Future Enhancements

- Backend API integration for data persistence
- User authentication with JWT tokens
- Email notifications for program updates
- Calendar integration for event scheduling
- Video streaming for fitness and tutorial content
- Appointment booking system
- Mobile app version
- Advanced analytics with charts and graphs
- Personalized wellness recommendations
- Community forums and discussion boards

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized with Vite for fast builds and HMR
- CSS modules for scoped styling
- Lazy loading ready for future optimization
- Mobile-first responsive design

## Notes

- This is a frontend demonstration without backend integration
- All data is stored locally in component state (not persisted)
- Authentication is simulated and not secure for production use
- For production deployment, integrate with a secure backend API

## License

MIT

## Support

For issues or feature requests, please contact the development team.
