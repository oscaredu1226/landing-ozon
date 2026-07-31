import { Component } from '@angular/core';

import { TreatmentCardComponent } from '../../../../shared/ui/cards/cards.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { homeFaqs } from '../../../faqs/domain/faqs.data';
import { treatmentPlanProcess } from '../../../home/domain/process.data';
import { TREATMENTS_NOTICE, treatments } from '../../domain/treatments.data';

@Component({
  selector: 'app-treatments-page',
  imports: [
    SectionHeadingComponent,
    TreatmentCardComponent,
    NoticeComponent,
    ProcessTimelineComponent,
    FaqAccordionComponent,
    CtaBannerComponent,
  ],
  templateUrl: './treatments-page.component.html',
  styleUrl: './treatments-page.component.css',
})
export class TreatmentsPageComponent {
  readonly treatments = treatments;
  readonly treatmentPlanProcess = treatmentPlanProcess;
  readonly homeFaqs = homeFaqs;
  readonly notice = TREATMENTS_NOTICE;
}
