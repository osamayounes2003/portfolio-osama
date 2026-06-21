import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { AsyncPipe, DatePipe } from '@angular/common';
import { switchMap, map, tap } from 'rxjs';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SeoService } from '../../core/services/seo.service';
import { loadProjects } from '../../store/actions/projects.actions';
import { selectProjectById } from '../../store/selectors/projects.selectors';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [RouterLink, TranslatePipe, AsyncPipe, DatePipe, ScrollRevealDirective],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss',
})
export class ProjectDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  private readonly seo = inject(SeoService);

  readonly activeSlide = signal(0);

  readonly project$ = this.route.paramMap.pipe(
    switchMap((params) => {
      const id = params.get('id') ?? '';
      return this.store.select(selectProjectById(id));
    }),
    tap((project) => {
      if (project) {
        this.seo.updatePageMeta('PROJECT_DETAIL');
      }
    }),
  );

  ngOnInit(): void {
    this.store.dispatch(loadProjects());
  }

  nextSlide(project: Project): void {
    const max = project.screenshots.length - 1;
    this.activeSlide.update((i) => (i < max ? i + 1 : 0));
  }

  prevSlide(project: Project): void {
    const max = project.screenshots.length - 1;
    this.activeSlide.update((i) => (i > 0 ? i - 1 : max));
  }

  goToSlide(index: number): void {
    this.activeSlide.set(index);
  }
}
