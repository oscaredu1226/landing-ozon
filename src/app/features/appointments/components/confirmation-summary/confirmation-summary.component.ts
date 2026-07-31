import { Component, Input } from '@angular/core';

import { AppointmentFormData } from '../../../../shared/domain/models';
import { formatDate } from '../../domain/appointment.utils';

@Component({
  selector: 'app-confirmation-summary',
  templateUrl: './confirmation-summary.component.html',
  styleUrl: './confirmation-summary.component.css',
})
export class ConfirmationSummaryComponent {
  @Input({ required: true }) data!: AppointmentFormData;

  get rows(): Array<{ label: string; value: string }> {
    return [
      { label: 'Nombre', value: this.data.fullName },
      { label: 'Teléfono', value: this.data.phone },
      { label: 'Correo', value: this.data.email || 'No indicado' },
      { label: 'Motivo', value: this.data.reason },
      { label: 'Fecha preferida', value: formatDate(this.data.preferredDate) },
      { label: 'Horario preferido', value: this.data.preferredTime },
      { label: 'Estado', value: 'Pendiente de confirmación' },
    ];
  }
}
