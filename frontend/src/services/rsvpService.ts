import type { RsvpEntry } from '../types/rsvp';

const RSVP_KEY = 'vowstudio_rsvp_entries_v1';

const SEED_RSVPS: RsvpEntry[] = [
  { id: 'r1', slug: 'sofia-y-mateo', name: 'Laura Gómez', guests: 2, note: 'Menú sin gluten', createdAt: '2026-12-18', status: 'confirmado' },
  { id: 'r2', slug: 'sofia-y-mateo', name: 'Marcos Ruiz', guests: 1, note: '¡Qué ganas de veros!', createdAt: '2026-12-19', status: 'confirmado' },
  { id: 'r3', slug: 'sofia-y-mateo', name: 'Claudia Herrera', guests: 1, note: 'Pendiente de vuelo', createdAt: '2026-12-20', status: 'pendiente' }
];

export const rsvpService = {
  list(slug?: string): RsvpEntry[] {
    try {
      const raw = window.localStorage.getItem(RSVP_KEY);
      const parsed = raw ? JSON.parse(raw) : SEED_RSVPS;
      const list: RsvpEntry[] = Array.isArray(parsed) ? parsed : SEED_RSVPS;
      return slug ? list.filter((entry) => entry.slug === slug) : list;
    } catch {
      return SEED_RSVPS;
    }
  },

  add(entry: Omit<RsvpEntry, 'id' | 'createdAt'>): RsvpEntry {
    const record: RsvpEntry = {
      ...entry,
      id: `r-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    const next = [record, ...this.list()];
    try {
      window.localStorage.setItem(RSVP_KEY, JSON.stringify(next));
    } catch {
      // Ignorar si no hay almacenamiento
    }
    return record;
  }
};