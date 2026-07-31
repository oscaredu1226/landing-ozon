export interface NavigationItem {
  label: string;
  to: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  image?: string;
}

export type FAQCategory =
  | 'Evaluación'
  | 'Tratamientos'
  | 'Ozonoterapia'
  | 'Sesiones'
  | 'Reservas'
  | 'Ubicación';

export interface FAQ {
  question: string;
  answer: string;
  category?: FAQCategory;
}

export interface Treatment {
  slug: string;
  name: string;
  shortDescription: string;
  icon: string;
  intro: string;
  what: string;
  help: string[];
  how: string[];
  indicatedFor: string[];
  sidebar: Array<{ label: string; value: string }>;
  process: ProcessStep[];
  faqs: FAQ[];
}

export interface PainCondition {
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  label: string;
}

export interface ContactItem {
  type: 'whatsapp' | 'phone' | 'email' | 'address' | 'schedule';
  title: string;
  lines: string[];
  actionLabel?: string;
  href?: string;
  external?: boolean;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consent: boolean;
}
