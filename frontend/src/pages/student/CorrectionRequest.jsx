import { useState } from "react";
import { Send } from "lucide-react";
import StatusBadge from "../../components/ui/StatusBadge";
import EmptyState from "../../components/ui/EmptyState";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

function loadRequests() {
  try {
    const saved = JSON.parse(localStorage.getItem("correctionRequests") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function CorrectionRequest() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("Data Structures");
  const [reason, setReason] = useState("");
  const [requests, setRequests] = useState(loadRequests);

  const submitRequest = (e) => {
    e.preventDefault();
    if (!date || !reason.trim()) return;

    const newRequest = {
      id: Date.now(),
      student: user?.name || "Student",
      date,
      subject,
      reason: reason.trim(),
      status: "Pending",
    };

    const updated = [newRequest, ...requests];
    localStorage.setItem("correctionRequests", JSON.stringify(updated));
    setRequests(updated);

    setDate("");
    setReason("");
    showToast("Correction request submitted for review", "success");
  };

  return (
    <div className="space-y-6">
      <div className="page-heading mb-0">
        <div>
          <h1>Correction Request</h1>
          <p>Submit a request if your attendance was marked incorrectly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <form className="surface-card p-6 space-y-4" onSubmit={submitRequest}>
          <h3 className="text-[16px] font-semibold text-[var(--text-main)]">
            New Correction Request
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="ui-label" htmlFor="req-date">Attendance Date</label>
              <input
                id="req-date"
                type="date"
                className="ui-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="ui-label" htmlFor="req-subject">Subject</label>
              <select
                id="req-subject"
                className="ui-select"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="Data Structures">Data Structures</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Physics">Physics</option>
              </select>
            </div>
          </div>

          <div>
            <label className="ui-label" htmlFor="req-reason">Reason for Correction</label>
            <textarea
              id="req-reason"
              rows="4"
              className="ui-textarea resize-y"
              placeholder="Explain why your attendance record needs correction..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
          </div>

          <button className="primary-button w-full sm:w-auto" type="submit">
            <Send size={15} />
            <span>Submit Request</span>
          </button>
        </form>

        <div className="surface-card p-6">
          <h3 className="text-[16px] font-semibold text-[var(--text-main)] mb-1">
            Submitted Requests
          </h3>
          <p className="text-[12.5px] text-[var(--text-muted)] mb-4">
            Saved locally in this browser
          </p>

          {requests.length > 0 ? (
            <div className="divide-y divide-[var(--border-color)]">
              {requests.map((req) => (
                <div key={req.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <strong className="text-[13.5px] font-semibold text-[var(--text-main)]">
                        {req.subject || "Attendance"}
                      </strong>
                      <span className="text-[12px] text-[var(--text-muted)]">· {req.date}</span>
                    </div>
                    <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
                      {req.reason}
                    </p>
                  </div>
                  <StatusBadge status={req.status} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No requests yet"
              description="Submitted correction requests will appear here with their review status."
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default CorrectionRequest;