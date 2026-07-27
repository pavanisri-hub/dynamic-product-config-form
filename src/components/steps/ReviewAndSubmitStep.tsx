import React from 'react';
import { StepWrapper } from '../layout/StepWrapper';
import { useConfigContext } from '../../state/ConfigContext';

export const ReviewAndSubmitStep: React.FC = () => {
  const { state } = useConfigContext();
  const { formData, submissionError, isSubmitting } = state;

  return (
    <StepWrapper title="Step 4: Review & Submit">
      <div className="summary">
        <h2>Product Type</h2>
        <p>{formData.productType ?? 'Not selected'}</p>

        <h2>Components</h2>
        <p>CPU: {formData.cpu ?? 'Not set'}</p>
        <p>RAM: {formData.ram ?? 'Not set'}</p>
        <p>Storage: {formData.storage ?? 'Not set'}</p>
        <p>GPU: {formData.gpu ?? 'Not set'}</p>

        <h2>Customization</h2>
        <p>Warranty: {formData.warranty ? 'Yes' : 'No'}</p>
        <p>
          Engraving:{' '}
          {formData.engravingText ? formData.engravingText : 'No engraving'}
        </p>
      </div>

               {isSubmitting && (
        <p className="loading" role="status" aria-live="polite">
          Submitting configuration, please wait...
        </p>
      )}

      {!isSubmitting && !submissionError && (
        <p className="success-message" role="status" aria-live="polite">
          Configuration submitted successfully.
        </p>
      )}

      {submissionError && (
        <p role="alert" className="error-message">
          {submissionError}
        </p>
      )}
    </StepWrapper>
  );
};