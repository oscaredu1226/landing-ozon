import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BenefitItem, ContactItem, PainCondition, Treatment } from '../../domain/models';
import { IconComponent } from '../icon/icon.component';

const iconByContactType: Record<ContactItem['type'], string> = {
  whatsapp: 'MessageCircle',
  phone: 'Phone',
  email: 'Mail',
  address: 'MapPin',
  schedule: 'Clock',
};

@Component({
  selector: 'app-pain-condition-card',
  imports: [IconComponent],
  templateUrl: './pain-condition-card.component.html',
  styleUrl: './cards.component.css',
})
export class PainConditionCardComponent {
  @Input({ required: true }) condition!: PainCondition;
}

@Component({
  selector: 'app-treatment-card',
  imports: [RouterLink, IconComponent],
  templateUrl: './treatment-card.component.html',
  styleUrl: './cards.component.css',
})
export class TreatmentCardComponent {
  @Input({ required: true }) treatment!: Treatment;
}

@Component({
  selector: 'app-benefit-card',
  imports: [IconComponent],
  templateUrl: './benefit-card.component.html',
  styleUrl: './cards.component.css',
})
export class BenefitCardComponent {
  @Input({ required: true }) benefit!: BenefitItem;
}

@Component({
  selector: 'app-testimonial-card',
  imports: [IconComponent],
  templateUrl: './testimonial-card.component.html',
  styleUrl: './cards.component.css',
})
export class TestimonialCardComponent {
  @Input({ required: true }) quote = '';
  @Input({ required: true }) label = '';
}

@Component({
  selector: 'app-contact-card',
  imports: [IconComponent],
  templateUrl: './contact-card.component.html',
  styleUrl: './cards.component.css',
})
export class ContactCardComponent {
  @Input({ required: true }) item!: ContactItem;

  get iconName(): string {
    return iconByContactType[this.item.type];
  }
}
