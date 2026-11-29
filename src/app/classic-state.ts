import { createAction, createReducer, on } from '@ngrx/store';
export const incrementArchitecture = createAction('[Architecture lesson] Increment');
export const architectureReducer = createReducer(
  0,
  on(incrementArchitecture, (state) => state + 1),
);
