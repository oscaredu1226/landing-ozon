import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'OZON - Terapia del Dolor | Atención especializada',
    loadComponent: () =>
      import('./features/home/pages/home-page/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
  },
  {
    path: 'tratamientos',
    title: 'Tratamientos | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/treatments/pages/treatments-page/treatments-page.component').then(
        (m) => m.TreatmentsPageComponent,
      ),
  },
  {
    path: 'tratamientos/:slug',
    title: 'Tratamiento | OZON - Terapia del Dolor',
    loadComponent: () =>
      import(
        './features/treatments/pages/treatment-detail-page/treatment-detail-page.component'
      ).then((m) => m.TreatmentDetailPageComponent),
  },
  {
    path: 'nosotros',
    title: 'Nosotros | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/about/pages/about-page/about-page.component').then(
        (m) => m.AboutPageComponent,
      ),
  },
  {
    path: 'especialista',
    title: 'Especialista | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/specialist/pages/specialist-page/specialist-page.component').then(
        (m) => m.SpecialistPageComponent,
      ),
  },
  {
    path: 'preguntas-frecuentes',
    title: 'Preguntas frecuentes | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/faqs/pages/faq-page/faq-page.component').then((m) => m.FaqPageComponent),
  },
  {
    path: 'contacto',
    title: 'Contacto | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/contact/pages/contact-page/contact-page.component').then(
        (m) => m.ContactPageComponent,
      ),
  },
  {
    path: 'agendar-cita',
    title: 'Solicitar cita | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/appointments/pages/appointment-page/appointment-page.component').then(
        (m) => m.AppointmentPageComponent,
      ),
  },
  {
    path: 'confirmacion-cita',
    title: 'Confirmación de solicitud | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/appointments/pages/confirmation-page/confirmation-page.component').then(
        (m) => m.ConfirmationPageComponent,
      ),
  },
  {
    path: 'politica-de-privacidad',
    title: 'Política de privacidad | OZON - Terapia del Dolor',
    data: { legalKey: 'privacidad' },
    loadComponent: () =>
      import('./features/legal/pages/legal-page/legal-page.component').then(
        (m) => m.LegalPageComponent,
      ),
  },
  {
    path: 'terminos-y-condiciones',
    title: 'Términos y condiciones | OZON - Terapia del Dolor',
    data: { legalKey: 'terminos' },
    loadComponent: () =>
      import('./features/legal/pages/legal-page/legal-page.component').then(
        (m) => m.LegalPageComponent,
      ),
  },
  {
    path: 'tratamiento-de-datos',
    title: 'Tratamiento de datos personales | OZON - Terapia del Dolor',
    data: { legalKey: 'datos' },
    loadComponent: () =>
      import('./features/legal/pages/legal-page/legal-page.component').then(
        (m) => m.LegalPageComponent,
      ),
  },
  {
    path: '**',
    title: 'Página no encontrada | OZON - Terapia del Dolor',
    loadComponent: () =>
      import('./features/not-found/not-found-page.component').then(
        (m) => m.NotFoundPageComponent,
      ),
  },
];
