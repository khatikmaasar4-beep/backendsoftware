import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Search, Sun, Moon, Menu, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const quickRoutesByRole = {
  admin: [
    { label: "Admin Dashboard", path: "/admin" },
    { label: "Manage Students", path: "/admin/students" },
    { label: "Manage Teachers", path: "/admin/teachers" },
    { label: "Manage Classes", path: "/admin/classes" },
    { label: "Attendance Reports", path: "/admin/reports" },
  ],
  teacher: [
    { label: "Teacher Dashboard", path: "/teacher" },
    { label: "Mark Attendance", path: "/teacher/attendance" },
    { label: "Attendance History", path: "/teacher/history" },
  ],
  student: [
    { label: "Student Dashboard", path: "/student" },
    { label: "My Attendance", path: "/student/attendance" },
    { label: "Correction Request", path: "/student/correction" },
  ],
};

const sampleNotifications = {
  admin: [
    { id: 1, title: "Daily attendance summary ready", time: "10m ago", unread: true },
    { id: 2, title: "B.Tech CS morning session marked (92%)", time: "1h ago", unread: true },
    { id: 3, title: "Demo mode active — local preview data", time: "Today", unread: false },
  ],
  teacher: [
    { id: 1, title: "2 correction requests awaiting review", time: "15m ago", unread: true },
    { id: 2, title: "B.Tech CS attendance scheduled at 10:00 AM", time: "2h ago", unread: false },
  ],
  student: [
    { id: 1, title: "Mathematics attendance updated (Present)", time: "1h ago", unread: true },
    { id: 2, title: "Overall attendance is above 75% threshold", time: "Yesterday", unread: false },
  ],
};

function Navbar({ theme, toggleTheme, onMenuClick }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  const routes = quickRoutesByRole[user?.role] || [];
  const filteredRoutes = query.trim()
    ? routes.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()))
    : [];

  const notifications = sampleNotifications[user?.role] || [];
  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </button>

        <div ref={searchRef} className="relative w-full max-w-[340px]">
          <div className="search-box">
            <Search size={16} className="shrink-0" />
            <input
              type="search"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Quick jump to page..."
              aria-label="Quick search navigation"
            />
          </div>

          {searchFocused && filteredRoutes.length > 0 && (
            <div className="dropdown-panel absolute left-0 right-0 top-[calc(100%+6px)] p-1.5 z-50">
              <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-soft)]">
                Pages
              </p>
              {filteredRoutes.map((route) => (
                <button
                  key={route.path}
                  type="button"
                  onClick={() => {
                    navigate(route.path);
                    setQuery("");
                    setSearchFocused(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-medium text-[var(--text-main)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] transition-colors"
                >
                  <span>{route.label}</span>
                  <ArrowRight size={14} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="navbar-right">
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div ref={notifRef} className="relative">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="notification-badge" />}
          </button>

          {notifOpen && (
            <div className="dropdown-panel absolute right-0 top-[calc(100%+8px)] w-80 max-w-[calc(100vw-2rem)] p-3 z-50">
              <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-[var(--border-color)]">
                <span className="text-[13px] font-semibold text-[var(--text-main)]">
                  Notifications
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
                  {unreadCount} new
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                  >
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        item.unread ? "bg-[var(--primary)]" : "bg-[var(--border-strong)]"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-[var(--text-main)] leading-snug">
                        {item.title}
                      </p>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="profile-pill">
          <div className="avatar">{user?.name?.charAt(0) || "U"}</div>
          <div className="profile-meta">
            <strong>{user?.name}</strong>
            <span>{user?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
