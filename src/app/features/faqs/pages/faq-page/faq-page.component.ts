import { Component } from '@angular/core';

import { FAQ } from '../../../../shared/domain/models';
import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { faqCategories, faqs } from '../../domain/faqs.data';

@Component({
  selector: 'app-faq-page',
  imports: [ContactStripComponent, FaqAccordionComponent, WhatsappButtonComponent],
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.css',
})
export class FaqPageComponent {
  readonly categories = faqCategories;
  readonly heroImage = 'assets/hero-clinica.jpg';
  active = 'Todas';

  get items(): FAQ[] {
    return this.active === 'Todas' ? faqs : faqs.filter((faq) => faq.category === this.active);
  }

  setActive(category: string): void {
    this.active = category;
  }
}
