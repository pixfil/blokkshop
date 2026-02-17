// Load charts based on EN 1492-1 (textile slings) and EN 13414-1 (wire rope slings)
// CMU values in tonnes for single-leg slings at various angles

export type LoadChartEntry = {
  diameter: string;
  vertical: number;   // 0° (vertical)
  angle45: number;    // 45°
  angle60: number;    // 60°
  basket: number;     // 0° basket hitch
};

export type LoadChart = {
  id: string;
  title: string;
  norm: string;
  unit: string;
  columns: string[];
  data: LoadChartEntry[];
  warning: string;
};

export const LOAD_CHARTS: Record<string, LoadChart> = {
  'elingue-cable': {
    id: 'elingue-cable',
    title: 'Élingues câble acier',
    norm: 'EN 13414-1',
    unit: 'tonnes',
    columns: ['Diamètre', 'Vertical (0°)', '45°', '60°', 'Panier (0°)'],
    data: [
      { diameter: '6 mm', vertical: 0.4, angle45: 0.56, angle60: 0.34, basket: 0.8 },
      { diameter: '8 mm', vertical: 0.7, angle45: 1.0, angle60: 0.6, basket: 1.4 },
      { diameter: '10 mm', vertical: 1.0, angle45: 1.4, angle60: 0.9, basket: 2.0 },
      { diameter: '12 mm', vertical: 1.5, angle45: 2.1, angle60: 1.3, basket: 3.0 },
      { diameter: '14 mm', vertical: 2.0, angle45: 2.8, angle60: 1.7, basket: 4.0 },
      { diameter: '16 mm', vertical: 2.6, angle45: 3.7, angle60: 2.3, basket: 5.2 },
      { diameter: '18 mm', vertical: 3.2, angle45: 4.5, angle60: 2.8, basket: 6.4 },
      { diameter: '20 mm', vertical: 4.0, angle45: 5.6, angle60: 3.4, basket: 8.0 },
      { diameter: '22 mm', vertical: 4.8, angle45: 6.8, angle60: 4.2, basket: 9.6 },
      { diameter: '24 mm', vertical: 5.6, angle45: 7.9, angle60: 4.8, basket: 11.2 },
    ],
    warning:
      'Les valeurs de CMU sont données pour des élingues neuves en parfait état. Un contrôle visuel avant chaque utilisation et un contrôle périodique annuel sont obligatoires (cf. Code du travail). Ne jamais dépasser la CMU indiquée.',
  },
  'elingue-textile': {
    id: 'elingue-textile',
    title: 'Élingues textiles plates',
    norm: 'EN 1492-1',
    unit: 'tonnes',
    columns: ['Largeur', 'Vertical (0°)', '45°', '60°', 'Panier (0°)'],
    data: [
      { diameter: '25 mm (violet)', vertical: 1.0, angle45: 1.4, angle60: 0.9, basket: 2.0 },
      { diameter: '50 mm (vert)', vertical: 2.0, angle45: 2.8, angle60: 1.7, basket: 4.0 },
      { diameter: '60 mm (jaune)', vertical: 3.0, angle45: 4.2, angle60: 2.6, basket: 6.0 },
      { diameter: '75 mm (gris)', vertical: 4.0, angle45: 5.6, angle60: 3.4, basket: 8.0 },
      { diameter: '90 mm (rouge)', vertical: 5.0, angle45: 7.0, angle60: 4.3, basket: 10.0 },
      { diameter: '120 mm (marron)', vertical: 6.0, angle45: 8.5, angle60: 5.2, basket: 12.0 },
      { diameter: '150 mm (bleu)', vertical: 8.0, angle45: 11.3, angle60: 6.9, basket: 16.0 },
      { diameter: '180 mm (orange)', vertical: 10.0, angle45: 14.1, angle60: 8.6, basket: 20.0 },
    ],
    warning:
      'Les élingues textiles doivent être protégées des arêtes vives, des produits chimiques et de la chaleur (>100°C). Mise au rebut si l\'étiquette est illisible ou si la sangle est endommagée.',
  },
  'elingue-chaine': {
    id: 'elingue-chaine',
    title: 'Élingues chaîne Grade 80',
    norm: 'EN 818-4',
    unit: 'tonnes',
    columns: ['Diamètre', 'Vertical (0°)', '45°', '60°', 'Panier (0°)'],
    data: [
      { diameter: '6 mm', vertical: 1.1, angle45: 1.6, angle60: 1.0, basket: 2.2 },
      { diameter: '7 mm', vertical: 1.5, angle45: 2.1, angle60: 1.3, basket: 3.0 },
      { diameter: '8 mm', vertical: 2.0, angle45: 2.8, angle60: 1.7, basket: 4.0 },
      { diameter: '10 mm', vertical: 3.2, angle45: 4.5, angle60: 2.8, basket: 6.3 },
      { diameter: '13 mm', vertical: 5.3, angle45: 7.5, angle60: 4.6, basket: 10.6 },
      { diameter: '16 mm', vertical: 8.0, angle45: 11.3, angle60: 6.9, basket: 16.0 },
      { diameter: '20 mm', vertical: 12.5, angle45: 17.7, angle60: 10.8, basket: 25.0 },
      { diameter: '22 mm', vertical: 15.0, angle45: 21.2, angle60: 13.0, basket: 30.0 },
    ],
    warning:
      'Les élingues chaîne Grade 80 doivent être contrôlées périodiquement (12 mois max). Vérifier l\'absence de déformation, fissure ou usure excessive (>10% du diamètre nominal). Ne jamais chauffer au-delà de 200°C.',
  },
};

// Get the best matching chart for a product based on its metafields
export function getChartForProduct(metafields: { key: string; value: string }[]): LoadChart | null {
  const materiau = metafields.find((m) => m.key === 'materiau')?.value?.toLowerCase();

  if (materiau?.includes('câble') || materiau?.includes('cable') || materiau?.includes('acier')) {
    return LOAD_CHARTS['elingue-cable']!;
  }
  if (materiau?.includes('textile') || materiau?.includes('sangle')) {
    return LOAD_CHARTS['elingue-textile']!;
  }
  if (materiau?.includes('chaîne') || materiau?.includes('chaine')) {
    return LOAD_CHARTS['elingue-chaine']!;
  }

  // Default to cable chart if product has CMU
  return LOAD_CHARTS['elingue-cable']!;
}
