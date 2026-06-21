import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
import { SeoService } from '../../core/services/seo.service';
import { loadProjects } from '../../store/actions/projects.actions';
import { selectProjectStats } from '../../store/selectors/projects.selectors';
import { FEATURED_PROJECTS, SOCIAL_LINKS } from '../../data/portfolio.data';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TranslatePipe, AsyncPipe, ScrollRevealDirective, ProjectCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly seo = inject(SeoService);

  readonly stats$ = this.store.select(selectProjectStats);
  readonly realEstateProject = FEATURED_PROJECTS[0];
  readonly otherFeatured: Project[] = FEATURED_PROJECTS.filter((p) => p.featured).slice(1);
  readonly whatsappLink = SOCIAL_LINKS.whatsapp;

  ngOnInit(): void {
    this.seo.updatePageMeta('HOME');
    this.store.dispatch(loadProjects());
  }
}
