import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layout/PublicLayout";
import StudentLayout from "./layout/StudentLayout";
import AdminLayout from "./layout/AdminLayout";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Courses from "./pages/public/Courses";
import Admissions from "./pages/public/Admissions";
import Contact from "./pages/public/Contact";

import Login from "./Auth/Login";
import Register from "./Auth/Register";

import StudentDashboard from "./pages/Student/Dashboard";
import Grades from "./pages/Student/Grades";
import Timetable from "./pages/Student/Timetable";
import Enrollments from "./pages/Student/Enrolements";
import Profile from "./pages/Student/Profile";
import Announcements from "./pages/Admin/Announcements";

import AdminDashboard from "./pages/Admin/Dashboard";
import Users from "./pages/Admin/Users";
import AdminCourses from "./pages/Admin/Courses";
import Announcement from "./pages/Admin/Announcements";

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Portal */}
      <Route element={<StudentLayout />}>
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/grades" element={<Grades />} />
        <Route path="/student/timetable" element={<Timetable />} />
      </Route>

      {/* Admin Panel */}
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/announcements" element={<Announcements />} />
      </Route>

      {/* fallback route */}
      <Route path="*" element={
        <main className="container py-24">
          <h2 className="text-2xl font-bold">404 — Page not found</h2>
          <p className="mt-4 text-gray-600">The page you are looking for does not exist.</p>
        </main>
      } />
    </Routes>
  );
}
