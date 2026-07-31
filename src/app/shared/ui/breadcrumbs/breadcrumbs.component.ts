import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IconComponent } from '../icon/icon.component';

export interface Crumb {
  label: string;
  to?: string;
}

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink, IconComponent],
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.css',
})
export class BreadcrumbsComponent {
  @Input({ required: true }) items: Crumb[] = [];
}
