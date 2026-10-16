import { Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { mainNavigation } from '../../navigation/navigation.data';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, IconComponent, LogoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @ViewChild('mobileDialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;
  private readonly router = inject(Router);
  private previousOverflow = '';
  readonly mainNavigation = mainNavigation;
  menuOpen = false;

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.closeMenu());
  }

  openMenu(): void {
    this.previousOverflow = document.body.style.overflow;
    this.menuOpen = true;
    this.dialog.nativeElement.showModal();
    this.dialog.nativeElement.querySelector<HTMLButtonElement>('.close-button')?.focus();
    document.body.style.overflow = 'hidden';
  }

  closeMenu(): void {
    if (!this.menuOpen) return;
    this.dialog.nativeElement.close();
    this.onDialogClosed();
  }

  onDialogClosed(): void {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    document.body.style.overflow = this.previousOverflow;
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog.nativeElement) this.closeMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth >= 1100) this.closeMenu();
  }
}
