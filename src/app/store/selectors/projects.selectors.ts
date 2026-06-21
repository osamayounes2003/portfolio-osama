import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProjectsState } from '../reducers/projects.reducer';

export const selectProjectsState = createFeatureSelector<ProjectsState>('projects');

export const selectAllProjects = createSelector(
  selectProjectsState,
  (state) => state.projects,
);

export const selectProjectsLoading = createSelector(
  selectProjectsState,
  (state) => state.loading,
);

export const selectProjectsError = createSelector(
  selectProjectsState,
  (state) => state.error,
);

export const selectProjectFilter = createSelector(
  selectProjectsState,
  (state) => state.filter,
);

export const selectFilteredProjects = createSelector(
  selectAllProjects,
  selectProjectFilter,
  (projects, filter) => {
    return projects.filter((project) => {
      const matchLanguage =
        filter.language === 'all' || project.language === filter.language;
      const matchStatus = filter.status === 'all' || project.status === filter.status;
      const searchLower = filter.search.toLowerCase();
      const matchSearch =
        !filter.search ||
        project.name.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchLower));
      return matchLanguage && matchStatus && matchSearch;
    });
  },
);

export const selectFeaturedProjects = createSelector(selectAllProjects, (projects) =>
  projects.filter((p) => p.featured),
);

export const selectProjectStats = createSelector(selectAllProjects, (projects) => ({
  totalProjects: projects.length,
  totalStars: projects.reduce((sum, p) => sum + (p.stars ?? 0), 0),
  totalForks: projects.reduce((sum, p) => sum + (p.forks ?? 0), 0),
}));

export const selectProjectById = (id: string) =>
  createSelector(selectAllProjects, (projects) => projects.find((p) => p.id === id));

export const selectAvailableLanguages = createSelector(selectAllProjects, (projects) => {
  const langs = new Set(projects.map((p) => p.language));
  return Array.from(langs).sort();
});
