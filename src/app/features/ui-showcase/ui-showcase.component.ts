import { Component, inject, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { UiGalleryComponent } from '../../shared/components/ui-gallery/ui-gallery.component';
import { SeoService } from '../../core/services/seo.service';
import { FEATURED_PROJECTS } from '../../data/portfolio.data';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-ui-showcase',
  standalone: true,
  imports: [TranslatePipe, ScrollRevealDirective, UiGalleryComponent],
  templateUrl: './ui-showcase.component.html',
  styleUrl: './ui-showcase.component.scss',
})
export class UiShowcaseComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);

  project: Project = FEATURED_PROJECTS[0];

  ngOnInit(): void {
    this.seo.updatePageMeta('SHOWCASE');
    const id = this.route.snapshot.queryParamMap.get('project');
    if (id) {
      const found = FEATURED_PROJECTS.find((p) => p.id === id && p.screenshots.length);
      if (found) this.project = found;
    }
  }
}
