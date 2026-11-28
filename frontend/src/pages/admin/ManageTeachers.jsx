import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

const initialTeachers = [
  { id: 1, name: "Prof. Amit Verma", email: "amit@attendease.edu", subject: "Mathematics", classes: "B.Tech CS, B.Tech IT", status: "Active" },
  { id: 2, name: "Prof. Sara Khan", email: "sara@attendease.edu", subject: "Computer Science", classes: "B.Tech CS, B.Tech AIML", status: "Active" },
  { id: 3, name: "Prof. Rohan Shah", email: "rohan@attendease.edu", subject: "Physics", classes: "B.Tech AIML", status: "Active" },
  { id: 4, name: "Prof. Neha Gupta", email: "neha@attendease.edu", subject: "Electronics", classes: "B.Tech ECE", status: "On Leave" },
];

const emptyForm = { name: "", email: "", subject: "", classes: "", status: "Active" };

function ManageTeachers() {
  const { showToast } = useToast();
  const [teachers, setTeachers] = useState(initialTeachers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.subject.toLowerCase().includes(search.toLowerCase()) ||
        t.email.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [teachers, search, statusFilter]);

  const openAddModal = () => {
    setEditingTeacher(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (teacher) => {
    setEditingTeacher(teacher);
    setForm({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      classes: teacher.classes,
      status: teacher.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.subject.trim()) return;

    if (editingTeacher) {
      setTeachers((prev) =>
        prev.map((t) => (t.id === editingTeacher.id ? { ...t, ...form } : t))
      );
      showToast(`Updated ${form.name}`, "success");
    } else {
      setTeachers((prev) => [...prev, { id: Date.now(), ...form }]);
      showToast(`Added ${form.name}`, "success");
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setTeachers((prev) => prev.filter((t) => t.id !== deleteTarget.id));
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
      label: "Teacher",
      render: (row) => (
        <div>
          <div className="font-semibold text-[var(--text-main)]">{row.name}</div>
          <div className="text-[12px] text-[var(--text-muted)]">{row.email}</div>
        </div>
      ),
    },
    { key: "subject", label: "Subject" },
    { key: "classes", label: "Assigned Classes" },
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
          <h1>Manage Teachers</h1>
          <p>Manage faculty members, subjects, and assigned classes.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" className="secondary-button small-button" onClick={simulateRefresh}>
            Refresh
          </button>
          <button type="button" className="primary-button small-button" onClick={openAddModal}>
            <Plus size={16} />
            <span>Add Teacher</span>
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
            placeholder="Search by name, subject, or email..."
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
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filteredTeachers}
        loading={loading}
        emptyTitle="No teachers found"
        emptyDescription="Try adjusting your search or add a new faculty member."
        emptyAction={
          <button type="button" className="primary-button small-button" onClick={openAddModal}>
            <Plus size={15} />
            <span>Add Teacher</span>
          </button>
        }
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTeacher ? "Edit Teacher" : "Add New Teacher"}
        subtitle="Assign subject and class responsibilities."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="ui-label" htmlFor="teacher-name">Full Name</label>
            <input
              id="teacher-name"
              className="ui-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Prof. Amit Verma"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="teacher-email">Email</label>
              <input
                id="teacher-email"
                type="email"
                className="ui-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="teacher@attendease.edu"
                required
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="teacher-subject">Subject</label>
              <input
                id="teacher-subject"
                className="ui-input"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Computer Science"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="teacher-classes">Assigned Classes</label>
              <input
                id="teacher-classes"
                className="ui-input"
                value={form.classes}
                onChange={(e) => setForm({ ...form, classes: e.target.value })}
                placeholder="e.g. B.Tech CS, B.Tech IT"
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="teacher-status">Status</label>
              <select
                id="teacher-status"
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
              {editingTeacher ? "Save Changes" : "Add Teacher"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Teacher"
        description={`Are you sure you want to remove ${deleteTarget?.name}?`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export default ManageTeachers;