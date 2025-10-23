import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-4">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
        <nav className="space-y-2">
          <Link to="/admin/dashboard" className="block hover:bg-gray-800 rounded px-3 py-2">Dashboard</Link>
          <Link to="/admin/users" className="block hover:bg-gray-800 rounded px-3 py-2">Users</Link>
          <Link to="/admin/courses" className="block hover:bg-gray-800 rounded px-3 py-2">Courses</Link>
          <Link to="/admin/announcements" className="block hover:bg-gray-800 rounded px-3 py-2">Announcements</Link>
        </nav>
      </aside>
      <main className="flex-grow p-8 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
