import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", roll: "ST001", email: "aarav.sharma@edu.in", className: "B.Tech CS", status: "Active" },
  { id: 2, name: "Priya Patel", roll: "ST002", email: "priya.patel@edu.in", className: "B.Tech IT", status: "Active" },
  { id: 3, name: "Rahul Khan", roll: "ST003", email: "rahul.khan@edu.in", className: "B.Tech CS", status: "Active" },
  { id: 4, name: "Diya Nair", roll: "ST004", email: "diya.nair@edu.in", className: "B.Tech AIML", status: "On Leave" },
  { id: 5, name: "Kabir Mehta", roll: "ST005", email: "kabir.mehta@edu.in", className: "B.Tech ECE", status: "Inactive" },
];

const classOptions = ["B.Tech CS", "B.Tech IT", "B.Tech AIML", "B.Tech ECE"];
const emptyForm = { name: "", roll: "", email: "", className: "B.Tech CS", status: "Active" };

function ManageStudents() {
  const { showToast } = useToast();
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.roll.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase());
      const matchesClass = classFilter === "All" || s.className === classFilter;
      return matchesSearch && matchesClass;
    });
  }, [students, search, classFilter]);

  const openAddModal = () => {
    setEditingStudent(null);
    const nextRoll = `ST${String(students.length + 1).padStart(3, "0")}`;
    setForm({ ...emptyForm, roll: nextRoll });
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setForm({
      name: student.name,
      roll: student.roll,
      email: student.email,
      className: student.className,
      status: student.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.roll.trim()) return;

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...form } : s))
      );
      showToast(`Updated ${form.name}`, "success");
    } else {
      setStudents((prev) => [...prev, { id: Date.now(), ...form }]);
      showToast(`Added ${form.name} to ${form.className}`, "success");
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setStudents((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    showToast(`Removed ${deleteTarget.name}`, "info");
    setDeleteTarget(null);
  };

  const simulateRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  const columns = [
    {
      key: "name",
      label: "Student",
      render: (row) => (
        <div>
          <div className="font-semibold text-[var(--text-main)]">{row.name}</div>
          <div className="text-[12px] text-[var(--text-muted)]">{row.email}</div>
        </div>
      ),
    },
    { key: "roll", label: "Roll No" },
    { key: "className", label: "Class" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Actions",
      align: "right",
      render: (row) => (
        <div className="inline-flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => openEditModal(row)}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--primary-soft)] transition-colors"
            aria-label={`Edit ${row.name}`}
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="page-heading mb-0">
        <div>
          <h1>Manage Students</h1>
          <p>View, filter, and manage student enrollment records.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" className="secondary-button small-button" onClick={simulateRefresh}>
            Refresh
          </button>
          <button type="button" className="primary-button small-button" onClick={openAddModal}>
            <Plus size={16} />
            <span>Add Student</span>
          </button>
        </div>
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
            placeholder="Search by name, roll no, or email..."
            className="ui-input pl-9"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="ui-select sm:w-44"
            aria-label="Filter by class"
          >
            <option value="All">All Classes</option>
            {classOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredStudents}
        loading={loading}
        emptyTitle="No students match your filters"
        emptyDescription="Try clearing your search query or add a new student."
        emptyAction={
          <button type="button" className="primary-button small-button" onClick={openAddModal}>
            <Plus size={15} />
            <span>Add Student</span>
          </button>
        }
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingStudent ? "Edit Student" : "Add New Student"}
        subtitle="Changes are stored in the current browser session."
      >
        <form id="student-form" onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="ui-label" htmlFor="student-name">Full Name</label>
            <input
              id="student-name"
              className="ui-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Aarav Sharma"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="student-roll">Roll Number</label>
              <input
                id="student-roll"
                className="ui-input"
                value={form.roll}
                onChange={(e) => setForm({ ...form, roll: e.target.value })}
                placeholder="ST006"
                required
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="student-class">Class</label>
              <select
                id="student-class"
                className="ui-select"
                value={form.className}
                onChange={(e) => setForm({ ...form, className: e.target.value })}
              >
                {classOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="student-email">Email</label>
              <input
                id="student-email"
                type="email"
                className="ui-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="student@edu.in"
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="student-status">Status</label>
              <select
                id="student-status"
                className="ui-select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              {editingStudent ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Student"
        description={`Are you sure you want to remove ${deleteTarget?.name} (${deleteTarget?.roll})? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export default ManageStudents;