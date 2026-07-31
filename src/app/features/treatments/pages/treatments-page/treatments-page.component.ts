import { Component } from '@angular/core';

import { TreatmentCardComponent } from '../../../../shared/ui/cards/cards.component';
import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { treatmentPlanProcess } from '../../../home/domain/process.data';
import { TREATMENTS_NOTICE, treatments } from '../../domain/treatments.data';

@Component({
  selector: 'app-treatments-page',
  imports: [
    TreatmentCardComponent,
    NoticeComponent,
    ProcessTimelineComponent,
    CtaBannerComponent,
    ContactStripComponent,
  ],
  templateUrl: './treatments-page.component.html',
  styleUrl: './treatments-page.component.css',
})
export class TreatmentsPageComponent {
  readonly treatments = treatments;
  readonly treatmentPlanProcess = treatmentPlanProcess;
  readonly notice = TREATMENTS_NOTICE;
  readonly heroImage = 'assets/hero-clinica.jpg';
}
