// src/state/types.ts
export type FormData = {
  productType: string | null;
  cpu: string | null;
  ram: string | null;
  storage: string | null;
  gpu: string | null;
  warranty: boolean;
  engravingText: string;
};

export type ValidationErrors = Record<string, string>;

export type ConfigState = {
  currentStep: number;
  formData: FormData;
  validationErrors: ValidationErrors;
  isSubmitting: boolean;
  submissionError: string | null;
};