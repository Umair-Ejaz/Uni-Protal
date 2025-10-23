import { Link } from "react-router-dom";

export default function Sidebar({ role = "student" }) {
  // role can be 'student' or 'admin'
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Portal</h3>
        <p className="text-sm text-gray-500">Welcome back</p>
      </div>

      <nav className="space-y-2">
        {role === "student" ? (
          <>
            <Link to="/student/dashboard" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
            <Link to="/student/grades" className="block px-3 py-2 rounded hover:bg-gray-100">Grades</Link>
            <Link to="/student/timetable" className="block px-3 py-2 rounded hover:bg-gray-100">Timetable</Link>
            <Link to="/student/enrolements" className="block px-3 py-2 rounded hover:bg-gray-100">Enrolements</Link>
            <Link to="/student/profiles" className="block px-3 py-2 rounded hover:bg-gray-100">Profiles</Link>
            <Link to="/student/announcements" className="block px-3 py-2 rounded hover:bg-gray-100">Announcements</Link>
          </>
        ) : (
          <>
            <Link to="/admin/dashboard" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
            <Link to="/admin/users" className="block px-3 py-2 rounded hover:bg-gray-100">Users</Link>
            <Link to="/admin/courses" className="block px-3 py-2 rounded hover:bg-gray-100">Courses</Link>
            <Link to="/admin/announcements" className="block px-3 py-2 rounded hover:bg-gray-100">Announcements</Link>
          </>
        )}
      </nav>
    </aside>
  );
}
