export function generateSlug(brideName: string, groomName: string): string {
  const raw = `${brideName || 'sofia'}-y-${groomName || 'mateo'}`;
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}