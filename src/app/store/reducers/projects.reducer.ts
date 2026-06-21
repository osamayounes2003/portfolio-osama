import { createReducer, on } from '@ngrx/store';
import { Project } from '../../models/project.interface';
import * as ProjectsActions from '../actions/projects.actions';

export interface ProjectsState {
  projects: Project[];
  loading: boolean;
  error: string | null;
  filter: { language: string; status: string; search: string };
  selectedProjectId: string | null;
}

export const initialState: ProjectsState = {
  projects: [],
  loading: false,
  error: null,
  filter: { language: 'all', status: 'all', search: '' },
  selectedProjectId: null,
};

export const projectsReducer = createReducer(
  initialState,
  on(ProjectsActions.loadProjects, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ProjectsActions.loadProjectsSuccess, (state, { projects }) => ({
    ...state,
    projects,
    loading: false,
  })),
  on(ProjectsActions.loadProjectsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(ProjectsActions.setFilter, (state, filter) => ({
    ...state,
    filter,
  })),
  on(ProjectsActions.selectProject, (state, { projectId }) => ({
    ...state,
    selectedProjectId: projectId,
  })),
);
