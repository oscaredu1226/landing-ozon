import { Component } from '@angular/core';

import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { ContactCardComponent } from '../../../../shared/ui/cards/cards.component';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { contactItems, socialLinks } from '../../domain/contact.data';

@Component({
  selector: 'app-contact-page',
  imports: [ContactStripComponent, ContactCardComponent, IconComponent, CtaBannerComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.css',
})
export class ContactPageComponent {
  readonly contactItems = contactItems;
  readonly socialLinks = socialLinks;
  readonly mapImage = 'assets/mapa-estatico.jpg';
  readonly facadeImage = 'assets/fachada-clinica.jpg';
  readonly heroImage = 'assets/fachada-clinica.jpg';
  readonly directionsUrl = 'https://maps.app.goo.gl/NhpxiDUqXnx5EQfC7';
}
