import React from 'react';

type StepperProps = {
  currentStep: number;
  steps: string[];
};

export const Stepper: React.FC<StepperProps> = ({ currentStep, steps }) => {
  return (
    <nav aria-label="Progress">
      <ol className="stepper">
        {steps.map((step, index) => {
          const isActive = index === currentStep;

          return (
            <li
              key={step}
              aria-current={isActive ? 'step' : undefined}
              className={isActive ? 'stepper-item active' : 'stepper-item'}
            >
              <span>{index + 1}. {step}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};