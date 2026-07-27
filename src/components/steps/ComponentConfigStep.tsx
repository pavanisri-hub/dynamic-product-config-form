import React from 'react';
import { StepWrapper } from '../layout/StepWrapper';
import { TextInput } from '../common/TextInput';
import { ErrorMessage } from '../common/ErrorMessage';
import { useConfigContext } from '../../state/ConfigContext';

export const ComponentConfigStep: React.FC = () => {
  const { state } = useConfigContext();
  const errors = state.validationErrors;

  return (
    <StepWrapper title="Step 2: Configure Components">
      <TextInput
        name="cpu"
        label="CPU"
        placeholder="e.g. Intel i7"
        required
      />
      <ErrorMessage message={errors.cpu} />

      <TextInput
        name="ram"
        label="RAM"
        placeholder="e.g. 16 GB"
        required
      />
      <ErrorMessage message={errors.ram} />

      <TextInput
        name="storage"
        label="Storage"
        placeholder="e.g. 512 GB SSD"
        required
      />
      <ErrorMessage message={errors.storage} />

      <TextInput
        name="gpu"
        label="GPU"
        placeholder="e.g. NVIDIA RTX 4060"
      />
      <ErrorMessage message={errors.gpu} />
    </StepWrapper>
  );
};