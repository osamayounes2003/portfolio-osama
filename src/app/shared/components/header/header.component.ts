import { Component, inject, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';
import { selectProjectStats } from '../../../store/selectors/projects.selectors';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    AsyncPipe,
    LanguageSwitcherComponent,
    ThemeToggleComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly store = inject(Store);
  readonly stats$ = this.store.select(selectProjectStats);
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  readonly navLinks = [
    { path: '/', label: 'NAV.HOME', exact: true },
    { path: '/projects', label: 'NAV.PROJECTS', exact: false },
    { path: '/ui-showcase', label: 'NAV.SHOWCASE', exact: false },
    { path: '/about', label: 'NAV.ABOUT', exact: false },
    { path: '/contact', label: 'NAV.CONTACT', exact: false },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
