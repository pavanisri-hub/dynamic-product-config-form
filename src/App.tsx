
import React from 'react';
import { useConfigContext } from './state/ConfigContext';
import {
  ProductTypeStep,
  ComponentConfigStep,
  CustomizationStep,
  ReviewAndSubmitStep,
} from './components/steps';
import { NavigationButtons } from './components/layout/NavigationButtons';
import { validateStep } from './utils/validationRules';
import { usePersistentConfig } from './hooks/usePersistentConfig';

const TOTAL_STEPS = 4;

const App: React.FC = () => {
  const { state, dispatch } = useConfigContext();
  usePersistentConfig();

  const { currentStep, validationErrors } = state;

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === TOTAL_STEPS - 1;

  const handleNext = () => {
    const errors = validateStep(state);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SET_VALIDATION_ERRORS', payload: errors });
      return;
    }

    dispatch({ type: 'SET_VALIDATION_ERRORS', payload: {} });

    if (!isLastStep) {
      dispatch({ type: 'NEXT_STEP' });
    } else {
      dispatch({ type: 'START_SUBMISSION' });
      // submission simulation will be added later
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      dispatch({ type: 'PREVIOUS_STEP' });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <ProductTypeStep />;
      case 1:
        return <ComponentConfigStep />;
      case 2:
        return <CustomizationStep />;
      case 3:
        return <ReviewAndSubmitStep />;
      default:
        return <ProductTypeStep />;
    }
  };

  const canGoNext = Object.keys(validationErrors).length === 0;

  return (
    <div className="app">
      {renderStep()}

      <NavigationButtons
        canGoBack={!isFirstStep}
        canGoNext={canGoNext}
        onPrevious={handlePrevious}
        onNext={handleNext}
        isFinalStep={isLastStep}
      />
    </div>
  );
};

export default App;