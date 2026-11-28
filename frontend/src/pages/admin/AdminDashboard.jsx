import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  ClipboardCheck,
  BookOpen,
  ArrowUpRight,
  UserPlus,
  BarChart3,
  Clock,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import AttendanceChart from "../../components/AttendanceChart";
import StatusBadge from "../../components/ui/StatusBadge";

const classOverview = [
  { name: "B.Tech CS", students: 60, rate: 94, teacher: "Prof. Amit Verma" },
  { name: "B.Tech IT", students: 55, rate: 91, teacher: "Prof. Sara Khan" },
  { name: "B.Tech AIML", students: 45, rate: 89, teacher: "Prof. Rohan Shah" },
  { name: "B.Tech ECE", students: 52, rate: 86, teacher: "Prof. Neha Gupta" },
];

const recentActivity = [
  { id: 1, title: "B.Tech CS attendance marked", meta: "Prof. Amit Verma · 54/60 present", time: "25 mins ago", status: "Active" },
  { id: 2, title: "B.Tech IT attendance marked", meta: "Prof. Sara Khan · 50/55 present", time: "1 hr ago", status: "Active" },
  { id: 3, title: "Correction request submitted", meta: "Aarav Sharma (ST001) · Physics", time: "2 hrs ago", status: "Pending" },
  { id: 4, title: "New student enrolled", meta: "Diya Nair · B.Tech AIML", time: "Yesterday", status: "Active" },
];

const recentRecords = [
  { id: 1, className: "B.Tech CS", subject: "Data Structures", date: "27 Nov 2026", present: "54 / 60", rate: "90%", status: "Active" },
  { id: 2, className: "B.Tech IT", subject: "Operating Systems", date: "27 Nov 2026", present: "50 / 55", rate: "91%", status: "Active" },
  { id: 3, className: "B.Tech AIML", subject: "Linear Algebra", date: "26 Nov 2026", present: "41 / 45", rate: "91%", status: "Active" },
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="page-heading mb-0">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Institution-wide attendance metrics, class overview, and recent activity.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <StatusBadge status="Demo" showDot={false} />
          <Link to="/admin/reports" className="secondary-button small-button">
            <BarChart3 size={15} />
            <span>View Reports</span>
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value="1,250"
          subtitle="Registered across all departments"
          icon={Users}
          trend="+4.2%"
          trendVariant="success"
        />
        <StatCard
          title="Total Teachers"
          value="48"
          subtitle="Active faculty members"
          icon={GraduationCap}
          trend="Overview"
          trendVariant="neutral"
        />
        <StatCard
          title="Attendance Today"
          value="92%"
          subtitle="1,150 of 1,250 students present"
          icon={ClipboardCheck}
          trend="+1.8%"
          trendVariant="success"
        />
        <StatCard
          title="Total Classes"
          value="32"
          subtitle="Active academic sections"
          icon={BookOpen}
          trend="Overview"
          trendVariant="neutral"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <AttendanceChart />
        </div>

        <div className="surface-card p-5 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
              Quick Actions
            </h3>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
              Jump directly to common administrative workflows.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5 mt-4">
              <Link
                to="/admin/students"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--primary-soft)] text-[var(--primary)] grid place-items-center">
                    <UserPlus size={16} />
                  </div>
                  <div>
                    <strong className="block text-[13.5px] font-semibold text-[var(--text-main)]">
                      Manage Students
                    </strong>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      Add, edit, or filter roster
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--primary)]" />
              </Link>

              <Link
                to="/admin/teachers"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--primary-soft)] text-[var(--primary)] grid place-items-center">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <strong className="block text-[13.5px] font-semibold text-[var(--text-main)]">
                      Manage Teachers
                    </strong>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      Subjects & class assignments
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--primary)]" />
              </Link>

              <Link
                to="/admin/classes"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--primary-soft)] text-[var(--primary)] grid place-items-center">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <strong className="block text-[13.5px] font-semibold text-[var(--text-main)]">
                      Manage Classes
                    </strong>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      Sections & academic years
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--primary)]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
                Class Attendance Overview
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Sample department attendance rates
              </p>
            </div>
            <StatusBadge status="Demo" showDot={false} />
          </div>

          <div className="space-y-4">
            {classOverview.map((cls) => (
              <div key={cls.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <div>
                    <span className="font-semibold text-[var(--text-main)]">{cls.name}</span>
                    <span className="text-[var(--text-muted)] ml-2 text-[12px]">
                      · {cls.teacher} ({cls.students} students)
                    </span>
                  </div>
                  <strong className="text-[var(--primary)] font-semibold">{cls.rate}%</strong>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--chart-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                    style={{ width: `${cls.rate}%` }}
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
                Recent Attendance Activity
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                Latest updates across portals
              </p>
            </div>
            <Clock size={16} className="text-[var(--text-muted)]" />
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {recentActivity.map((item) => (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-[var(--text-main)] truncate">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)] truncate mt-0.5">
                    {item.meta}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <StatusBadge status={item.status} />
                  <span className="text-[11px] text-[var(--text-soft)]">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
              Recent Attendance Records
            </h3>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
              Latest recorded class sessions (sample data)
            </p>
          </div>
          <Link to="/admin/reports" className="text-[13px] font-semibold text-[var(--primary)] hover:underline">
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Present</th>
                <th>Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentRecords.map((rec) => (
                <tr key={rec.id}>
                  <td className="font-semibold">{rec.className}</td>
                  <td>{rec.subject}</td>
                  <td className="text-[var(--text-muted)]">{rec.date}</td>
                  <td>{rec.present}</td>
                  <td className="font-semibold text-[var(--primary)]">{rec.rate}</td>
                  <td>
                    <StatusBadge status={rec.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;