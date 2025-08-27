# Student Management System

A comprehensive, modern Student Management System built with React, featuring role-based access control, dark mode, and responsive design.

## 🚀 Features

### **Role-Based Access Control**
- **Admin**: Complete system oversight, user management, reports, analytics
- **Teacher**: Course management, gradebook, attendance tracking, student performance
- **Student**: Course enrollment, assignments, grades, schedule, resources

### **Modern UI/UX**
- 🌙 Dark/Light mode with system preference detection
- 📱 Fully responsive design (mobile-first approach)
- ✨ Smooth animations with Framer Motion
- 📊 Interactive charts and data visualizations
- 🎨 Modern component library with Radix UI

### **Core Functionality**
- 🔐 Authentication with role-based routing
- 📈 Real-time dashboards with KPIs
- 📅 Calendar and scheduling system
- 💬 Messaging system between users
- 📁 File upload/download management
- 🔔 Notification system
- 🔍 Advanced search and filtering

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4.x
- **Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Routing**: React Router DOM
- **State Management**: React Context API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 Quick Start

### Demo Login
The application includes demo accounts for testing:

- **Admin**: Any email/password with "Admin" role selected
- **Teacher**: Any email/password with "Teacher" role selected  
- **Student**: Any email/password with "Student" role selected

### Role Switching
Once logged in, you can switch between roles using the dropdown in the top navigation bar for demonstration purposes.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Radix UI)
│   ├── Sidebar.jsx     # Navigation sidebar
│   ├── Navbar.jsx      # Top navigation bar
│   └── ...
├── contexts/           # React Context providers
│   ├── AuthContext.jsx # Authentication state
│   └── ThemeContext.jsx # Theme management
├── layouts/            # Page layouts
│   └── DashboardLayout.jsx
├── pages/              # Application pages
│   ├── admin/          # Admin-specific pages
│   ├── teacher/        # Teacher-specific pages
│   ├── student/        # Student-specific pages
│   └── ...
├── lib/                # Utility functions
│   └── utils.js
└── App.jsx             # Main application component
```

## 🎨 UI Components

### Admin Dashboard
- **Overview**: System statistics, recent activities, quick actions
- **User Management**: Students, teachers, staff management
- **Course Management**: Course creation, scheduling, enrollment
- **Reports & Analytics**: Comprehensive reporting with charts
- **System Settings**: Configuration and maintenance

### Teacher Portal
- **Dashboard**: Course overview, student performance, schedule
- **Course Management**: Content creation, assignments, resources
- **Gradebook**: Grade entry, calculations, progress tracking
- **Attendance**: Real-time attendance tracking
- **Student Performance**: Individual and class analytics

### Student Interface
- **Dashboard**: Personal overview, upcoming assignments, grades
- **Courses**: Enrolled courses, materials, announcements
- **Assignments**: Submission tracking, due dates, feedback
- **Grades**: Performance tracking, GPA calculation
- **Schedule**: Class timetable, events, calendar
- **Resources**: Course materials, downloads, library access

## 🎨 Theming

The application supports both light and dark themes:

- **Auto-detection**: Respects system preference
- **Manual toggle**: Theme switcher in navigation
- **Persistent**: Saves user preference in localStorage
- **Smooth transitions**: Animated theme switching

## 📱 Responsive Design

- **Mobile-first**: Optimized for mobile devices
- **Tablet support**: Adapted layouts for tablets
- **Desktop**: Full-featured desktop experience
- **Touch-friendly**: Optimized for touch interactions

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- **ESLint**: Configured for React best practices
- **Prettier**: Code formatting (recommended)
- **Component structure**: Functional components with hooks
- **File naming**: PascalCase for components, camelCase for utilities

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deployment Options

- **Vercel**: Recommended for React applications
- **Netlify**: Easy deployment with continuous integration
- **GitHub Pages**: Free hosting for static sites
- **Traditional hosting**: Upload `dist/` folder to web server

## 🔒 Security Considerations

- **Client-side only**: This is a frontend-only implementation
- **Mock authentication**: Replace with real authentication system
- **API integration**: Connect to backend services for production
- **Data validation**: Implement proper form validation
- **HTTPS**: Always use HTTPS in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide** - Beautiful icon library
- **Recharts** - Composable charting library
- **Framer Motion** - Production-ready motion library

## 📞 Support

For support, email support@example.com or create an issue in the repository.

---

**Built with ❤️ using modern web technologies**

