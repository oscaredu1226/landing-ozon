import { Component, Input } from '@angular/core';

import { ProcessStep } from '../../domain/models';

@Component({
  selector: 'app-process-timeline',
  templateUrl: './process-timeline.component.html',
  styleUrl: './process-timeline.component.css',
})
export class ProcessTimelineComponent {
  @Input({ required: true }) steps: ProcessStep[] = [];
}
