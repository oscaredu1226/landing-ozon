import { Component } from '@angular/core';

import { FAQ } from '../../../../shared/domain/models';
import { CtaBannerComponent } from '../../../../shared/ui/cta-banner/cta-banner.component';
import { FaqAccordionComponent } from '../../../../shared/ui/faq-accordion/faq-accordion.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { faqCategories, faqs } from '../../domain/faqs.data';

@Component({
  selector: 'app-faq-page',
  imports: [SectionHeadingComponent, FaqAccordionComponent, WhatsappButtonComponent, CtaBannerComponent],
  templateUrl: './faq-page.component.html',
  styleUrl: './faq-page.component.css',
})
export class FaqPageComponent {
  readonly categories = faqCategories;
  active = 'Todas';

  get items(): FAQ[] {
    return this.active === 'Todas' ? faqs : faqs.filter((faq) => faq.category === this.active);
  }

  setActive(category: string): void {
    this.active = category;
  }
}
