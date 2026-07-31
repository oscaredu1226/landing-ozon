import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { Treatment } from '../../../../shared/domain/models';
import { BreadcrumbsComponent } from '../../../../shared/ui/breadcrumbs/breadcrumbs.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { MEDICAL_NOTICE, getTreatment } from '../../domain/treatments.data';

@Component({
  selector: 'app-treatment-detail-page',
  imports: [
    RouterLink,
    BreadcrumbsComponent,
    NoticeComponent,
    IconComponent,
    WhatsappButtonComponent,
    ProcessTimelineComponent,
    SectionHeadingComponent,
    FaqAccordionComponent,
    CtaBannerComponent,
    ContactStripComponent,
  ],
  templateUrl: './treatment-detail-page.component.html',
  styleUrl: './treatment-detail-page.component.css',
})
export class TreatmentDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly treatment = computed(() => getTreatment(this.slug()));
  readonly medicalNotice = MEDICAL_NOTICE;
  readonly treatmentImage = 'assets/instalacion-1.jpg';

  faqDescription(treatment: Treatment): string {
    return `Dudas comunes sobre ${treatment.name.toLowerCase()}.`;
  }
}
