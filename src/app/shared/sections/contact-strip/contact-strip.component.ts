import { Component } from '@angular/core';

import {
  PHONE_DISPLAY,
  addressLines,
  scheduleLines,
  whatsappUrl,
} from '../../../features/contact/domain/contact.data';

@Component({
  selector: 'app-contact-strip',
  templateUrl: './contact-strip.component.html',
  styleUrl: './contact-strip.component.css',
})
export class ContactStripComponent {
  readonly phoneDisplay = PHONE_DISPLAY;
  readonly addressLines = addressLines;
  readonly scheduleLines = scheduleLines;
  readonly whatsappHref = whatsappUrl();
  readonly mapHref = 'https://maps.app.goo.gl/NhpxiDUqXnx5EQfC7';
}
