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

const imageByContactType: Partial<Record<ContactItem['type'], string>> = {
  whatsapp: 'assets/logo-wpp-original.png',
  phone: 'assets/telefono-azul.png',
  address: 'assets/ubicacion-azul.png',
  schedule: 'assets/horario-azul.png',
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
  @Input() compact = false;

  private readonly imageBySlug: Record<string, string> = {
    ozonoterapia: 'assets/instalacion-1.jpg',
    infiltraciones: 'assets/hero-clinica.jpg',
    'terapia-neural': 'assets/especialista.jpg',
    'bloqueos-terapeuticos': 'assets/instalacion-2.jpg',
    'medicina-regenerativa': 'assets/instalacion-3.jpg',
    'terapia-fisica': 'assets/fachada-clinica.jpg',
  };

  get imageSrc(): string {
    return this.imageBySlug[this.treatment.slug] ?? 'assets/instalacion-1.jpg';
  }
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

  get imageSrc(): string | undefined {
    return imageByContactType[this.item.type];
  }
}
