// src/state/selectors.ts
import type { ConfigState } from './types';

export const selectCurrentStep = (state: ConfigState) => state.currentStep;
export const selectFormData = (state: ConfigState) => state.formData;
export const selectValidationErrors = (state: ConfigState) => state.validationErrors;
export const selectIsSubmitting = (state: ConfigState) => state.isSubmitting;
export const selectSubmissionError = (state: ConfigState) => state.submissionError;