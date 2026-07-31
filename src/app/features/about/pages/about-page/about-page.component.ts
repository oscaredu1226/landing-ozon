import { Component } from '@angular/core';

import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'app-about-page',
  imports: [SectionHeadingComponent, NoticeComponent, CtaBannerComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.css',
})
export class AboutPageComponent {
  readonly values = [
    'Profesionalismo',
    'Empatía',
    'Seguridad',
    'Atención personalizada',
    'Responsabilidad',
    'Compromiso',
  ];
  readonly principles = [
    'Escuchamos con atención el motivo de tu consulta.',
    'Explicamos cada procedimiento con lenguaje claro.',
    'Recomendamos alternativas solo después de una evaluación.',
    'Acompañamos tu evolución con controles periódicos.',
  ];
  readonly gallery = [
    {
      src: 'assets/instalacion-1.jpg',
      alt: '[Imagen referencial] Consultorio de la clínica con camilla de evaluación',
    },
    {
      src: 'assets/instalacion-2.jpg',
      alt: '[Imagen referencial] Sala de espera iluminada de la clínica',
    },
    {
      src: 'assets/instalacion-3.jpg',
      alt: '[Imagen referencial] Área de terapia física y rehabilitación',
    },
  ];
}
