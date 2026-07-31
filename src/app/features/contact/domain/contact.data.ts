import { ContactItem } from '../../../shared/domain/models';

export const WHATSAPP_NUMBER = '51987468459';
export const PHONE_DISPLAY = '987 468 459';
export const WHATSAPP_MESSAGE =
  'Hola, encontré la página de OZON - Terapia del Dolor y deseo recibir información para agendar una evaluación.';

export const whatsappUrl = (message: string = WHATSAPP_MESSAGE): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const addressLines = [
  'Urb. Alto de la Luna G-2B',
  'José Luis Bustamante y Rivero',
  'A una cuadra de Pizzería Presto',
];

export const scheduleLines = [
  'Lunes a viernes: 8:00 a. m. - 7:00 p. m.',
  'Sábado: 8:00 a. m. - 1:00 p. m.',
  'Domingo: Cerrado',
];

export const socialLinks = [
  {
    name: 'Facebook',
    description: 'Síguenos para conocer información sobre el manejo del dolor.',
    href: 'https://www.facebook.com/ozonterapiadeldolor',
  },
  {
    name: 'Instagram',
    description: 'Contenido informativo sobre nuestra atención y tratamientos.',
    href: 'https://www.instagram.com/ozonterapiadeldolor/',
  },
];

export const contactItems: ContactItem[] = [
  {
    type: 'whatsapp',
    title: 'WhatsApp',
    lines: [PHONE_DISPLAY],
    actionLabel: 'Escribir por WhatsApp',
    href: whatsappUrl(),
    external: true,
  },
  {
    type: 'phone',
    title: 'Teléfono',
    lines: [PHONE_DISPLAY],
    actionLabel: 'Llamar ahora',
    href: 'tel:+51987468459',
  },
  {
    type: 'email',
    title: 'Correo',
    lines: ['[Correo oficial]'],
  },
  {
    type: 'address',
    title: 'Dirección',
    lines: addressLines,
  },
  {
    type: 'schedule',
    title: 'Horario de atención',
    lines: scheduleLines,
  },
];
