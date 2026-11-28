import { Link } from "react-router-dom";
import {
  TrendingUp,
  ClipboardCheck,
  XCircle,
  CalendarDays,
  FileText,
  ArrowRight,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/ui/StatusBadge";
import { useAuth } from "../../context/AuthContext";

const subjectAttendance = [
  { subject: "Data Structures", present: 16, total: 17, percentage: 94 },
  { subject: "Mathematics", present: 14, total: 15, percentage: 93 },
  { subject: "Operating Systems", present: 10, total: 11, percentage: 91 },
  { subject: "Physics", present: 6, total: 7, percentage: 86 },
];

const recentHistory = [
  { id: 1, date: "27 Nov 2026", subject: "Data Structures", status: "Present" },
  { id: 2, date: "26 Nov 2026", subject: "Mathematics", status: "Present" },
  { id: 3, date: "25 Nov 2026", subject: "Physics", status: "Absent" },
  { id: 4, date: "24 Nov 2026", subject: "Operating Systems", status: "Late" },
];

function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="page-heading mb-0">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome back, {user?.name || "Student"}. Here is your personal attendance summary.</p>
        </div>
        <Link to="/student/correction" className="primary-button small-button">
          <FileText size={15} />
          <span>Request Correction</span>
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Attendance Rate"
          value="92%"
          subtitle="Above 75% minimum requirement"
          icon={TrendingUp}
          trend="Good standing"
          trendVariant="success"
        />
        <StatCard
          title="Present Days"
          value="46"
          subtitle="Sessions attended"
          icon={ClipboardCheck}
          trend="Overview"
          trendVariant="neutral"
        />
        <StatCard
          title="Absent Days"
          value="4"
          subtitle="Missed sessions"
          icon={XCircle}
          trend="4 days"
          trendVariant="warning"
        />
        <StatCard
          title="Working Days"
          value="50"
          subtitle="Total scheduled days"
          icon={CalendarDays}
          trend="Semester"
          trendVariant="neutral"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
                Subject-wise Attendance
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Your attendance percentage per subject (Demo)
              </p>
            </div>
            <StatusBadge status="Demo" showDot={false} />
          </div>

          <div className="space-y-4">
            {subjectAttendance.map((item) => (
              <div key={item.subject} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-[var(--text-main)]">{item.subject}</span>
                  <span className="text-[var(--text-muted)]">
                    {item.present}/{item.total} ·{" "}
                    <strong className="text-[var(--primary)]">{item.percentage}%</strong>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--chart-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
                Recent Attendance History
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Your latest recorded classes
              </p>
            </div>
            <Link
              to="/student/attendance"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--primary)] hover:underline"
            >
              <span>View all</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {recentHistory.map((rec) => (
              <div key={rec.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div>
                  <strong className="text-[13.5px] font-semibold text-[var(--text-main)] block">
                    {rec.subject}
                  </strong>
                  <span className="text-[12px] text-[var(--text-muted)]">{rec.date}</span>
                </div>
                <StatusBadge status={rec.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;