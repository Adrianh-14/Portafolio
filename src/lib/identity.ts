/**
 * Identidad para buscadores. El nombre que se muestra en la web sale del admin
 * (profile.full_name); aquí está el nombre legal completo y las variantes con
 * las que la gente te busca, para que Google relacione todas con este sitio.
 */
export const LEGAL_NAME = 'Adrián Hendrix de Jesús Rubio';

export const NAME_VARIANTS = [
  'Adrián Hendrix de Jesús Rubio',
  'Adrian Hendrix de Jesus Rubio',
  'Adrián Hendrix de Jesús',
  'Adrian Hendrix de Jesus',
  'Adrián de Jesús Rubio',
  'Adrián de Jesús',
  'Adrian de Jesus',
  'Adrián Hendrix',
  'Adrian Hendrix',
  'Adrian Hendrix Dev',
  'adrianhendrixdev',
];

/** Zonas donde quieres aparecer (de lo más local a lo más amplio). */
export const SERVICE_AREAS = [
  { type: 'City', name: 'Higüey' },
  { type: 'City', name: 'Punta Cana' },
  { type: 'City', name: 'Bávaro' },
  { type: 'AdministrativeArea', name: 'La Altagracia' },
  { type: 'Country', name: 'República Dominicana' },
] as const;
