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

    case 1: {
      if (!state.formData.cpu) {
        errors.cpu = 'Please enter a CPU configuration.';
      }
      if (!state.formData.ram) {
        errors.ram = 'Please enter a RAM configuration.';
      }
      if (!state.formData.storage) {
        errors.storage = 'Please enter a storage configuration.';
      }
      // gpu optional
      break;
    }

    case 2: {
      // Example: if warranty is required to be explicitly chosen (true/false)
      // or if engraving text must be provided when engraving is enabled.
      if (state.formData.engravingText && state.formData.engravingText.length > 50) {
        errors.engravingText = 'Engraving text must be 50 characters or fewer.';
      }
      break;
    }

    case 3: {
      // For review step, usually no extra validation; data should already be valid.
      break;
    }

    default:
      break;
  }

  return errors;
}