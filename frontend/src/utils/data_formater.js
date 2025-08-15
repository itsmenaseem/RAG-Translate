export function formatDate(ts) {
  const date = new Date(ts);
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function truncateFile(name) {
  if (!name) return '';
  const parts = name.split('.');
  const ext = parts.length > 1 ? '.' + parts.pop() : '';
  const base = parts.join('.');
  if (base.length <= 16) return base + ext;
  return base.slice(0, 13) + '…' + ext;
}
