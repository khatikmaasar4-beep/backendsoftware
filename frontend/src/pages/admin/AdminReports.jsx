import { Download, BarChart3, CheckCircle2, Users } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";
import { useToast } from "../../context/ToastContext";

const reportRows = [
  { id: 1, className: "B.Tech CS", totalSessions: 42, avgAttendance: "92%", defaulters: 2, status: "Active" },
  { id: 2, className: "B.Tech IT", totalSessions: 40, avgAttendance: "90%", defaulters: 3, status: "Active" },
  { id: 3, className: "B.Tech AIML", totalSessions: 38, avgAttendance: "89%", defaulters: 4, status: "Active" },
  { id: 4, className: "B.Tech ECE", totalSessions: 39, avgAttendance: "86%", defaulters: 5, status: "Active" },
];

function AdminReports() {
  const { showToast } = useToast();

  const exportCsv = () => {
    const header = "Class,Total Sessions,Average Attendance,Below 75% Count,Status\n";
    const body = reportRows
      .map((r) => `${r.className},${r.totalSessions},${r.avgAttendance},${r.defaulters},${r.status}`)
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendease-demo-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Exported demo attendance report (CSV)", "success");
  };

  const columns = [
    {
      key: "className",
      label: "Class",
      render: (row) => <span className="font-semibold text-[var(--text-main)]">{row.className}</span>,
    },
    { key: "totalSessions", label: "Sessions Held" },
    {
      key: "avgAttendance",
      label: "Avg Attendance",
      render: (row) => <span className="font-semibold text-[var(--primary)]">{row.avgAttendance}</span>,
    },
    { key: "defaulters", label: "Below 75%" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="page-heading mb-0">
        <div>
          <div className="flex items-center gap-2.5">
            <h1>Attendance Reports</h1>
            <StatusBadge status="Demo" showDot={false} />
          </div>
          <p>Department-level attendance summaries and exportable reports.</p>
        </div>
        <button type="button" className="primary-button small-button" onClick={exportCsv}>
          <Download size={15} />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="surface-card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] grid place-items-center">
            <BarChart3 size={19} />
          </div>
          <div>
            <span className="text-[12px] text-[var(--text-muted)] block">Overall Rate</span>
            <strong className="text-[20px] font-bold text-[var(--text-main)]">89.3%</strong>
          </div>
        </div>

        <div className="surface-card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--success-soft)] text-[var(--success)] grid place-items-center">
            <CheckCircle2 size={19} />
          </div>
          <div>
            <span className="text-[12px] text-[var(--text-muted)] block">Total Sessions</span>
            <strong className="text-[20px] font-bold text-[var(--text-main)]">159</strong>
          </div>
        </div>

        <div className="surface-card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--warning-soft)] text-[var(--warning)] grid place-items-center">
            <Users size={19} />
          </div>
          <div>
            <span className="text-[12px] text-[var(--text-muted)] block">Students Below 75%</span>
            <strong className="text-[20px] font-bold text-[var(--text-main)]">14</strong>
          </div>
        </div>
      </div>

      <DataTable columns={columns} data={reportRows} />
    </div>
  );
}

export default AdminReports;
