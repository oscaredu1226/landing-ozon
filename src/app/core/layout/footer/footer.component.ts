import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { footerNavigation, legalNavigation } from '../../navigation/navigation.data';
import {
  PHONE_DISPLAY,
  addressLines,
  scheduleLines,
  socialLinks,
  whatsappUrl,
} from '../../../features/contact/domain/contact.data';
import { treatments } from '../../../features/treatments/domain/treatments.data';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, IconComponent, LogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  readonly footerNavigation = footerNavigation;
  readonly legalNavigation = legalNavigation;
  readonly treatments = treatments;
  readonly phoneDisplay = PHONE_DISPLAY;
  readonly addressLines = addressLines;
  readonly scheduleLines = scheduleLines;
  readonly whatsappHref = whatsappUrl();
  readonly facebookHref = socialLinks.find((social) => social.name === 'Facebook')?.href ?? '#';
  readonly instagramHref = socialLinks.find((social) => social.name === 'Instagram')?.href ?? '#';
}
