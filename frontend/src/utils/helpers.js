export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function calculatePercentage(present, total) {
  if (!total) return 0;
  return Math.round((present / total) * 100);
}