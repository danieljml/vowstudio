export type ScenarioId =
  | 'sunset_hill'
  | 'beach'
  | 'restaurant'
  | 'home'
  | 'viewpoint'
  | 'garden'
  | 'travel'
  | 'rooftop'
  | 'picnic';

export type ScenarioCategory = 'Aire libre' | 'Elegante' | 'Romántico' | 'Viaje';

export type AnimationPose = 'idle' | 'holding_hands' | 'hugging' | 'dancing' | 'walking';

export interface Scenario {
  id: ScenarioId;
  name: string;
  category: ScenarioCategory;
  tag: string;
  desc: string;
  palette: string[];
  cardAspect: string;
}

export interface AnimationModeOption {
  id: AnimationPose;
  label: string;
}

export interface AccentSwatch {
  name: string;
  hex: string;
}

export interface ExplorePin {
  id: string;
  title: string;
  couple: string;
  scenarioId: ScenarioId;
  groomId: string;
  brideId: string;
  category: ScenarioCategory;
  accent: string;
  aspect: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceSingle: string;
  priceMonthly: string;
  subSingle: string;
  subMonthly: string;
  features: string[];
  cta: string;
  popular?: boolean;
}