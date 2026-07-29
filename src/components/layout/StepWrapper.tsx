import React, { useEffect, useRef } from 'react';

type StepWrapperProps = {
  title: string;
  children: React.ReactNode;
};

export const StepWrapper: React.FC<StepWrapperProps> = ({ title, children }) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className="step-wrapper" aria-labelledby="step-heading">
      <header className="step-header">
        <h1 id="step-heading" tabIndex={-1} ref={headingRef}>
          {title}
        </h1>
      </header>
      <div className="step-content">{children}</div>
    </section>
  );
};