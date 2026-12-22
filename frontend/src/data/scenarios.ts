import type { AccentSwatch, AnimationModeOption, Scenario } from '../types/scenario';
import type { WeddingData } from '../types/invitation';

export const SCENARIOS: Scenario[] = [
  { id: 'sunset_hill', name: 'Atardecer en la Colina', category: 'Aire libre', tag: 'CLÁSICO', desc: 'Cielo naranja en bandas, colinas verde lima y río azul detrás.', palette: ['#ee7a15', '#f58d27', '#72c206', '#bae6fd'], cardAspect: 'aspect-[16/10]' },
  { id: 'beach', name: 'Playa al Atardecer', category: 'Romántico', tag: 'COSTA', desc: 'Sol cálido tras la pareja, olas turquesas y palmeras a los lados.', palette: ['#fb923c', '#06b6d4', '#fde68a', '#16a34a'], cardAspect: 'aspect-[4/3]' },
  { id: 'restaurant', name: 'Restaurante Romántico', category: 'Elegante', tag: 'CENA', desc: 'Ventanales arqueados a los lados y mesa baja con vela al frente.', palette: ['#7c2d12', '#f59e0b', '#1e293b', '#fef3c7'], cardAspect: 'aspect-[16/10]' },
  { id: 'home', name: 'Casa con Decoración', category: 'Romántico', tag: 'HOGAR', desc: 'Salón crema acogedor, guirnaldas de luz y alfombra ovalada.', palette: ['#fef3c7', '#86efac', '#ea580c', '#f472b6'], cardAspect: 'aspect-[4/3]' },
  { id: 'viewpoint', name: 'Mirador Panorámico', category: 'Elegante', tag: 'VISTAS', desc: 'Cielo índigo con estrellas, montañas y farolillos laterales.', palette: ['#312e81', '#a78bfa', '#f59e0b', '#78350f'], cardAspect: 'aspect-[4/5]' },
  { id: 'garden', name: 'Jardín o Parque', category: 'Aire libre', tag: 'BOTÁNICO', desc: 'Arco floral simétrico enmarcando a los novios y rosales laterales.', palette: ['#bae6fd', '#22c55e', '#d62828', '#ffffff'], cardAspect: 'aspect-[4/3]' },
  { id: 'travel', name: 'Destino de Viaje', category: 'Viaje', tag: 'AVENTURA', desc: 'Plaza dorada, arcos lejanos y maletas vintage a los extremos.', palette: ['#38bdf8', '#f59e0b', '#ffffff', '#b45309'], cardAspect: 'aspect-[16/10]' },
  { id: 'rooftop', name: 'Terraza o Azotea', category: 'Elegante', tag: 'SKYLINE', desc: 'Horizonte urbano iluminado, guirnaldas de bombillas y olivos.', palette: ['#312e81', '#f97316', '#fde047', '#1e293b'], cardAspect: 'aspect-[4/3]' },
  { id: 'picnic', name: 'Picnic Romántico', category: 'Aire libre', tag: 'PRADERA', desc: 'Manta a cuadros bajo la pareja, cesta lateral y cielo azul.', palette: ['#93c5fd', '#72c206', '#d62828', '#b45309'], cardAspect: 'aspect-[16/10]' }
];

export const ANIMATION_MODES: AnimationModeOption[] = [
  { id: 'idle', label: 'De pie' },
  { id: 'holding_hands', label: 'Tomados de la mano' },
  { id: 'hugging', label: 'Abrazarse' },
  { id: 'dancing', label: 'Bailar' },
  { id: 'walking', label: 'Caminar' }
];

export const ACCENT_SWATCHES: AccentSwatch[] = [
  { name: 'Rosa Carmín', hex: '#E11D48' },
  { name: 'Terracota', hex: '#EA580C' },
  { name: 'Verde Salvia', hex: '#16A34A' },
  { name: 'Azul Noche', hex: '#1E3A5F' },
  { name: 'Lavanda', hex: '#7C3AED' }
];

export const DEFAULT_WEDDING_DATA: WeddingData = {
  brideName: 'Sofía',
  groomName: 'Mateo',
  subtitle: '¡NOS CASAMOS!',
  date: '2026-09-19',
  time: '18:30',
  venue: 'Finca Los Olivos',
  address: 'Camino del Valle 14, Jardines del Mirador',
  mapsUrl: 'https://maps.google.com',
  specialPhrase: 'Nuestra aventura favorita comienza juntos.',
  message: 'Nos hace mucha ilusión compartir con vosotros este día tan especial. Vuestra compañía será nuestro mejor regalo.',
  scenarioId: 'sunset_hill',
  groomId: 'm3',
  brideId: 'f3',
  pose: 'holding_hands',
  showHearts: true,
  accentColor: '#E11D48'
};