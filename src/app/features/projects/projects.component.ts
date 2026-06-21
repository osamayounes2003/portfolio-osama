import { Component, inject, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
import { SeoService } from '../../core/services/seo.service';
import { loadProjects, setFilter } from '../../store/actions/projects.actions';
import {
  selectFilteredProjects,
  selectAvailableLanguages,
  selectProjectsLoading,
} from '../../store/selectors/projects.selectors';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    TranslatePipe,
    AsyncPipe,
    FormsModule,
    InfiniteScrollDirective,
    ScrollRevealDirective,
    ProjectCardComponent,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly seo = inject(SeoService);

  readonly projects$ = this.store.select(selectFilteredProjects);
  readonly languages$ = this.store.select(selectAvailableLanguages);
  readonly loading$ = this.store.select(selectProjectsLoading);

  readonly displayedCount = signal(6);
  searchQuery = '';
  selectedLanguage = 'all';
  selectedStatus = 'all';

  readonly statusOptions = [
    { value: 'all', label: 'PROJECTS.FILTER.ALL_STATUS' },
    { value: 'completed', label: 'PROJECTS.FILTER.COMPLETED' },
    { value: 'in-progress', label: 'PROJECTS.FILTER.IN_PROGRESS' },
  ];

  ngOnInit(): void {
    this.seo.updatePageMeta('PROJECTS');
    this.store.dispatch(loadProjects());
  }

  applyFilters(): void {
    this.store.dispatch(
      setFilter({
        language: this.selectedLanguage,
        status: this.selectedStatus,
        search: this.searchQuery,
      }),
    );
    this.displayedCount.set(6);
  }

  onScroll(): void {
    this.displayedCount.update((c) => c + 6);
  }
}
