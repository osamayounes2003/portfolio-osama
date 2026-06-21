import { Component, inject, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { SKILLS, EXPERIENCE, PERSONAL_INFO } from '../../data/portfolio.data';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [TranslatePipe, ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly translation = inject(TranslationService);

  readonly skills = SKILLS;
  readonly experience = EXPERIENCE;
  readonly personal = PERSONAL_INFO;

  ngOnInit(): void {
    this.seo.updatePageMeta('ABOUT');
  }

  isArabic(): boolean {
    return this.translation.isRtl();
  }
}
