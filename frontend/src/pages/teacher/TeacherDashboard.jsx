import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ClipboardCheck,
  BookOpen,
  FileWarning,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/ui/StatusBadge";
import { useToast } from "../../context/ToastContext";

const assignedClasses = [
  { id: 1, name: "B.Tech CS", subject: "Data Structures", students: 60, schedule: "10:00 AM · Room 302" },
  { id: 2, name: "B.Tech IT", subject: "Algorithms", students: 55, schedule: "11:30 AM · Room 204" },
  { id: 3, name: "B.Tech AIML", subject: "Mathematics", students: 45, schedule: "02:00 PM · Room 108" },
];

const defaultRequests = [
  { id: 101, student: "Aarav Sharma (ST001)", date: "2026-11-25", reason: "Attended lab session; marked absent by mistake.", status: "Pending" },
  { id: 102, student: "Priya Patel (ST002)", date: "2026-11-24", reason: "Medical certificate submitted to department.", status: "Pending" },
];

function loadRequests() {
  try {
    const saved = JSON.parse(localStorage.getItem("correctionRequests") || "[]");
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.map((r) => ({
        ...r,
        student: r.student || "Student Request",
      }));
    }
  } catch {
    // ignore malformed localStorage
  }
  return defaultRequests;
}

function TeacherDashboard() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState(loadRequests);

  const pendingCount = requests.filter((r) => r.status === "Pending").length;

  const updateRequestStatus = (id, status) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status } : r));
    setRequests(updated);
    localStorage.setItem("correctionRequests", JSON.stringify(updated));
    showToast(`Correction request ${status.toLowerCase()}`, status === "Approved" ? "success" : "info");
  };

  return (
    <div className="space-y-6">
      <div className="page-heading mb-0">
        <div>
          <h1>Teacher Dashboard</h1>
          <p>Manage assigned classes, daily attendance, and student correction requests.</p>
        </div>
        <Link to="/teacher/attendance" className="primary-button small-button">
          <ClipboardCheck size={16} />
          <span>Mark Attendance</span>
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Assigned Classes"
          value={assignedClasses.length}
          subtitle="Active sections this semester"
          icon={BookOpen}
          trend="Active"
          trendVariant="neutral"
        />
        <StatCard
          title="Total Students"
          value="160"
          subtitle="Across 3 assigned classes"
          icon={Users}
          trend="Overview"
          trendVariant="neutral"
        />
        <StatCard
          title="Today's Attendance"
          value="54/60"
          subtitle="B.Tech CS morning session"
          icon={ClipboardCheck}
          trend="90%"
          trendVariant="success"
        />
        <StatCard
          title="Pending Requests"
          value={pendingCount}
          subtitle="Correction requests to review"
          icon={FileWarning}
          trend={pendingCount > 0 ? "Action needed" : "All clear"}
          trendVariant={pendingCount > 0 ? "warning" : "success"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
                Assigned Classes
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Quick-launch attendance marking for your sections
              </p>
            </div>
            <StatusBadge status="Demo" showDot={false} />
          </div>

          <div className="space-y-3">
            {assignedClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-[14px] font-semibold text-[var(--text-main)]">
                      {cls.name}
                    </strong>
                    <span className="text-[12px] text-[var(--primary)] font-medium">
                      · {cls.subject}
                    </span>
                  </div>
                  <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                    {cls.schedule} · {cls.students} students
                  </p>
                </div>

                <Link
                  to="/teacher/attendance"
                  className="secondary-button small-button shrink-0"
                >
                  <span>Mark</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
                Pending Correction Requests
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Review student attendance correction submissions
              </p>
            </div>
            <Link to="/teacher/history" className="text-[13px] font-semibold text-[var(--primary)] hover:underline">
              History
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {requests.map((req) => (
              <div key={req.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="text-[13.5px] font-semibold text-[var(--text-main)]">
                      {req.student}
                    </strong>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {req.date}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
                    {req.reason}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {req.status === "Pending" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => updateRequestStatus(req.id, "Approved")}
                        className="p-1.5 rounded-lg bg-[var(--success-soft)] text-[var(--success)] hover:brightness-95 transition-all"
                        title="Approve request"
                        aria-label="Approve request"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateRequestStatus(req.id, "Rejected")}
                        className="p-1.5 rounded-lg bg-[var(--danger-soft)] text-[var(--danger)] hover:brightness-95 transition-all"
                        title="Reject request"
                        aria-label="Reject request"
                      >
                        <X size={15} />
                      </button>
                    </>
                  ) : (
                    <StatusBadge status={req.status} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;