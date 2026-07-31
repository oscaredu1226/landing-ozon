import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppointmentFormData } from '../../../../shared/domain/models';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { NoticeComponent } from '../../../../shared/ui/notice/notice.component';
import { ProcessTimelineComponent } from '../../../../shared/ui/process-timeline/process-timeline.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { confirmationNextSteps } from '../../../home/domain/process.data';
import { readStoredAppointment } from '../../domain/appointment.utils';
import { ConfirmationSummaryComponent } from '../../components/confirmation-summary/confirmation-summary.component';

@Component({
  selector: 'app-confirmation-page',
  imports: [
    RouterLink,
    IconComponent,
    NoticeComponent,
    ConfirmationSummaryComponent,
    ProcessTimelineComponent,
    WhatsappButtonComponent,
    CtaBannerComponent,
  ],
  templateUrl: './confirmation-page.component.html',
  styleUrl: './confirmation-page.component.css',
})
export class ConfirmationPageComponent {
  readonly data: AppointmentFormData | null = readStoredAppointment();
  readonly nextSteps = confirmationNextSteps;
}
