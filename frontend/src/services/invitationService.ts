import { DEFAULT_WEDDING_DATA } from '../data/scenarios';
import type { PublishedInvitation, WeddingData } from '../types/invitation';
import { generateSlug } from '../utils/generateSlug';

const DRAFT_KEY = 'vowstudio_centered_vector_v2';
const PUBLISHED_KEY = 'vowstudio_published_invitations_v1';

export const invitationService = {
  loadDraft(): WeddingData {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return DEFAULT_WEDDING_DATA;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object'
        ? { ...DEFAULT_WEDDING_DATA, ...parsed }
        : DEFAULT_WEDDING_DATA;
    } catch {
      return DEFAULT_WEDDING_DATA;
    }
  },

  saveDraft(data: WeddingData): void {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch {
      // Sin almacenamiento disponible
    }
  },

  listPublished(): PublishedInvitation[] {
    try {
      const raw = window.localStorage.getItem(PUBLISHED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as PublishedInvitation[]) : [];
    } catch {
      return [];
    }
  },

  getBySlug(slug: string): PublishedInvitation | null {
    return this.listPublished().find((inv) => inv.slug === slug) || null;
  },

  publish(data: WeddingData, ownerEmail: string): PublishedInvitation {
    const slug = generateSlug(data.brideName, data.groomName);
    const record: PublishedInvitation = {
      slug,
      data,
      ownerEmail,
      status: 'publicada',
      updatedAt: new Date().toISOString()
    };
    const rest = this.listPublished().filter((item) => item.slug !== slug);
    window.localStorage.setItem(PUBLISHED_KEY, JSON.stringify([record, ...rest]));
    return record;
  }
};