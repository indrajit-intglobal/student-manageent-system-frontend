// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import './App.css';
// Context
import { ThemeProvider } from "./contexts/ThemeContext";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Public Pages
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminTeachers from "./pages/admin/AdminTeachers";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminSchedule from "./pages/admin/AdminSchedule";
import AdminAttendance from "./pages/admin/AdminAttendanceSimple";
import AdminReports from "./pages/admin/AdminReports";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";
import AdminMessages from "./pages/admin/AdminMessages";

// Teacher Pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherCourses from "./pages/teacher/TeacherCourses";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";
import TeacherGradebook from "./pages/teacher/TeacherGradebook";
import TeacherStudents from "./pages/teacher/TeacherStudents";
import TeacherMessages from "./pages/teacher/TeacherMessages";
import TeacherResources from "./pages/teacher/TeacherResources";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentCourses from "./pages/student/StudentCourses";
import StudentAssignments from "./pages/student/StudentAssignments";
import StudentGrades from "./pages/student/StudentGrades";
import StudentSchedule from "./pages/student/StudentSchedule";
import StudentMessages from "./pages/student/StudentMessages";
import StudentResources from "./pages/student/StudentResources";

// Common Pages
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles.length && !allowedRoles.includes(user.role))
    return <Navigate to="/unauthorized" replace />;

  return children;
};

//  Role-based redirect
const RoleBasedRedirect = () => {
  const { user } = useSelector((state) => state.auth);
  if (!user) return <Navigate to="/login" replace />;

  const rolePaths = {
    admin: "/admin",
    teacher: "/teacher",
    student: "/student",
  };
  return <Navigate to={rolePaths[user.role] || "/login"} replace />;
};

//  Routes config
const routesConfig = {
  admin: [
    { path: "admin", element: <AdminDashboard /> },
    { path: "admin/students", element: <AdminStudents /> },
    { path: "admin/teachers", element: <AdminTeachers /> },
    { path: "admin/courses", element: <AdminCourses /> },
    { path: "admin/schedule", element: <AdminSchedule /> },
    { path: "admin/attendance", element: <AdminAttendance /> },
    { path: "admin/reports", element: <AdminReports /> },
    { path: "admin/announcements", element: <AdminAnnouncements /> },
    { path: "admin/messages", element: <AdminMessages /> },
  ],
  teacher: [
    { path: "teacher", element: <TeacherDashboard /> },
    { path: "teacher/courses", element: <TeacherCourses /> },
    { path: "teacher/attendance", element: <TeacherAttendance /> },
    { path: "teacher/gradebook", element: <TeacherGradebook /> },
    { path: "teacher/students", element: <TeacherStudents /> },
    { path: "teacher/messages", element: <TeacherMessages /> },
    { path: "teacher/resources", element: <TeacherResources /> },
  ],
  student: [
    { path: "student", element: <StudentDashboard /> },
    { path: "student/courses", element: <StudentCourses /> },
    { path: "student/assignments", element: <StudentAssignments /> },
    { path: "student/grades", element: <StudentGrades /> },
    { path: "student/schedule", element: <StudentSchedule /> },
    { path: "student/messages", element: <StudentMessages /> },
    { path: "student/resources", element: <StudentResources /> },
  ],
  common: [
    { path: "profile", element: <ProfilePage /> },
    { path: "settings", element: <SettingsPage /> },
  ],
};

//  AppRoutes Component
function AppRoutes() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public */}
          <Route
            path="/login"
            element={isAuthenticated ? <RoleBasedRedirect /> : <LoginPage />}
          />
          <Route
            path="/register"
            element={isAuthenticated ? <RoleBasedRedirect /> : <RegisterPage />}
          />

          {/* Protected */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {/* Admin */}
            {routesConfig.admin.map(({ path, element }) => (
              <Route
                key={path}
                path={path}
                element={<ProtectedRoute allowedRoles={["admin"]}>{element}</ProtectedRoute>}
              />
            ))}

            {/* Teacher */}
            {routesConfig.teacher.map(({ path, element }) => (
              <Route
                key={path}
                path={path}
                element={<ProtectedRoute allowedRoles={["teacher"]}>{element}</ProtectedRoute>}
              />
            ))}

            {/* Student */}
            {routesConfig.student.map(({ path, element }) => (
              <Route
                key={path}
                path={path}
                element={<ProtectedRoute allowedRoles={["student"]}>{element}</ProtectedRoute>}
              />
            ))}

            {/* Common */}
            {routesConfig.common.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}

            {/* Default redirect */}
            <Route index element={<RoleBasedRedirect />} />
          </Route>

          {/* Unauthorized */}
          <Route
            path="/unauthorized"
            element={
              <div className="min-h-screen flex items-center justify-center">
                <h1 className="text-3xl font-bold">403 Unauthorized</h1>
              </div>
            }
          />

          {/* Not Found */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

// ✅ App Component
function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  );
}

export default App;
