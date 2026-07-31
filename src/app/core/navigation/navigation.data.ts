import { NavigationItem } from '../../shared/domain/models';

export const mainNavigation: NavigationItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Tratamientos', to: '/tratamientos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Especialista', to: '/especialista' },
  { label: 'Preguntas', to: '/preguntas-frecuentes' },
  { label: 'Contacto', to: '/contacto' },
];

export const footerNavigation: NavigationItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Tratamientos', to: '/tratamientos' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Especialista', to: '/especialista' },
  { label: 'Preguntas frecuentes', to: '/preguntas-frecuentes' },
  { label: 'Contacto', to: '/contacto' },
  { label: 'Agendar cita', to: '/agendar-cita' },
];

export const legalNavigation: NavigationItem[] = [
  { label: 'Política de privacidad', to: '/politica-de-privacidad' },
  { label: 'Términos y condiciones', to: '/terminos-y-condiciones' },
  { label: 'Tratamiento de datos personales', to: '/tratamiento-de-datos' },
];
