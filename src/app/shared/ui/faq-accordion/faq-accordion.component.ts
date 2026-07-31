import { Component, Input } from '@angular/core';

import { FAQ } from '../../domain/models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-faq-accordion',
  imports: [IconComponent],
  templateUrl: './faq-accordion.component.html',
  styleUrl: './faq-accordion.component.css',
})
export class FaqAccordionComponent {
  @Input() items: FAQ[] = [];
  openIndex: number | null = null;

  toggle(index: number): void {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
