import { Component } from '@angular/core';

import { ContactStripComponent } from '../../../../shared/sections/contact-strip/contact-strip.component';
import { BreadcrumbsComponent } from '../../../../shared/ui/breadcrumbs/breadcrumbs.component';
import { AppointmentFormComponent } from '../../components/appointment-form/appointment-form.component';

@Component({
  selector: 'app-appointment-page',
  imports: [BreadcrumbsComponent, AppointmentFormComponent, ContactStripComponent],
  templateUrl: './appointment-page.component.html',
  styleUrl: './appointment-page.component.css',
})
export class AppointmentPageComponent {}
