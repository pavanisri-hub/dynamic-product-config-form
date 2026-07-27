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
  };

  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        <input
          type="number"
          name={name}
          value={value ?? ''}
          min={min}
          max={max}
          required={required}
          onChange={handleChange}
        />
      </label>
    </div>
  );
};