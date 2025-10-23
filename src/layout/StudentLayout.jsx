import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional icons

export default function StudentLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { to: "/student/dashboard", label: "Dashboard" },
    { to: "/student/enrollments", label: "Enrollments" },
    { to: "/student/grades", label: "Grades" },
    { to: "/student/timetable", label: "Timetable" },
    { to: "/student/announcements", label: "Announcements" },
    { to: "/student/profile", label: "Profile" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static z-40 md:z-auto top-0 left-0 h-full w-64 bg-blue-700 text-white p-6 space-y-4 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-200 md:translate-x-0`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Student Portal</h2>
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>
        </div>

        <nav className="space-y-2 mt-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded transition-colors ${
                  isActive
                    ? "bg-blue-900 font-semibold"
                    : "hover:bg-blue-600"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden flex justify-between items-center bg-blue-700 text-white p-4">
        <h1 className="text-xl font-semibold">UniPortal</h1>
        <button onClick={() => setIsOpen(true)}>
          <Menu size={28} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6 md:ml-0 mt-12 md:mt-0">
        <Outlet />
      </main>
    </div>
  );
}
