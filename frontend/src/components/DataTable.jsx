import EmptyState from "./ui/EmptyState";
import TableSkeleton from "./ui/TableSkeleton";

function DataTable({
  columns = [],
  data = [],
  loading = false,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  emptyAction,
}) {
  if (loading) {
    return <TableSkeleton rows={4} columns={columns.length || 4} />;
  }

  const normalizedColumns = columns.map((col) =>
    typeof col === "string" ? { key: col, label: col } : col
  );

  return (
    <div className="table-wrapper">
      {data.length ? (
        <table className="data-table">
          <thead>
            <tr>
              {normalizedColumns.map((column) => (
                <th
                  key={column.key}
                  className={column.align === "right" ? "text-right" : ""}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, index) => (
              <tr key={row.id || index}>
                {normalizedColumns.map((column) => (
                  <td
                    key={column.key}
                    className={column.align === "right" ? "text-right" : ""}
                  >
                    {column.render
                      ? column.render(row)
                      : row[column.key] ?? "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      )}
    </div>
  );
}

export default DataTable;