# Student Wellness Platform - Setup Guide

## Quick Start

### 1. Install Dependencies
Open PowerShell or Command Prompt in the project directory and run:
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will automatically open in your default browser at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## Project Setup Details

This project was created with the following configuration:

### Dependencies
- **react**: ^18.2.0 - React library
- **react-dom**: ^18.2.0 - React DOM library
- **react-router-dom**: ^6.20.0 - Client-side routing
- **axios**: ^1.6.2 - HTTP client (ready for API integration)

### Dev Dependencies
- **vite**: ^5.0.0 - Fast build tool
- **@vitejs/plugin-react**: ^4.2.1 - React plugin for Vite
- **@types/react**: ^18.2.37 - TypeScript types
- **@types/react-dom**: ^18.2.15 - TypeScript types for React DOM

## Available Scripts

In the project directory, you can run:

### `npm run dev`
- Starts the development server with hot module replacement (HMR)
- Opens the application in your browser automatically
- Changes to code are reflected immediately

### `npm run build`
- Creates an optimized production build
- Output is in the `dist/` folder
- Includes minification and tree-shaking

### `npm run preview`
- Locally preview the production build
- Useful for testing before deployment

## Application Structure

### Entry Points
- `index.html` - Main HTML file
- `src/main.jsx` - React application entry point
- `src/App.jsx` - Main App component with routing

### Key Directories
- `src/components/` - Reusable React components
- `src/pages/` - Page components for routing
- `src/styles/` - CSS styling files
- `public/` - Static assets (created by Vite)

## Login Credentials

Use these demo credentials to access different user roles:

### Student Account
- Email: `student@university.edu`
- Password: `password123`
- Access: Student dashboard, resources, programs, support

### Admin Account
- Email: `admin@university.edu`
- Password: `admin123`
- Access: Admin dashboard, resource management, program management, analytics

## Features Overview

### Student Portal
✅ Dashboard with wellness statistics
✅ Health resource library with categories
✅ Wellness program enrollment
✅ Support services directory
✅ Activity tracking

### Admin Portal
✅ Dashboard with platform metrics
✅ Create and manage health resources
✅ Create and manage wellness programs
✅ View analytics and engagement metrics
✅ Track user participation

## Technology Stack

- **Build Tool**: Vite (modern, fast development experience)
- **Framework**: React 18 (latest)
- **Routing**: React Router v6
- **Styling**: CSS3 with responsive design
- **State Management**: React Hooks (useState)
- **HTTP Client**: Axios (for future API integration)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Issue: npm install fails
**Solution**: 
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`
- Try installing again: `npm install`

### Issue: Port 3000 is already in use
**Solution**:
- Edit `vite.config.js` and change the port in the server config
- Or kill the process using port 3000

### Issue: Hot reload not working
**Solution**:
- Check browser console for errors
- Clear browser cache
- Restart the development server

## Notes for Development

1. **State Management**: Currently uses React Hooks. For larger applications, consider Redux or Zustand
2. **Backend Integration**: Axios is already configured for API calls
3. **Authentication**: Currently simulated. Implement proper auth with JWT tokens
4. **Data Persistence**: All data is stored in component state. Use backend database for production
5. **Environment Variables**: Create `.env` file for API endpoints and configuration

## Deployment

For deployment:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront
   - Any static file hosting

3. **Environment Configuration**:
   - Create `.env` file with production API endpoints
   - Update API calls in components to use environment variables

## Next Steps

1. Install dependencies: `npm install`
2. Start development: `npm run dev`
3. Explore the student and admin portals
4. Customize content and styling as needed
5. Integrate with your backend API
6. Deploy to production

## Support & Documentation

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

---

**Created**: February 2026
**Version**: 1.0.0
