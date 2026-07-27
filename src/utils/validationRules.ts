import type { ConfigState } from '../state/types';

export function validateStep(state: ConfigState): Record<string, string> {
  const errors: Record<string, string> = {};

  switch (state.currentStep) {
    case 0: {
      if (!state.formData.productType) {
        errors.productType = 'Please select a product type.';
      }
      break;
    }

    // TODO: add cases for other steps (1, 2, 3)
    default:
      break;
  }

  return errors;
}