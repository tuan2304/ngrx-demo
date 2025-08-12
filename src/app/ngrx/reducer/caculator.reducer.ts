import {createReducer, on} from '@ngrx/store'
import * as CalculatorActions from '../actions/caculator.action'

export interface SomeNumber {
  currentNumber: string;
  previousNumber: string;
  operator: string;
  result: string;
}

export const initialState: SomeNumber = {
  currentNumber: '0',
  previousNumber: '0',
  operator: '',
  result: '',
};

export const caculatorReducer = createReducer(
  initialState,

  on(CalculatorActions.enterNumber, (state, {number}) => {
    let currentNumber;
    if (state.currentNumber == '0') {
      currentNumber = number;
    } else {
      currentNumber = state.currentNumber + number;
    }
    return {
      ...state,
      currentNumber,
    };
  }),

  on(CalculatorActions.setOperator, (state, {operator}) => {
    let result = 0;
    if (operator == '=') {
      switch (state.operator) {
        case '+':
          result = parseFloat(state.previousNumber) + parseFloat(state.currentNumber);
          break;
        case '-':
          result = parseFloat(state.previousNumber) - parseFloat(state.currentNumber);
          break;
        case '*':
          result = parseFloat(state.previousNumber) * parseFloat(state.currentNumber);
          break;
        case '/':
          result = parseFloat(state.previousNumber) / parseFloat(state.currentNumber);
          break;
      }
      return {
        ...state,
        currentNumber: result.toString(),
      };
    } else {
      return {
        ...state,
        previousNumber: state.currentNumber,
        currentNumber: '0',
        operator: operator,
      };
    }
  }),

  on(CalculatorActions.clear, () => initialState)
);
