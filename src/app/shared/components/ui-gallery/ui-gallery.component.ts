import { Component, input, signal, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ProjectScreenshot } from '../../../models/project.interface';
import { UI_SHOWCASE_GROUPS } from '../../../data/portfolio.data';
import { NgxPanZoomModule } from 'ngx-panzoom';

@Component({
  selector: 'app-ui-gallery',
  standalone: true,
  imports: [TranslatePipe, NgxPanZoomModule],
  templateUrl: './ui-gallery.component.html',
  styleUrl: './ui-gallery.component.scss',
})
export class UiGalleryComponent {
  private readonly translate = inject(TranslateService);
  readonly screenshots = input.required<ProjectScreenshot[]>();
  readonly displayType = input<'mobile' | 'web'>('mobile');
  readonly activeGroup = signal('all');
  readonly selectedIndex = signal(0);
  readonly zoomOpen = signal(false);

  readonly groups = UI_SHOWCASE_GROUPS;

  get filteredScreenshots(): ProjectScreenshot[] {
    const group = this.activeGroup();
    if (group === 'all') return this.screenshots();
    return this.screenshots().filter((s) => s.group === group);
  }

  setGroup(group: string): void {
    this.activeGroup.set(group);
    this.selectedIndex.set(0);
  }

  selectScreenshot(index: number): void {
    this.selectedIndex.set(index);
  }

  openZoom(): void {
    this.zoomOpen.set(true);
  }

  closeZoom(): void {
    this.zoomOpen.set(false);
  }

  getGroupLabel(groupId: string): string {
    const group = this.groups.find((g) => g.id === groupId);
    if (!group) return groupId;
    return this.translate.getCurrentLang() === 'ar' ? group.labelAr : group.labelEn;
  }

  prev(): void {
    const list = this.filteredScreenshots;
    this.selectedIndex.update((i) => (i > 0 ? i - 1 : list.length - 1));
  }

  next(): void {
    const list = this.filteredScreenshots;
    this.selectedIndex.update((i) => (i < list.length - 1 ? i + 1 : 0));
  }
}
