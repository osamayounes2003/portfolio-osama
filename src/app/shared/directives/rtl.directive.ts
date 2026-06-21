import { Directive, ElementRef, inject, OnInit, OnDestroy } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Directive({
  selector: '[appRtl]',
  standalone: true,
})
export class RtlDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly translationService = inject(TranslationService);
  private readonly translate = inject(TranslateService);
  private sub?: Subscription;

  ngOnInit(): void {
    this.applyRtl();
    this.sub = this.translate.onLangChange.subscribe(() => this.applyRtl());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private applyRtl(): void {
    const isRtl = this.translationService.isRtl();
    this.el.nativeElement.dir = isRtl ? 'rtl' : 'ltr';
  }
}
