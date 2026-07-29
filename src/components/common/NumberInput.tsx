import React from 'react';
import { useConfigContext } from '../../state/ConfigContext';
import type { FormData } from '../../state/types';

type NumberInputProps = {
  name: keyof FormData;
  label: string;
  min?: number;
  max?: number;
  required?: boolean;
};

export const NumberInput: React.FC<NumberInputProps> = ({
  name,
  label,
  min,
  max,
  required = false,
}) => {
  const { state, dispatch } = useConfigContext();
  const value = state.formData[name] as string | null;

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
      <label htmlFor={`field-${String(name)}`}>{label}</label>
      <input
        id={`field-${String(name)}`}
        type="number"
        name={String(name)}
        value={value ?? ''}
        min={min}
        max={max}
        required={required}
        onChange={handleChange}
      />
    </div>
  );
};