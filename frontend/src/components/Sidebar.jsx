import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  History,
  FileText,
  BarChart3,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const menus = {
  admin: [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Students", path: "/admin/students", icon: Users },
    { label: "Teachers", path: "/admin/teachers", icon: GraduationCap },
    { label: "Classes", path: "/admin/classes", icon: BookOpen },
    { label: "Reports", path: "/admin/reports", icon: BarChart3 },
  ],
  teacher: [
    { label: "Dashboard", path: "/teacher", icon: LayoutDashboard },
    { label: "Mark Attendance", path: "/teacher/attendance", icon: ClipboardCheck },
    { label: "Attendance History", path: "/teacher/history", icon: History },
  ],
  student: [
    { label: "Dashboard", path: "/student", icon: LayoutDashboard },
    { label: "My Attendance", path: "/student/attendance", icon: ClipboardCheck },
    { label: "Correction Request", path: "/student/correction", icon: FileText },
  ],
};

function Sidebar({ isOpen = false, onClose }) {
  const { user, logout } = useAuth();
  const links = menus[user?.role] || [];

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Primary Navigation">
        <div className="brand">
          <div className="brand-left">
            <div className="brand-icon">A</div>
            <div>
              <h2>AttendEase</h2>
              <span>Attendance Suite</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={17} />
          </button>
        </div>

        <p className="menu-heading">Navigation</p>

        <nav className="side-menu">
          {links.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === `/${user?.role}`}
              onClick={onClose}
              className={({ isActive }) =>
                `side-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="logout-button" onClick={logout}>
            <LogOut size={18} strokeWidth={2} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;