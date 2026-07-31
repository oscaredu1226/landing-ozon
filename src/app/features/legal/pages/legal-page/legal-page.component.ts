import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { BreadcrumbsComponent } from '../../../../shared/ui/breadcrumbs/breadcrumbs.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';

interface LegalPageContent {
  title: string;
  updatedAt: string;
  sections: Array<{ title: string; paragraphs: string[] }>;
}

const legalPages: Record<string, LegalPageContent> = {
  privacidad: {
    title: 'Política de privacidad',
    updatedAt: 'Última actualización: pendiente de revisión.',
    sections: [
      {
        title: 'Alcance',
        paragraphs: [
          'Este documento describe de manera provisional cómo se utilizaría la información que los usuarios comparten a través de este sitio web.',
        ],
      },
      {
        title: 'Información que se recopila',
        paragraphs: [
          'El formulario de solicitud de cita funciona como una demostración y la información permanece únicamente en el navegador del usuario durante la sesión.',
        ],
      },
      {
        title: 'Uso de la información',
        paragraphs: [
          'En una implementación real, los datos se utilizarían para coordinar la atención del paciente y no se compartirían con terceros sin autorización.',
        ],
      },
      {
        title: 'Consultas',
        paragraphs: ['Para consultas sobre este documento puedes comunicarte con la clínica.'],
      },
    ],
  },
  terminos: {
    title: 'Términos y condiciones',
    updatedAt: 'Última actualización: pendiente de revisión.',
    sections: [
      {
        title: 'Uso del sitio',
        paragraphs: [
          'Este sitio web tiene una finalidad informativa. Su contenido no reemplaza una evaluación profesional ni constituye un diagnóstico médico.',
        ],
      },
      {
        title: 'Solicitudes de cita',
        paragraphs: [
          'El formulario disponible es una demostración visual. Las solicitudes no generan una cita confirmada ni se envían a ningún servicio externo.',
        ],
      },
      {
        title: 'Contenido informativo',
        paragraphs: [
          'La información sobre tratamientos es referencial. La indicación dependerá del diagnóstico y antecedentes de cada paciente.',
        ],
      },
    ],
  },
  datos: {
    title: 'Tratamiento de datos personales',
    updatedAt: 'Última actualización: pendiente de revisión.',
    sections: [
      {
        title: 'Finalidad',
        paragraphs: [
          'En una implementación real, los datos personales se utilizarían para contactar al paciente y coordinar su atención.',
        ],
      },
      {
        title: 'Conservación',
        paragraphs: [
          'En esta demostración, la información ingresada se conserva solo de manera temporal en el navegador y se elimina al cerrar la sesión.',
        ],
      },
      {
        title: 'Derechos del usuario',
        paragraphs: [
          'El usuario podría solicitar acceso, actualización o eliminación de sus datos según la normativa vigente aplicable.',
        ],
      },
    ],
  },
};

@Component({
  selector: 'app-legal-page',
  imports: [BreadcrumbsComponent, NoticeComponent],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.css',
})
export class LegalPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly key = toSignal(this.route.data.pipe(map((data) => data['legalKey'] as string)), {
    initialValue: 'privacidad',
  });

  readonly page = computed(() => legalPages[this.key()] ?? legalPages['privacidad']);
}
