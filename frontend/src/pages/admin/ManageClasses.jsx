import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import DataTable from "../../components/DataTable";
import StatusBadge from "../../components/ui/StatusBadge";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

const initialClasses = [
  { id: 1, name: "B.Tech CS", year: "Second Year", students: 60, teacher: "Prof. Amit Verma", status: "Active" },
  { id: 2, name: "B.Tech IT", year: "Second Year", students: 55, teacher: "Prof. Sara Khan", status: "Active" },
  { id: 3, name: "B.Tech AIML", year: "First Year", students: 45, teacher: "Prof. Rohan Shah", status: "Active" },
  { id: 4, name: "B.Tech ECE", year: "Third Year", students: 52, teacher: "Prof. Neha Gupta", status: "Active" },
];

const yearOptions = ["First Year", "Second Year", "Third Year", "Final Year"];
const emptyForm = { name: "", year: "First Year", students: 50, teacher: "", status: "Active" };

function ManageClasses() {
  const { showToast } = useToast();
  const [classes, setClasses] = useState(initialClasses);
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredClasses = useMemo(() => {
    return classes.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.teacher.toLowerCase().includes(search.toLowerCase());
      const matchesYear = yearFilter === "All" || c.year === yearFilter;
      return matchesSearch && matchesYear;
    });
  }, [classes, search, yearFilter]);

  const openAddModal = () => {
    setEditingClass(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (cls) => {
    setEditingClass(cls);
    setForm({
      name: cls.name,
      year: cls.year,
      students: cls.students,
      teacher: cls.teacher,
      status: cls.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.teacher.trim()) return;

    const payload = { ...form, students: Number(form.students) || 0 };

    if (editingClass) {
      setClasses((prev) =>
        prev.map((c) => (c.id === editingClass.id ? { ...c, ...payload } : c))
      );
      showToast(`Updated ${form.name}`, "success");
    } else {
      setClasses((prev) => [...prev, { id: Date.now(), ...payload }]);
      showToast(`Created class ${form.name}`, "success");
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setClasses((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    showToast(`Deleted ${deleteTarget.name}`, "info");
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: "name",
      label: "Class Name",
      render: (row) => <span className="font-semibold text-[var(--text-main)]">{row.name}</span>,
    },
    { key: "year", label: "Academic Year" },
    { key: "teacher", label: "Assigned Teacher" },
    {
      key: "students",
      label: "Students",
      render: (row) => <span className="font-medium">{row.students}</span>,
    },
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
          <h1>Manage Classes</h1>
          <p>Organize academic sections, student capacity, and faculty leads.</p>
        </div>
        <button type="button" className="primary-button small-button" onClick={openAddModal}>
          <Plus size={16} />
          <span>Add Class</span>
        </button>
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
            placeholder="Search class or teacher..."
            className="ui-input pl-9"
          />
        </div>

        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="ui-select sm:w-44"
          aria-label="Filter by academic year"
        >
          <option value="All">All Years</option>
          {yearOptions.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filteredClasses}
        emptyTitle="No classes found"
        emptyDescription="Try adjusting your search or create a new class."
        emptyAction={
          <button type="button" className="primary-button small-button" onClick={openAddModal}>
            <Plus size={15} />
            <span>Add Class</span>
          </button>
        }
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingClass ? "Edit Class" : "Add New Class"}
        subtitle="Configure class details and assigned teacher."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="class-name">Class Name</label>
              <input
                id="class-name"
                className="ui-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. B.Tech CS"
                required
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="class-year">Academic Year</label>
              <select
                id="class-year"
                className="ui-select"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="class-teacher">Assigned Teacher</label>
              <input
                id="class-teacher"
                className="ui-input"
                value={form.teacher}
                onChange={(e) => setForm({ ...form, teacher: e.target.value })}
                placeholder="e.g. Prof. Amit Verma"
                required
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="class-students">Student Count</label>
              <input
                id="class-students"
                type="number"
                min="0"
                className="ui-input"
                value={form.students}
                onChange={(e) => setForm({ ...form, students: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              {editingClass ? "Save Changes" : "Create Class"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Class"
        description={`Are you sure you want to delete ${deleteTarget?.name}?`}
        confirmLabel="Delete"
      />
    </div>
  );
}

export default ManageClasses;