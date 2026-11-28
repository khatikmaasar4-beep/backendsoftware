import { useMemo, useState } from "react";
import { CheckCheck, RotateCcw, AlertTriangle, Save } from "lucide-react";
import StatusBadge from "../../components/ui/StatusBadge";
import Modal from "../../components/ui/Modal";
import { useToast } from "../../context/ToastContext";

const studentsByClass = {
  "B.Tech CS": [
    { id: 1, name: "Aarav Sharma", roll: "ST001" },
    { id: 2, name: "Rahul Khan", roll: "ST003" },
    { id: 3, name: "Ananya Verma", roll: "ST006" },
    { id: 4, name: "Vikram Joshi", roll: "ST007" },
    { id: 5, name: "Meera Nair", roll: "ST008" },
  ],
  "B.Tech IT": [
    { id: 11, name: "Priya Patel", roll: "ST002" },
    { id: 12, name: "Sara Shaikh", roll: "ST004" },
    { id: 13, name: "Rohan Das", roll: "ST009" },
    { id: 14, name: "Ishita Roy", roll: "ST010" },
  ],
  "B.Tech AIML": [
    { id: 21, name: "Diya Nair", roll: "ST011" },
    { id: 22, name: "Arjun Kapoor", roll: "ST012" },
    { id: 23, name: "Neha Kulkarni", roll: "ST013" },
  ],
};

const classOptions = Object.keys(studentsByClass);
const subjectOptions = ["Data Structures", "Mathematics", "Operating Systems", "Physics"];
const statusChoices = ["Present", "Absent", "Late"];

const statusButtonStyles = {
  Present: {
    active: "bg-[var(--success)] text-white border-[var(--success)]",
    idle: "bg-[var(--bg-input)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--success)]",
  },
  Absent: {
    active: "bg-[var(--danger)] text-white border-[var(--danger)]",
    idle: "bg-[var(--bg-input)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--danger)]",
  },
  Late: {
    active: "bg-[var(--warning)] text-white border-[var(--warning)]",
    idle: "bg-[var(--bg-input)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--warning)]",
  },
};

function getTodayISO() {
  return new Date().toISOString().split("T")[0];
}

function MarkAttendance() {
  const { showToast } = useToast();
  const [selectedClass, setSelectedClass] = useState(classOptions[0]);
  const [selectedSubject, setSelectedSubject] = useState(subjectOptions[0]);
  const [selectedDate, setSelectedDate] = useState(getTodayISO);
  const [reviewOpen, setReviewOpen] = useState(false);

  const [records, setRecords] = useState(() =>
    studentsByClass[classOptions[0]].map((s) => ({ ...s, status: "Present" }))
  );

  const [savedHistory, setSavedHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("demoAttendanceHistory") || "[]");
    } catch {
      return [];
    }
  });

  const handleClassChange = (newClass) => {
    setSelectedClass(newClass);
    setRecords(
      (studentsByClass[newClass] || []).map((s) => ({ ...s, status: "Present" }))
    );
  };

  const updateStatus = (id, status) => {
    setRecords((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );
  };

  const markAll = (status) => {
    setRecords((prev) => prev.map((student) => ({ ...student, status })));
  };

  const summary = useMemo(() => {
    const present = records.filter((r) => r.status === "Present").length;
    const absent = records.filter((r) => r.status === "Absent").length;
    const late = records.filter((r) => r.status === "Late").length;
    return { present, absent, late, total: records.length };
  }, [records]);

  const existingSubmission = useMemo(() => {
    return savedHistory.find(
      (item) =>
        item.className === selectedClass &&
        item.subject === selectedSubject &&
        item.date === selectedDate
    );
  }, [savedHistory, selectedClass, selectedSubject, selectedDate]);

  const confirmAndSave = () => {
    const entry = {
      id: existingSubmission?.id || Date.now(),
      date: selectedDate,
      className: selectedClass,
      subject: selectedSubject,
      present: summary.present,
      absent: summary.absent,
      late: summary.late,
      total: summary.total,
      records,
    };

    const nextHistory = existingSubmission
      ? savedHistory.map((item) => (item.id === existingSubmission.id ? entry : item))
      : [entry, ...savedHistory];

    localStorage.setItem("demoAttendance", JSON.stringify(records));
    localStorage.setItem("demoAttendanceHistory", JSON.stringify(nextHistory));
    setSavedHistory(nextHistory);
    setReviewOpen(false);
    showToast(
      existingSubmission
        ? `Updated attendance for ${selectedClass} (${selectedSubject})`
        : `Saved attendance for ${selectedClass} (${selectedSubject})`,
      "success"
    );
  };

  return (
    <div className="space-y-5">
      <div className="page-heading mb-0">
        <div>
          <h1>Mark Attendance</h1>
          <p>Select class, subject, and date to record student attendance.</p>
        </div>
        <button
          type="button"
          className="primary-button small-button"
          onClick={() => setReviewOpen(true)}
        >
          <Save size={15} />
          <span>Review & Save</span>
        </button>
      </div>

      <div className="surface-card p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="ui-label" htmlFor="att-class">Class</label>
          <select
            id="att-class"
            className="ui-select"
            value={selectedClass}
            onChange={(e) => handleClassChange(e.target.value)}
          >
            {classOptions.map((cls) => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="ui-label" htmlFor="att-subject">Subject</label>
          <select
            id="att-subject"
            className="ui-select"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            {subjectOptions.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="ui-label" htmlFor="att-date">Date</label>
          <input
            id="att-date"
            type="date"
            className="ui-input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      {existingSubmission && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--warning)]/40 bg-[var(--warning-soft)] text-[var(--warning)] text-[13px] font-medium">
          <AlertTriangle size={17} className="shrink-0" />
          <span>
            Attendance for <strong>{selectedClass}</strong> · <strong>{selectedSubject}</strong> on{" "}
            <strong>{selectedDate}</strong> has already been recorded. Saving again will update the existing entry.
          </span>
        </div>
      )}

      <div className="surface-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status="Present" />
          <span className="text-[13px] font-semibold mr-2">{summary.present}</span>
          <StatusBadge status="Absent" />
          <span className="text-[13px] font-semibold mr-2">{summary.absent}</span>
          <StatusBadge status="Late" />
          <span className="text-[13px] font-semibold">{summary.late}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="secondary-button small-button"
            onClick={() => markAll("Present")}
          >
            <CheckCheck size={15} />
            <span>Mark All Present</span>
          </button>
          <button
            type="button"
            className="secondary-button small-button"
            onClick={() => markAll("Absent")}
          >
            <RotateCcw size={15} />
            <span>Mark All Absent</span>
          </button>
        </div>
      </div>

      <div className="surface-card divide-y divide-[var(--border-color)]">
        {records.map((student) => (
          <div
            key={student.id}
            className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-hover)] transition-colors"
          >
            <div>
              <strong className="text-[14px] font-semibold text-[var(--text-main)] block">
                {student.name}
              </strong>
              <span className="text-[12px] text-[var(--text-muted)]">
                Roll No: {student.roll}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5" role="group" aria-label={`Attendance for ${student.name}`}>
              {statusChoices.map((choice) => {
                const isSelected = student.status === choice;
                const styles = statusButtonStyles[choice];
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => updateStatus(student.id, choice)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold border transition-all ${
                      isSelected ? styles.active : styles.idle
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={reviewOpen}
        onClose={() => setReviewOpen(false)}
        title="Review Attendance Before Saving"
        subtitle={`${selectedClass} · ${selectedSubject} · ${selectedDate}`}
        footer={
          <>
            <button type="button" className="secondary-button" onClick={() => setReviewOpen(false)}>
              Back to Edit
            </button>
            <button type="button" className="primary-button" onClick={confirmAndSave}>
              {existingSubmission ? "Update Attendance" : "Confirm & Save"}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-[var(--success-soft)]">
              <strong className="text-[20px] font-bold text-[var(--success)] block">{summary.present}</strong>
              <span className="text-[12px] font-medium text-[var(--success)]">Present</span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--danger-soft)]">
              <strong className="text-[20px] font-bold text-[var(--danger)] block">{summary.absent}</strong>
              <span className="text-[12px] font-medium text-[var(--danger)]">Absent</span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--warning-soft)]">
              <strong className="text-[20px] font-bold text-[var(--warning)] block">{summary.late}</strong>
              <span className="text-[12px] font-medium text-[var(--warning)]">Late</span>
            </div>
          </div>

          <p className="text-[13px] text-[var(--text-muted)]">
            This will save {summary.total} student records to browser storage for demo preview.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default MarkAttendance;