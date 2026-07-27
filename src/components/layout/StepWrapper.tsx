// src/components/layout/StepWrapper.tsx
import React from 'react';

type StepWrapperProps = {
  title: string;
  children: React.ReactNode;
};

export const StepWrapper: React.FC<StepWrapperProps> = ({ title, children }) => {
  return (
    <section className="step-wrapper">
      <header className="step-header">
        <h1>{title}</h1>
      </header>
      <div className="step-content">{children}</div>
    </section>
  );
};