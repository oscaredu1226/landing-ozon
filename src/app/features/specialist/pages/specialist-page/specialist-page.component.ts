import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-specialist-page',
  imports: [RouterLink, WhatsappButtonComponent, NoticeComponent, SectionHeadingComponent, CtaBannerComponent],
  templateUrl: './specialist-page.component.html',
  styleUrl: './specialist-page.component.css',
})
export class SpecialistPageComponent {
  readonly specialistImage = 'assets/dr-oscar-soto.png';
  readonly blocks = [
    { title: 'Formación académica', items: ['[Formación académica]'] },
    { title: 'Certificaciones', items: ['[Certificaciones]'] },
    { title: 'Experiencia profesional', items: ['[Experiencia profesional]'] },
    { title: 'Membresías profesionales', items: ['[Membresías profesionales]'] },
  ];
  readonly areas = [
    'Dolor de espalda y cervical',
    'Dolor articular y muscular',
    'Dolor neuropático',
    'Dolor crónico',
    'Lesiones deportivas',
    'Dolor posterior a una cirugía',
  ];
}
