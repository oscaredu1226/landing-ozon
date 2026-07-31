import { Component, HostBinding, Input } from '@angular/core';

const iconPaths: Record<string, string[]> = {
  Activity: ['M22 12h-4l-3 9L9 3l-3 9H2'],
  ArrowRight: ['M5 12h14', 'm12 5 7-7-7-7'],
  Bone: [
    'M17 10c.7-.7 1.8-.7 2.5 0a3 3 0 1 0-4.2-4.2L5.8 15.3a3 3 0 1 0 4.2 4.2c.7-.7.7-1.8 0-2.5l7-7Z',
  ],
  CalendarCheck: ['M8 2v4', 'M16 2v4', 'M3 10h18', 'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z', 'm9 12 2 2 4-4'],
  CheckCircle2: ['M22 11.1V12a10 10 0 1 1-5.9-9.1', 'm9 11 3 3L22 4'],
  ChevronDown: ['m6 9 6 6 6-6'],
  ChevronRight: ['m9 18 6-6-6-6'],
  ClipboardList: ['M9 5h6', 'M9 12h6', 'M9 16h6', 'M7 3h10v4H7z', 'M5 5H4a2 2 0 0 0-2 2v13h20V7a2 2 0 0 0-2-2h-1'],
  Clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  Dumbbell: ['M6.5 6.5 17.5 17.5', 'M21 21l-3-3', 'M3 3l3 3', 'M18 22l4-4', 'M2 6l4-4', 'M14 10l-4 4'],
  Facebook: ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z'],
  FileQuestion: ['M14 2H6a2 2 0 0 0-2 2v16h16V8Z', 'M14 2v6h6', 'M10 13a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.3', 'M12 19h.01'],
  HeartPulse: ['M19 14c1.5-1.4 3-3.3 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5c0 5 5 8 10 13 1.4-1.4 2.8-2.7 4-3.9', 'M3 13h3l2-3 3 7 2-4h3'],
  HeartHandshake: ['M19 14c1.5-1.4 3-3.3 3-5.5A5.5 5.5 0 0 0 12 5 5.5 5.5 0 0 0 2 8.5C2 13.5 7 16.5 12 21c1-.9 2-1.8 2.9-2.7', 'M8 12h8', 'm9 13 2 2 4-4'],
  Info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 16v-4', 'M12 8h.01'],
  Instagram: ['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z', 'M16 11.4A4 4 0 1 1 12.6 8', 'M17.5 6.5h.01'],
  LineChart: ['M3 3v18h18', 'm7 14 4-4 4 3 5-7'],
  Loader2: ['M21 12a9 9 0 1 1-6.2-8.6'],
  Mail: ['M4 4h16v16H4z', 'm22 6-10 7L2 6'],
  MapPin: ['M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z', 'M12 10a2.5 2.5 0 1 0 0-.01'],
  Medal: ['M8 2h8l-2 7h-4Z', 'M12 22a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'm12 14 1 2h2l-1.5 1.2.5 2-2-1-2 1 .5-2L9 16h2Z'],
  Menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  MessageCircle: ['M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.2A8.5 8.5 0 1 1 21 11.5Z'],
  MessagesSquare: ['M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z', 'M7 8h10', 'M7 12h7'],
  Move3d: ['M5 3v6h6', 'M3 21h6v-6', 'M21 3h-6v6', 'M21 21h-6v-6', 'M11 5 5 11', 'm13 19 6-6'],
  PersonStanding: ['M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z', 'M12 7v15', 'M8 10h8', 'M9 22l3-7 3 7'],
  Phone: ['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z'],
  Quote: ['M3 21c3-3 4-6 4-10V5H2v6h3c0 2-1 4-3 6', 'M15 21c3-3 4-6 4-10V5h-5v6h3c0 2-1 4-3 6'],
  ShieldCheck: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z', 'm9 12 2 2 4-4'],
  Sparkles: ['m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6Z', 'M5 3v4', 'M3 5h4', 'M19 17v4', 'M17 19h4'],
  Stethoscope: ['M6 2v6a4 4 0 0 0 8 0V2', 'M4 2h4', 'M12 2h4', 'M10 14a5 5 0 0 0 10 0v-2', 'M20 10a2 2 0 1 0 0 4'],
  Syringe: ['m18 2 4 4', 'm17 7 3-3', 'M19 9 8.5 19.5 4 20l.5-4.5L15 5Z', 'm9 11 4 4'],
  Waves: ['M2 12c2-2 4-2 6 0s4 2 6 0 4-2 8 0', 'M2 18c2-2 4-2 6 0s4 2 6 0 4-2 8 0', 'M2 6c2-2 4-2 6 0s4 2 6 0 4-2 8 0'],
  Wind: ['M3 8h10a3 3 0 1 0-3-3', 'M3 12h15a3 3 0 1 1-3 3', 'M3 16h8'],
  X: ['M18 6 6 18', 'M6 6l12 12'],
  Zap: ['M13 2 3 14h8l-1 6 10-14h-8z'],
};

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.css',
})
export class IconComponent {
  @Input({ required: true }) name = 'Activity';
  @Input() size = '1.25rem';
  @Input() strokeWidth = 1.6;

  @HostBinding('style.width') get width(): string {
    return this.size;
  }

  @HostBinding('style.height') get height(): string {
    return this.size;
  }

  get paths(): string[] {
    return iconPaths[this.name] ?? iconPaths['Activity'];
  }
}
