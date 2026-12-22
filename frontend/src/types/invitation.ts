import type { AnimationPose, ScenarioId } from './scenario';

export interface WeddingData {
  brideName: string;
  groomName: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  specialPhrase: string;
  message: string;
  scenarioId: ScenarioId;
  groomId: string;
  brideId: string;
  pose: AnimationPose;
  showHearts: boolean;
  accentColor: string;
}

export interface PublishedInvitation {
  slug: string;
  data: WeddingData;
  status: 'publicada' | 'borrador';
  ownerEmail: string;
  updatedAt: string;
}