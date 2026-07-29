import { describe, it, expect } from 'vitest';
import { configReducer } from '../state/reducer';
import { initialState } from '../state/initialState';

describe('configReducer', () => {
  it('returns initial state by default', () => {
    expect(configReducer(undefined, { type: 'RESET_FORM' })).toEqual(initialState);
  });

  it('handles SET_FORM_DATA', () => {
    const next = configReducer(initialState, {
      type: 'SET_FORM_DATA',
      payload: { field: 'productType', value: 'laptop' },
    });

    expect(next.formData.productType).toBe('laptop');
    expect(next.currentStep).toBe(initialState.currentStep);
  });

  it('handles NEXT_STEP', () => {
    const next = configReducer(initialState, { type: 'NEXT_STEP' });
    expect(next.currentStep).toBe(1);
  });

  it('handles PREVIOUS_STEP', () => {
    const state = { ...initialState, currentStep: 2 };
    const next = configReducer(state, { type: 'PREVIOUS_STEP' });
    expect(next.currentStep).toBe(1);
  });

  it('handles SET_VALIDATION_ERRORS', () => {
    const next = configReducer(initialState, {
      type: 'SET_VALIDATION_ERRORS',
      payload: { productType: 'Required' },
    });

    expect(next.validationErrors.productType).toBe('Required');
  });

  it('handles START_SUBMISSION', () => {
    const next = configReducer(initialState, { type: 'START_SUBMISSION' });
    expect(next.isSubmitting).toBe(true);
    expect(next.submissionError).toBe(null);
  });

  it('handles SUBMISSION_SUCCESS', () => {
    const state = { ...initialState, isSubmitting: true, submissionError: 'x' };
    const next = configReducer(state, { type: 'SUBMISSION_SUCCESS' });
    expect(next.isSubmitting).toBe(false);
    expect(next.submissionError).toBe(null);
  });

  it('handles SUBMISSION_FAILURE', () => {
    const next = configReducer(initialState, {
      type: 'SUBMISSION_FAILURE',
      payload: 'Failed',
    });

    expect(next.isSubmitting).toBe(false);
    expect(next.submissionError).toBe('Failed');
  });

  it('handles HYDRATE_STATE', () => {
    const next = configReducer(initialState, {
      type: 'HYDRATE_STATE',
      payload: {
        currentStep: 2,
        formData: { productType: 'desktop' },
      },
    });

    expect(next.currentStep).toBe(2);
    expect(next.formData.productType).toBe('desktop');
  });

  it('handles RESET_FORM', () => {
    const mutated = { ...initialState, currentStep: 3 };
    const next = configReducer(mutated, { type: 'RESET_FORM' });
    expect(next).toEqual(initialState);
  });
});