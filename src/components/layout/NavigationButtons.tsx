// src/components/layout/NavigationButtons.tsx
import React from 'react';

type NavigationButtonsProps = {
  canGoBack: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  isFinalStep?: boolean;
};

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  canGoBack,
  canGoNext,
  onPrevious,
  onNext,
  isFinalStep = false,
}) => {
  return (
    <div className="navigation-buttons">
      <button
        type="button"
        onClick={onPrevious}
        disabled={!canGoBack}
      >
        Previous
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!canGoNext}
      >
        {isFinalStep ? 'Submit' : 'Next'}
      </button>
    </div>
  );
};