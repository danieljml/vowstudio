export function formatDateES(dateStr: string): string {
  if (!dateStr) return 'Fecha por confirmar';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(dt);
  } catch {
    return dateStr;
  }
}