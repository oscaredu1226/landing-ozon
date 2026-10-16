import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-specialist-preview',
  imports: [RouterLink],
  templateUrl: './specialist-preview.component.html',
  styleUrl: './specialist-preview.component.css',
})
export class SpecialistPreviewComponent {
  readonly specialistImage = 'assets/dr-oscar-soto.png';
}
