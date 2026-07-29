import { describe, it, expect } from 'vitest';
import { validateStep } from '../utils/validationRules';
import { initialState } from '../state/initialState';

describe('validateStep', () => {
  it('requires productType on step 0', () => {
    const errors = validateStep(initialState);
    expect(errors.productType).toBe('Please select a product type.');
  });

  it('requires cpu, ram, storage on step 1', () => {
    const state = { ...initialState, currentStep: 1 };
    const errors = validateStep(state);
    expect(errors.cpu).toBeDefined();
    expect(errors.ram).toBeDefined();
    expect(errors.storage).toBeDefined();
  });

  it('allows empty step 3 validation', () => {
    const state = { ...initialState, currentStep: 3 };
    const errors = validateStep(state);
    expect(Object.keys(errors)).toHaveLength(0);
  });
});