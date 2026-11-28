import { Inbox } from "lucide-react";

function EmptyState({
  icon: Icon = Inbox,
  title = "No records found",
  description = "Try adjusting your search or filter criteria.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <div className="w-12 h-12 rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] grid place-items-center mb-3.5">
        <Icon size={22} />
      </div>
      <h3 className="text-[15px] font-semibold text-[var(--text-main)]">{title}</h3>
      <p className="text-[13px] text-[var(--text-muted)] mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default EmptyState;
