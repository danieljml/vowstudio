export type RsvpStatus = 'confirmado' | 'pendiente' | 'no_asiste';

export interface RsvpEntry {
  id: string;
  slug: string;
  name: string;
  guests: number;
  note: string;
  createdAt: string;
  status: RsvpStatus;
}