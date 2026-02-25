# Student Wellness Platform - User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Student Guide](#student-guide)
3. [Admin Guide](#admin-guide)
4. [Features Overview](#features-overview)
5. [Tips & Tricks](#tips--tricks)

## Getting Started

### Launching the Application

1. **Open Terminal/PowerShell**
   ```bash
   cd "c:\Desktop\Student Wellness"
   npm install
   npm run dev
   ```

2. **Browser Opens Automatically**
   - Application loads at `http://localhost:3000`
   - Login page is displayed

### Login Process

1. If you're new, click the **Sign up** link below the form to create an account.
2. Choose your role: **Student** or **Admin**
3. Enter credentials (see Demo Credentials below) or use your newly registered email/password
4. Click **Login**
5. If the email/password combination is incorrect, an "Invalid email or password" message will appear.

#### Demo Credentials

**Student Account:**
- Email: `student@university.edu`
- Password: `password123`

**Admin Account:**
- Email: `admin@university.edu`
- Password: `admin123`

> Accounts you create via the Sign up page are stored in your browser's `localStorage`. You can close the tab or reload and the email/password will still work later (until you clear storage).

---

## Student Guide

### Dashboard Overview

After login, students see a personalized wellness dashboard with:
- Welcome message and wellness tips
- Quick statistics about resources accessed and programs joined
- Recent activity log
- Quick access buttons to key sections

### 1. Health & Wellness Resources

**Access**: Click "Health Resources" in the sidebar

#### Features:
- **Browse Resources**: View health materials organized by category
- **Filter by Category**: 
  - All Resources
  - Mental Health
  - Nutrition
  - Fitness
  - General Wellness

#### Resource Types:
- **Articles**: Read wellness tips and information
- **Videos**: Watch educational content
- **Guides**: Comprehensive wellness guides

#### What to Do:
1. Select a category to filter resources
2. View resource details
3. Click "Access Resource" to view full content

#### Available Resources:
- Stress Management Techniques
- Anxiety and Panic Attacks
- Depression Support Guide
- Nutrition Basics
- Meal Planning Guide
- Healthy Snack Ideas
- Beginner Fitness Routine
- Home Workouts Guide
- Sleep and Rest Guide

### 2. Wellness Programs

**Access**: Click "Wellness Programs" in the sidebar

#### Features:
- **Join Programs**: Enroll in structured wellness initiatives
- **Program Details**: View schedule, duration, and participant count
- **Track Participation**: See which programs you've joined

#### Available Programs:
1. **Yoga for Beginners**
   - Schedule: Mon, Wed, Fri - 6:00 PM
   - Duration: 4 weeks
   - Best for: Beginners, flexibility improvement

2. **Mindfulness Meditation**
   - Schedule: Daily - 7:00 AM
   - Duration: 8 weeks
   - Best for: Stress reduction, mental clarity

3. **Nutrition Workshop**
   - Schedule: Thu - 5:00 PM
   - Duration: 6 weeks
   - Best for: Healthy eating habits, diet planning

4. **Running Club**
   - Schedule: Sat, Sun - 7:00 AM
   - Duration: Ongoing
   - Best for: Fitness enthusiasts, cardio health

5. **Sleep Wellness Program**
   - Schedule: Wed - 8:00 PM
   - Duration: 4 weeks
   - Best for: Better sleep quality

6. **Mental Health Support Group**
   - Schedule: Tue - 6:00 PM
   - Duration: Ongoing
   - Best for: Mental health support, peer connection

#### How to Join:
1. Browse available programs
2. Click "Join Program" on any program card
3. Button changes to "✓ Joined" when enrolled
4. Click again to leave the program

### 3. Support Services

**Access**: Click "Support Services" in the sidebar

#### Two Main Sections:

**A. Support Services Directory**
- Click on any service card to expand and see:
  - Service description
  - Availability hours
  - Email contact
  - Phone number
  - Contact button

**B. FAQ Section**
- Click "FAQ" tab to see frequently asked questions
- Click the "+" icon to expand an answer
- Click "-" icon to collapse

#### Available Services:
1. **Counseling Services**
   - Professional mental health support
   - Available: Mon-Fri, 9 AM - 5 PM
   - Contact: counseling@university.edu

2. **Health Center**
   - Medical services and health advice
   - Available: 24/7
   - Phone: (555) 123-4568

3. **Peer Support**
   - Student peer support and mentoring
   - Available: Mon-Sun, 6 PM - 10 PM

4. **Nutritionist**
   - Nutrition advice and dietary planning
   - Available: Tue-Thu, 10 AM - 4 PM

5. **Crisis Hotline**
   - Emergency mental health support
   - Available: 24/7
   - Phone: (555) 123-HELP (4357)

#### FAQ Topics:
- How to schedule appointments
- Confidentiality and privacy
- Costs and financial assistance
- Online access options
- Emergency support

### Navigation Tips

**Sidebar Menu**:
- Click "Home" to return to dashboard
- Click any menu item to navigate
- On mobile, click hamburger menu (☰) to open/close sidebar

**Top Navigation**:
- See your name and role in top right
- Click "Logout" to exit the application

---

## Admin Guide

### Dashboard Overview

After login, admins see a management dashboard with:
- Platform statistics (total users, resources, programs, engagement)
- Recent activity feed
- Quick action buttons
- Overall platform health

### 1. Manage Health Resources

**Access**: Click "Manage Resources" in the sidebar

#### View Existing Resources
- Table showing all resources
- Information: Title, Category, Type, Author, Status, Views, Date
- Status: Published or Draft

#### Add New Resource

**Steps**:
1. Click "+ Add New Resource" button
2. Fill in the form:
   - **Title**: Resource name
   - **Category**: Choose from dropdown
     - General Wellness
     - Mental Health
     - Nutrition
     - Fitness
   - **Type**: Article, Video, or Guide
   - **Author**: Creator name
3. Click "Save Resource"
4. New resource appears in the table (as Draft)

#### Manage Resources

**Publish a Resource**:
- In the Actions column, click "Publish"
- Status changes from Draft to Published
- Resource becomes visible to students

**Delete a Resource**:
- In the Actions column, click "Delete"
- Resource is removed from the system

#### Resource Status Meanings:
- **Published**: Available for students to access
- **Draft**: Under preparation, not visible to students

### 2. Manage Wellness Programs

**Access**: Click "Manage Programs" in the sidebar

#### View Existing Programs
- Table showing all programs
- Information: Name, Category, Instructor, Schedule, Enrollment, Status

#### Add New Program

**Steps**:
1. Click "+ Add New Program" button
2. Fill in the form:
   - **Program Name**: Title of the program
   - **Category**: Type of wellness program
   - **Instructor**: Person leading the program
   - **Schedule**: When it runs (e.g., "Mon, Wed, Fri - 6:00 PM")
   - **Capacity**: Maximum participants (as a number)
3. Click "Create Program"
4. New program appears in the table (as Planning)

#### Manage Programs

**Activate a Program**:
- In the Actions column, click "Activate"
- Status changes from Planning to Active
- Students can now join the program

**Edit a Program**:
- Click "Edit" to modify program details

**Delete a Program**:
- Click "Delete" to remove the program

#### Program Status Meanings:
- **Active**: Open for student enrollment
- **Planning**: Under development, not yet available

#### Enrollment Information:
- Shows "Enrolled/Capacity" (e.g., 24/30)
- Helps track program capacity

### 3. View Analytics Dashboard

**Access**: Click "Analytics" in the sidebar

#### Metrics Overview

**Four Key Metrics Cards**:
1. **Total Student Access**: Overall platform usage
2. **Resource Views**: How many resources are being viewed
3. **Program Enrollments**: Total program enrollments
4. **Support Contacts**: Support service inquiries

Each card shows:
- Current number
- Percentage change from previous period

#### Time Range Filter
- Select time period: Week, Month, Quarter, or Year
- View data for specific timeframe

#### Resource Performance

**Table showing**:
- Resource category
- Total views
- Engagement percentage
- Visual progress bar

**Insights**:
- Mental Health: Highest engagement
- Fitness: Strong participation
- Nutrition: Good engagement
- General Wellness: Growing interest

#### Program Performance

**Table showing**:
- Program name
- Total enrollments
- Completion rate
- Visual progress bar

**Key Programs**:
- Highest enrollment: Running Club (45 participants)
- Best completion: Mindfulness Meditation (95%)
- Good engagement across all programs

#### Key Insights Section

**Four insight cards showing**:
- Top resource by views
- Most popular program
- User satisfaction rating
- Peak access time

#### Use Analytics To:
- Identify popular resources
- Optimize program scheduling
- Understand usage patterns
- Make data-driven improvements

---

## Features Overview

### Navigation

**For All Users**:
- Top navigation bar with user name and logout button
- Sidebar with menu items (collapsible on mobile)
- Responsive design for all device sizes

### User Experience Features

**Animations & Effects**:
- Smooth card hover effects
- Transitions on button clicks
- Gradient backgrounds
- Professional color scheme

**Responsive Design**:
- Desktop: Full sidebar view
- Tablet: Adjusted layout
- Mobile: Hamburger menu, stacked content

### Data Management

**Student Data**:
- Resources accessed
- Programs joined
- Recent activities
- Usage statistics

**Admin Data**:
- Resource inventory
- Program management
- User statistics
- Performance metrics

---

## Tips & Tricks

### For Students

1. **Quick Learning**: Browse resources by category to find what you need
2. **Join Multiple Programs**: Combine programs for holistic wellness
3. **Set Reminders**: Note program schedules to not miss sessions
4. **Check Support Services**: Bookmark frequently used services
5. **Read FAQs**: Most questions are answered in the FAQ section

### For Admins

1. **Regular Updates**: Keep resources current and relevant
2. **Monitor Engagement**: Check analytics to see what works
3. **Program Scheduling**: Space programs throughout the week
4. **Capacity Planning**: Monitor enrollment rates
5. **Resource Quality**: Remove outdated resources regularly

### General Tips

1. **Logout When Done**: Click logout to end your session
2. **Use Filters**: Resources and programs have filters for easy browsing
3. **Mobile Friendly**: All features work on mobile devices
4. **Responsive Design**: Try resizing your browser to see responsive behavior
5. **Try All Features**: Explore both roles to understand the full application

### Keyboard Shortcuts

- **Tab**: Navigate between elements
- **Enter**: Click buttons and submit forms
- **Escape**: Close modals (if implemented)

### Troubleshooting

**Problem**: Login not working
- **Solution**: Check your email and password
- **Demo Credentials**: Use provided test accounts

**Problem**: Can't see programs I joined
- **Solution**: Refresh the page (F5)
- **Check Status**: Program must be "Active" to appear

**Problem**: New resource not showing
- **Solution**: Make sure resource is "Published"
- **Check Category**: Filter for correct category

**Problem**: Analytics showing no data
- **Solution**: Check time range filter
- **Wait**: May take a moment to load

---

## Application Structure

### Student Flow
1. Login → Student Dashboard → Select Section → View Content

### Admin Flow
1. Login → Admin Dashboard → Manage Content → View Analytics

### Role-Based Access
- **Students**: Can view but not edit
- **Admins**: Can create, edit, and delete content

---

## Features by Role

### Student Features ✓
- ✓ View dashboard
- ✓ Browse resources
- ✓ Join programs
- ✓ Access support services
- ✓ View FAQs
- ✓ Track activities

### Admin Features ✓
- ✓ Create resources
- ✓ Publish/unpublish resources
- ✓ Delete resources
- ✓ Create programs
- ✓ Manage program status
- ✓ View analytics
- ✓ Track metrics

---

## Contact & Support

For help with:
- **Technical Issues**: Check browser console (F12) for errors
- **Feature Questions**: Review this guide
- **General Support**: Contact system administrator

---

## Quick Start Checklist

- [ ] Install Node.js and npm
- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Login with demo credentials
- [ ] Explore student portal
- [ ] Explore admin portal
- [ ] Customize for your needs
- [ ] Deploy to production

---

**Document Version**: 1.0
**Last Updated**: February 2026
**For Questions**: Contact the development team
