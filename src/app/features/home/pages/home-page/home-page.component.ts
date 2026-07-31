import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { SpecialistPreviewComponent } from '../../../../shared/sections/specialist-preview/specialist-preview.component';
import {
  PainConditionCardComponent,
  TestimonialCardComponent,
  TreatmentCardComponent,
} from '../../../../shared/ui/cards/cards.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { homeFaqs } from '../../../faqs/domain/faqs.data';
import { featuredTreatmentSlugs, getTreatment } from '../../../treatments/domain/treatments.data';
import { painConditions } from '../../domain/pain-conditions.data';
import { benefits, careProcess } from '../../domain/process.data';
import { testimonials, testimonialsDisclaimer } from '../../domain/testimonials.data';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    IconComponent,
    WhatsappButtonComponent,
    PainConditionCardComponent,
    TreatmentCardComponent,
    ProcessTimelineComponent,
    SpecialistPreviewComponent,
    TestimonialCardComponent,
    FaqAccordionComponent,
    CtaBannerComponent,
    ContactStripComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  readonly trustPoints = [
    {
      title: 'Evaluación personalizada',
      description: 'Analizamos tu caso para identificar la causa del dolor.',
      icon: 'PersonStanding',
      image: 'assets/evaluacion-personalizada.png',
    },
    {
      title: 'Atención profesional',
      description: 'Equipo médico especializado en terapias avanzadas y seguras.',
      icon: 'ShieldCheck',
      image: 'assets/atencion-profesional.png',
    },
    {
      title: 'Comunicación clara',
      description: 'Te explicamos tu diagnóstico y tratamiento de forma comprensible.',
      icon: 'MessagesSquare',
      image: 'assets/comunicacion-clara.png',
    },
    {
      title: 'Seguimiento del paciente',
      description: 'Acompañamos tu evolución para ajustar el tratamiento.',
      icon: 'HeartHandshake',
      image: 'assets/seguimiento-paciente.png',
    },
  ];
  readonly heroImage = 'assets/hero-clinica.jpg';
  readonly painConditions = painConditions;
  readonly featuredTreatments = featuredTreatmentSlugs.map(getTreatment).filter(Boolean);
  readonly benefits = benefits;
  readonly careProcess = careProcess;
  readonly testimonials = testimonials;
  readonly testimonialsDisclaimer = testimonialsDisclaimer;
  readonly homeFaqs = homeFaqs;
}
