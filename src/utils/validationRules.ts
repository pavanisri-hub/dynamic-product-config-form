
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
      break;
    }

    case 2: {
      if (state.formData.engravingText && state.formData.engravingText.length > 50) {
        errors.engravingText = 'Engraving text must be 50 characters or fewer.';
      }
      break;
    }

    case 3: {
      // review step, typically no new validation
      break;
    }

    default:
      break;
  }

  return errors;
}