import { Component } from '@angular/core';

import {
  PHONE_DISPLAY,
  addressLines,
  scheduleLines,
  whatsappUrl,
} from '../../../features/contact/domain/contact.data';
import { IconComponent } from '../../ui/icon/icon.component';

@Component({
  selector: 'app-contact-strip',
  imports: [IconComponent],
  templateUrl: './contact-strip.component.html',
  styleUrl: './contact-strip.component.css',
})
export class ContactStripComponent {
  readonly phoneDisplay = PHONE_DISPLAY;
  readonly addressLines = addressLines;
  readonly scheduleLines = scheduleLines;
  readonly whatsappHref = whatsappUrl();
  readonly mapImage = 'assets/mapa-estatico.jpg';
}
