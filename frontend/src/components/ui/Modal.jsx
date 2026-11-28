import { useEffect } from "react";
import { X } from "lucide-react";

function Modal({ isOpen, onClose, title, subtitle, children, footer, maxWidth = "max-w-[480px]" }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className={`modal-panel ${maxWidth}`}>
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--border-color)]">
          <div>
            <h2 id="modal-title" className="text-[16px] font-bold text-[var(--text-main)]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 max-h-[75vh] overflow-y-auto">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-[var(--border-color)] bg-[var(--bg-card-subtle)]/50">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
