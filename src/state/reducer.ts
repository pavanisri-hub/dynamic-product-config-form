import type { ConfigState } from './types';
import type { ConfigAction } from './actions';
import { initialState } from './initialState';

export function configReducer(
  state: ConfigState = initialState,
  action: ConfigAction,
): ConfigState {
  switch (action.type) {
    case 'SET_FORM_DATA': {
      const { field, value } = action.payload;
      return {
        ...state,
        formData: {
          ...state.formData,
          [field]: value,
        },
      };
    }

    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: state.currentStep + 1,
      };

    case 'PREVIOUS_STEP':
      return {
        ...state,
        currentStep: Math.max(0, state.currentStep - 1),
      };

    case 'SET_VALIDATION_ERRORS':
      return {
        ...state,
        validationErrors: action.payload,
      };

    case 'START_SUBMISSION':
      return {
        ...state,
        isSubmitting: true,
        submissionError: null,
      };

    case 'SUBMISSION_SUCCESS':
      return {
        ...state,
        isSubmitting: false,
        submissionError: null,
      };

    case 'SUBMISSION_FAILURE':
      return {
        ...state,
        isSubmitting: false,
        submissionError: action.payload,
      };

    case 'HYDRATE_STATE': {
      const { payload } = action;
      return {
        ...state,
        ...payload,
        formData: {
          ...state.formData,
          ...(payload.formData ?? {}),
        },
      };
    }

    case 'RESET_FORM':
      return initialState;

    default:
      return state;
  }
}