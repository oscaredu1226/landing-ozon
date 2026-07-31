import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FloatingWhatsappComponent } from './core/layout/floating-whatsapp/floating-whatsapp.component';
import { FooterComponent } from './core/layout/footer/footer.component';
import { HeaderComponent } from './core/layout/header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, FloatingWhatsappComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
