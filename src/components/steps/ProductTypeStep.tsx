import React from 'react';
import { StepWrapper } from '../layout/StepWrapper';
import { RadioGroup } from '../common/RadioGroup';
import { ErrorMessage } from '../common/ErrorMessage';
import { useConfigContext } from '../../state/ConfigContext';

const productTypeOptions = [
  { label: 'Laptop', value: 'laptop' },
  { label: 'Desktop', value: 'desktop' },
  { label: 'Workstation', value: 'workstation' },
];

export const ProductTypeStep: React.FC = () => {
  const { state } = useConfigContext();
  const error = state.validationErrors['productType'];

  return (
    <StepWrapper title="Step 1: Choose Product Type">
      <RadioGroup
        name="productType"
        label="Select a product type"
        options={productTypeOptions}
        required
      />
      <ErrorMessage message={error} />
    </StepWrapper>
  );
};