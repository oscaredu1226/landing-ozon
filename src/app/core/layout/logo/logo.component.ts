import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.css',
})
export class LogoComponent {
  @Input() variant: 'default' | 'light' = 'default';
  @Input() imageSrc = '';

  get isLight(): boolean {
    return this.variant === 'light';
  }

  get usesImage(): boolean {
    return this.imageSrc.length > 0;
  }
}
