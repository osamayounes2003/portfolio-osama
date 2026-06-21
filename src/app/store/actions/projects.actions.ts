import { createAction, props } from '@ngrx/store';
import { Project } from '../../models/project.interface';

export const loadProjects = createAction('[Projects] Load Projects');
export const loadProjectsSuccess = createAction(
  '[Projects] Load Projects Success',
  props<{ projects: Project[] }>(),
);
export const loadProjectsFailure = createAction(
  '[Projects] Load Projects Failure',
  props<{ error: string }>(),
);

export const setFilter = createAction(
  '[Projects] Set Filter',
  props<{ language: string; status: string; search: string }>(),
);

export const selectProject = createAction(
  '[Projects] Select Project',
  props<{ projectId: string }>(),
);
