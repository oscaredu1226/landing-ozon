import { Component, Input } from '@angular/core';

import { whatsappUrl } from '../../../features/contact/domain/contact.data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-whatsapp-button',
  imports: [IconComponent],
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.css',
})
export class WhatsappButtonComponent {
  @Input() label = 'Consultar por WhatsApp';
  @Input() message = '';
  @Input() fullWidth = false;

  get href(): string {
    return whatsappUrl(this.message || undefined);
  }
}
