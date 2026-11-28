import StatusBadge from "./ui/StatusBadge";

const defaultAttendanceData = [
  { day: "Mon", value: 88, present: 1100 },
  { day: "Tue", value: 92, present: 1150 },
  { day: "Wed", value: 84, present: 1050 },
  { day: "Thu", value: 90, present: 1125 },
  { day: "Fri", value: 95, present: 1188 },
  { day: "Sat", value: 78, present: 975 },
];

function AttendanceChart({ data = defaultAttendanceData, title = "Weekly Attendance", subtitle = "Daily attendance rate across active classes (Demo)" }) {
  const average = Math.round(
    data.reduce((sum, item) => sum + item.value, 0) / (data.length || 1)
  );

  return (
    <div className="chart-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[16px] font-semibold text-[var(--text-main)]">{title}</h3>
            <StatusBadge status="Demo" showDot={false} />
          </div>
          <p className="text-[12.5px] text-[var(--text-muted)] mt-1">{subtitle}</p>
        </div>

        <div className="text-right">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-soft)] block">
            Weekly Avg
          </span>
          <strong className="text-[18px] font-bold text-[var(--primary)]">{average}%</strong>
        </div>
      </div>

      <div className="chart-bars">
        {data.map((item) => (
          <div className="chart-column group" key={item.day} title={`${item.day}: ${item.value}%`}>
            <span className="transition-colors group-hover:text-[var(--primary)]">
              {item.value}%
            </span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ height: `${item.value}%` }}
              />
            </div>
            <small>{item.day}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AttendanceChart;