import {createAction, props} from '@ngrx/store';

export const enterNumber = createAction(
  '[Calculator] Enter Number',
  props<{ number: string }>()
);

export const setOperator = createAction(
  '[Calculator] Set Operator',
  props<{ operator: string }>()
);

export const clear = createAction('[Calculator] Clear');
