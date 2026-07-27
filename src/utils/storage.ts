
import type { ConfigState } from '../state/types';

const STORAGE_KEY = 'product-config-state';

export function saveConfigState(state: ConfigState): void {
  try {
    const toPersist = {
      currentStep: state.currentStep,
      formData: state.formData,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch (error) {
    console.error('Failed to save config state', error);
  }
}

export function loadConfigState(): Partial<ConfigState> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as {
      currentStep: number;
      formData: ConfigState['formData'];
    };

    return {
      currentStep: parsed.currentStep,
      formData: parsed.formData,
    };
  } catch (error) {
    console.error('Failed to load config state', error);
    return null;
  }
}

export function clearConfigState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear config state', error);
  }
}