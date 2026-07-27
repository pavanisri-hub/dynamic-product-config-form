import React from 'react';
import { StepWrapper } from '../layout/StepWrapper';
import { Checkbox } from '../common/Checkbox';
import { TextInput } from '../common/TextInput';
import { ErrorMessage } from '../common/ErrorMessage';
import { useConfigContext } from '../../state/ConfigContext';

export const CustomizationStep: React.FC = () => {
  const { state } = useConfigContext();
  const { formData, validationErrors } = state;

  const showEngravingText = Boolean(formData.engravingText) || false;
  const warrantyError = validationErrors.warranty;
  const engravingError = validationErrors.engravingText;

  return (
    <StepWrapper title="Step 3: Customize Options">
      <Checkbox name="warranty" label="Add extended warranty" />
      <ErrorMessage message={warrantyError} />

      <Checkbox name="engravingText" label="Add engraving" />
      {/* Note: we’ll adjust engraving to use a dedicated flag later if you prefer */}

      {formData.warranty && (
        <p>Your device will include extended warranty coverage.</p>
      )}

      {showEngravingText && (
        <>
          <TextInput
            name="engravingText"
            label="Engraving text"
            placeholder="Enter engraving text"
          />
          <ErrorMessage message={engravingError} />
        </>
      )}
    </StepWrapper>
  );
};