import { AppointmentFormData } from '../../../shared/domain/models';

export const APPOINTMENT_STORAGE_KEY = 'ozon-appointment-request';

export const reasonOptions = [
  'Dolor de espalda',
  'Dolor cervical',
  'Dolor articular',
  'Dolor muscular',
  'Dolor neuropático',
  'Dolor crónico',
  'Lesión deportiva',
  'Consulta sobre tratamiento',
  'Otro',
];

export const timeOptions = [
  'Mañana (8:00 a. m. - 12:00 m.)',
  'Tarde (12:00 m. - 4:00 p. m.)',
  'Fin de tarde (4:00 p. m. - 7:00 p. m.)',
];

export function readStoredAppointment(): AppointmentFormData | null {
  try {
    const raw = window.sessionStorage.getItem(APPOINTMENT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as AppointmentFormData;
  } catch {
    return null;
  }
}

export function storeAppointment(data: AppointmentFormData): void {
  try {
    window.sessionStorage.setItem(APPOINTMENT_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // sessionStorage no disponible: la confirmación mostrará un estado vacío.
  }
}

export function formatDate(value: string): string {
  if (!value) {
    return '—';
  }
  const [year, month, day] = value.split('-');
  if (!year || !month || !day) {
    return value;
  }
  return `${day}/${month}/${year}`;
}
