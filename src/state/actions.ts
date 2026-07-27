
import type { ConfigState, FormData, ValidationErrors } from './types';

export type ConfigAction =
  | {
      type: 'SET_FORM_DATA';
      payload: { field: keyof FormData; value: FormData[keyof FormData] };
    }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'SET_VALIDATION_ERRORS'; payload: ValidationErrors }
  | { type: 'START_SUBMISSION' }
  | { type: 'SUBMISSION_SUCCESS' }
  | { type: 'SUBMISSION_FAILURE'; payload: string }
  | { type: 'RESET_FORM' }
  | { type: 'HYDRATE_STATE'; payload: Partial<ConfigState> };