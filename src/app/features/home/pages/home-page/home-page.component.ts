import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import {
  BenefitCardComponent,
  PainConditionCardComponent,
  TestimonialCardComponent,
  TreatmentCardComponent,
} from '../../../../shared/ui/cards/cards.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { SpecialistPreviewComponent } from '../../../../shared/sections/specialist-preview/specialist-preview.component';
import { homeFaqs } from '../../../faqs/domain/faqs.data';
import { benefits, careProcess } from '../../domain/process.data';
import { painConditions } from '../../domain/pain-conditions.data';
import { testimonials, testimonialsDisclaimer } from '../../domain/testimonials.data';
import { featuredTreatmentSlugs, getTreatment } from '../../../treatments/domain/treatments.data';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    IconComponent,
    WhatsappButtonComponent,
    SectionHeadingComponent,
    PainConditionCardComponent,
    TreatmentCardComponent,
    BenefitCardComponent,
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
    'Evaluación personalizada',
    'Atención profesional',
    'Comunicación clara',
    'Seguimiento del paciente',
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
