// src/state/initialState.ts
export const initialState = {
  currentStep: 0,
  formData: {
    productType: null as string | null,
    cpu: null as string | null,
    ram: null as string | null,
    storage: null as string | null,
    gpu: null as string | null,
    warranty: false,
    engravingText: '',
  },
  validationErrors: {} as Record<string, string>,
  isSubmitting: false,
  submissionError: null as string | null,
};