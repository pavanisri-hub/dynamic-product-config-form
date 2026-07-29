import React from 'react';
import { useConfigContext } from '../../state/ConfigContext';
import type { FormData } from '../../state/types';

type TextInputProps = {
  name: keyof FormData;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
};

export const TextInput: React.FC<TextInputProps> = ({
  name,
  label,
  placeholder,
  required = false,
  error,
}) => {
  const { state, dispatch } = useConfigContext();
  const value = state.formData[name] as string;

  const inputId = `field-${String(name)}`;
  const errorId = `${inputId}-error`;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_FORM_DATA',
      payload: { field: name, value: event.target.value },
    });

    if (state.validationErrors[String(name)]) {
      const nextErrors = { ...state.validationErrors };
      delete nextErrors[String(name)];
      dispatch({ type: 'SET_VALIDATION_ERRORS', payload: nextErrors });
    }
  };

  return (
    <div className="form-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        type="text"
        name={String(name)}
        value={value ?? ''}
        placeholder={placeholder}
        required={required}
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} className="error-message" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
};