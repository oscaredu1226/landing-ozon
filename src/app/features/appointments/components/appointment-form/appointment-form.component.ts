import { Component, ElementRef, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AppointmentFormData } from '../../../../shared/domain/models';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { WhatsappButtonComponent } from '../../../../shared/ui/whatsapp-button/whatsapp-button.component';
import { reasonOptions, storeAppointment, timeOptions } from '../../domain/appointment.utils';

@Component({
  selector: 'app-appointment-form',
  imports: [ReactiveFormsModule, IconComponent, WhatsappButtonComponent],
  templateUrl: './appointment-form.component.html',
  styleUrl: './appointment-form.component.css',
})
export class AppointmentFormComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly reasonOptions = reasonOptions;
  readonly timeOptions = timeOptions;
  submitting = false;
  status = '';

  readonly form = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s+()-]{7,15}$/)]],
    email: ['', [Validators.email]],
    reason: ['', [Validators.required]],
    preferredDate: ['', [Validators.required]],
    preferredTime: ['', [Validators.required]],
    message: ['', [Validators.maxLength(600)]],
    consent: [false, [Validators.requiredTrue]],
  });

  submit(): void {
    if (this.submitting) {
      return;
    }

    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.status = 'Revisa los campos marcados para continuar.';
      this.element.nativeElement
        .querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid, textarea.ng-invalid')
        ?.focus();
      return;
    }

    this.submitting = true;
    this.status = 'Enviando tu solicitud…';

    window.setTimeout(() => {
      storeAppointment(this.form.getRawValue() as AppointmentFormData);
      this.submitting = false;
      this.status = 'Solicitud registrada en esta demostración.';
      void this.router.navigateByUrl('/confirmacion-cita');
    }, 700);
  }

  hasError(controlName: keyof AppointmentFormData): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  errorMessage(controlName: keyof AppointmentFormData): string {
    const control = this.form.controls[controlName];
    if (control.hasError('required') || control.hasError('requiredTrue')) {
      if (controlName === 'consent') {
        return 'Debes aceptar el tratamiento de datos personales.';
      }
      return 'Este campo es obligatorio.';
    }
    if (control.hasError('minlength')) {
      return 'Ingresa tu nombre completo.';
    }
    if (control.hasError('pattern')) {
      return 'Ingresa un número de teléfono válido.';
    }
    if (control.hasError('email')) {
      return 'Ingresa un correo electrónico válido.';
    }
    return '';
  }
}
