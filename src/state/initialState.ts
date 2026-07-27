import type { ConfigState } from './types';

export const initialState: ConfigState = {
  currentStep: 0,
  formData: {
    productType: null,
    cpu: null,
    ram: null,
    storage: null,
    gpu: null,
    warranty: false,
    engravingText: '',
  },
  validationErrors: {},
  isSubmitting: false,
  submissionError: null,
};