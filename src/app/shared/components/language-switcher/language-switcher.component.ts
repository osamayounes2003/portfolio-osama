import { Component, inject } from '@angular/core';
import { TranslationService, AppLanguage } from '../../../core/services/translation.service';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  template: `
    <button
      class="flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary hover:text-primary"
      (click)="toggle()"
      [attr.aria-label]="'Switch language'"
    >
      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
      {{ currentLang === 'en' ? 'AR' : 'EN' }}
    </button>
  `,
})
export class LanguageSwitcherComponent {
  private readonly translationService = inject(TranslationService);

  get currentLang(): AppLanguage {
    return this.translationService.getCurrentLanguage();
  }

  toggle(): void {
    this.translationService.toggleLanguage();
  }
}
