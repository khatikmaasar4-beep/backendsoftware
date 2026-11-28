import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";

const studentRecords = [
  { id: 1, date: "27 Nov 2026", subject: "Data Structures", faculty: "Prof. Amit Verma", status: "Present" },
  { id: 2, date: "26 Nov 2026", subject: "Mathematics", faculty: "Prof. Amit Verma", status: "Present" },
  { id: 3, date: "25 Nov 2026", subject: "Physics", faculty: "Prof. Rohan Shah", status: "Absent" },
  { id: 4, date: "24 Nov 2026", subject: "Operating Systems", faculty: "Prof. Sara Khan", status: "Late" },
  { id: 5, date: "23 Nov 2026", subject: "Data Structures", faculty: "Prof. Amit Verma", status: "Present" },
];

function MyAttendance() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return studentRecords.filter((rec) => {
      const matchesSearch =
        rec.subject.toLowerCase().includes(search.toLowerCase()) ||
        rec.date.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || rec.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const columns = [
    { key: "date", label: "Date" },
    {
      key: "subject",
      label: "Subject",
      render: (row) => <span className="font-semibold text-[var(--text-main)]">{row.subject}</span>,
    },
    { key: "faculty", label: "Faculty" },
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
          <h1>My Attendance</h1>
          <p>View your personal attendance records by date and subject.</p>
        </div>
        <StatusBadge status="Demo" showDot={false} />
      </div>

      <div className="surface-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by subject or date..."
            className="ui-input pl-9"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="ui-select sm:w-44"
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Late">Late</option>
        </select>
      </div>

      <DataTable columns={columns} data={filtered} />
    </div>
  );
}

export default MyAttendance;