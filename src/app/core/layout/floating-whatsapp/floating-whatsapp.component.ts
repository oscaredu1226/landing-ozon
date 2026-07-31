import { Component } from '@angular/core';

import { whatsappUrl } from '../../../features/contact/domain/contact.data';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-floating-whatsapp',
  imports: [IconComponent],
  templateUrl: './floating-whatsapp.component.html',
  styleUrl: './floating-whatsapp.component.css',
})
export class FloatingWhatsappComponent {
  readonly href = whatsappUrl();
}
