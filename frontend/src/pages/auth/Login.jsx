import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Sun, Moon, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const rolePresets = [
  { value: "admin", label: "Administrator", email: "admin@attendease.edu" },
  { value: "teacher", label: "Teacher", email: "teacher@attendease.edu" },
  { value: "student", label: "Student", email: "student@attendease.edu" },
];

function Login({ theme, toggleTheme }) {
  const [email, setEmail] = useState("admin@attendease.edu");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    const preset = rolePresets.find((r) => r.value === newRole);
    if (preset) setEmail(preset.email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email.trim(), password, role);

    if (success) {
      showToast(`Signed in as ${role}`, "success");
      navigate(`/${role}`);
    } else {
      showToast("Please enter email, password, and role.", "error");
    }
  };

  return (
    <div className="login-page">
      <button
        type="button"
        className="login-theme-toggle"
        onClick={toggleTheme}
        title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        aria-label="Toggle theme"
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <div className="login-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white grid place-items-center shadow-lg shadow-blue-600/25">
            <GraduationCap size={24} />
          </div>
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--primary)] block">
              AttendEase
            </span>
            <h1 className="text-[22px] font-bold tracking-tight text-[var(--text-main)] leading-tight">
              Welcome back
            </h1>
          </div>
        </div>

        <p className="text-[13.5px] text-[var(--text-muted)] mb-6">
          Sign in to access your attendance management workspace.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <span className="ui-label">Portal Role</span>
            <div className="grid grid-cols-3 gap-2">
              {rolePresets.map((item) => {
                const active = role === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleRoleChange(item.value)}
                    className={`py-2 px-2.5 rounded-lg text-[12.5px] font-semibold border transition-all ${
                      active
                        ? "bg-[var(--primary-soft)] border-[var(--primary)] text-[var(--primary)]"
                        : "bg-[var(--bg-input)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {item.value.charAt(0).toUpperCase() + item.value.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="login-email" className="ui-label">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="ui-input"
              placeholder="name@institution.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="login-password" className="ui-label">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                className="ui-input pr-10"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" className="primary-button w-full mt-1 py-2.5">
            <span>Sign In to {role.charAt(0).toUpperCase() + role.slice(1)} Portal</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[var(--border-color)] text-center">
          <span className="text-[11.5px] text-[var(--text-muted)]">
            AttendEase · Demo preview mode (local authentication)
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;