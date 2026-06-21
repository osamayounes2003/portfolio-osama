import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type AppLanguage = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'portfolio-lang';

  readonly languages: { code: AppLanguage; label: string; dir: 'ltr' | 'rtl' }[] = [
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
  ];

  init(): void {
    this.translate.addLangs(['en', 'ar']);
    this.translate.setFallbackLang('en');

    const saved = isPlatformBrowser(this.platformId)
      ? (localStorage.getItem(this.storageKey) as AppLanguage | null)
      : null;
    const browserLang = this.translate.getBrowserLang();
    const initial = saved ?? (browserLang === 'ar' ? 'ar' : 'en');
    this.setLanguage(initial);
  }

  setLanguage(lang: AppLanguage): void {
    this.translate.use(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, lang);
    }
    this.applyDirection(lang);
  }

  getCurrentLanguage(): AppLanguage {
    return (this.translate.getCurrentLang() as AppLanguage) || 'en';
  }

  isRtl(): boolean {
    return this.getCurrentLanguage() === 'ar';
  }

  toggleLanguage(): void {
    const next = this.getCurrentLanguage() === 'en' ? 'ar' : 'en';
    this.setLanguage(next);
  }

  private applyDirection(lang: AppLanguage): void {
    const html = this.document.documentElement;
    const config = this.languages.find((l) => l.code === lang);
    html.lang = lang;
    html.dir = config?.dir ?? 'ltr';
  }
}
