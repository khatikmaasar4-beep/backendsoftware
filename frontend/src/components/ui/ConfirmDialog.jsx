import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  description = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth="max-w-[420px]"
      footer={
        <>
          <button type="button" className="secondary-button" onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className={variant === "danger" ? "danger-button" : "primary-button"}
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${
            variant === "danger"
              ? "bg-[var(--danger-soft)] text-[var(--danger)]"
              : "bg-[var(--primary-soft)] text-[var(--primary)]"
          }`}
        >
          <AlertTriangle size={20} />
        </div>
        <p className="text-[13.5px] text-[var(--text-secondary)] leading-relaxed pt-0.5">
          {description}
        </p>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
