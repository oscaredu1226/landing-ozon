import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-cta-banner',
  imports: [RouterLink, WhatsappButtonComponent],
  templateUrl: './cta-banner.component.html',
  styleUrl: './cta-banner.component.css',
})
export class CtaBannerComponent {
  @Input() title = 'Tu bienestar empieza con una evaluación';
  @Input() description =
    'Agenda una cita y recibe orientación profesional sobre las alternativas disponibles para tu caso.';
}
