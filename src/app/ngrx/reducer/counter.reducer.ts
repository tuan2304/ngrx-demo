import {createReducer, on} from '@ngrx/store';
import * as CounterActions from '../actions/counter.action'

export const initialState = 0;

export const counterReducer = createReducer(
  initialState,
  on(CounterActions.increment, (state) => state + 1),
  on(CounterActions.decrement, (state) => {
    if (state <= 0) {
      return 0; // Prevent going below zero
    } else {
      return state - 1;
    }
  }),
  on(CounterActions.reset, () => initialState),
);
