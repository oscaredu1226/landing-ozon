import { Component } from '@angular/core';

import { whatsappUrl } from '../../../features/contact/domain/contact.data';

@Component({
  selector: 'app-floating-whatsapp',
  templateUrl: './floating-whatsapp.component.html',
  styleUrl: './floating-whatsapp.component.css',
})
export class FloatingWhatsappComponent {
  readonly href = whatsappUrl();
}
