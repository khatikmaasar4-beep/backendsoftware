import { useMemo, useState } from "react";
import { Search, Eye } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";
import Modal from "../../components/ui/Modal";

const sampleHistory = [
  { id: 1, date: "2026-11-27", className: "B.Tech CS", subject: "Data Structures", present: 54, absent: 4, late: 2 },
  { id: 2, date: "2026-11-26", className: "B.Tech CS", subject: "Data Structures", present: 57, absent: 3, late: 0 },
  { id: 3, date: "2026-11-25", className: "B.Tech IT", subject: "Algorithms", present: 51, absent: 3, late: 1 },
];

function AttendanceHistory() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [selectedSession, setSelectedSession] = useState(null);

  const history = useMemo(() => {
    const getLocal = () => {
      try {
        const raw = localStorage.getItem("demoAttendanceHistory");
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    };
    return [...getLocal(), ...sampleHistory];
  }, []);

  const filtered = useMemo(() => {
    return history.filter((item) => {
      const matchesSearch =
        item.className.toLowerCase().includes(search.toLowerCase()) ||
        (item.subject || "").toLowerCase().includes(search.toLowerCase()) ||
        item.date.includes(search);
      const matchesClass = classFilter === "All" || item.className === classFilter;
      return matchesSearch && matchesClass;
    });
  }, [history, search, classFilter]);

  const columns = [
    { key: "date", label: "Date" },
    {
      key: "className",
      label: "Class",
      render: (row) => <span className="font-semibold text-[var(--text-main)]">{row.className}</span>,
    },
    { key: "subject", label: "Subject" },
    {
      key: "present",
      label: "Present",
      render: (row) => <span className="font-semibold text-[var(--success)]">{row.present}</span>,
    },
    {
      key: "absent",
      label: "Absent",
      render: (row) => <span className="font-semibold text-[var(--danger)]">{row.absent}</span>,
    },
    {
      key: "late",
      label: "Late",
      render: (row) => <span className="font-semibold text-[var(--warning)]">{row.late ?? 0}</span>,
    },
    {
      key: "actions",
      label: "Details",
      align: "right",
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedSession(row)}
          className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--primary-soft)] transition-colors"
          aria-label="View session details"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="page-heading mb-0">
        <div>
          <h1>Attendance History</h1>
          <p>Review previously recorded attendance sessions.</p>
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
            placeholder="Search by date, class, or subject..."
            className="ui-input pl-9"
          />
        </div>

        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="ui-select sm:w-44"
          aria-label="Filter by class"
        >
          <option value="All">All Classes</option>
          <option value="B.Tech CS">B.Tech CS</option>
          <option value="B.Tech IT">B.Tech IT</option>
          <option value="B.Tech AIML">B.Tech AIML</option>
        </select>
      </div>

      <DataTable columns={columns} data={filtered} />

      <Modal
        isOpen={Boolean(selectedSession)}
        onClose={() => setSelectedSession(null)}
        title={`${selectedSession?.className || ""} · ${selectedSession?.subject || ""}`}
        subtitle={`Session Date: ${selectedSession?.date || ""}`}
      >
        {selectedSession && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[var(--success-soft)]">
                <strong className="text-[18px] font-bold text-[var(--success)] block">
                  {selectedSession.present}
                </strong>
                <span className="text-[12px] text-[var(--success)]">Present</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--danger-soft)]">
                <strong className="text-[18px] font-bold text-[var(--danger)] block">
                  {selectedSession.absent}
                </strong>
                <span className="text-[12px] text-[var(--danger)]">Absent</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--warning-soft)]">
                <strong className="text-[18px] font-bold text-[var(--warning)] block">
                  {selectedSession.late ?? 0}
                </strong>
                <span className="text-[12px] text-[var(--warning)]">Late</span>
              </div>
            </div>

            {selectedSession.records?.length > 0 && (
              <div className="border border-[var(--border-color)] rounded-xl divide-y divide-[var(--border-color)] max-h-60 overflow-y-auto">
                {selectedSession.records.map((rec) => (
                  <div key={rec.id} className="px-3.5 py-2.5 flex items-center justify-between text-[13px]">
                    <div>
                      <span className="font-medium text-[var(--text-main)]">{rec.name}</span>
                      <span className="text-[var(--text-muted)] ml-2 text-[12px]">{rec.roll}</span>
                    </div>
                    <StatusBadge status={rec.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AttendanceHistory;