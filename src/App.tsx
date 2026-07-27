// src/App.tsx
import React from 'react';
import { useConfigContext } from './state/ConfigContext';
import {
  ProductTypeStep,
  ComponentConfigStep,
  CustomizationStep,
  ReviewAndSubmitStep,
} from './components/steps'; // we'll define an index file next
import { NavigationButtons } from './components/layout/NavigationButtons';

const TOTAL_STEPS = 4;

const App: React.FC = () => {
  const { state, dispatch } = useConfigContext();
  const { currentStep } = state;

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === TOTAL_STEPS - 1;

  const handleNext = () => {
    if (!isLastStep) {
      dispatch({ type: 'NEXT_STEP' });
    } else {
      // for now, we just log; later this triggers submission logic
      dispatch({ type: 'START_SUBMISSION' });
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

  return (
    <div className="app">
      {renderStep()}

      <NavigationButtons
        canGoBack={!isFirstStep}
        canGoNext={true} // placeholder, will be driven by validation later
        onPrevious={handlePrevious}
        onNext={handleNext}
        isFinalStep={isLastStep}
      />
    </div>
  );
};

export default App;