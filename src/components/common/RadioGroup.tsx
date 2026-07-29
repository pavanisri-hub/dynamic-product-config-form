import React from 'react';
import { useConfigContext } from '../../state/ConfigContext';
import type { FormData } from '../../state/types';

type Option = {
  label: string;
  value: string;
};

type RadioGroupProps = {
  name: keyof FormData;
  label: string;
  options: Option[];
  required?: boolean;
};

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  label,
  options,
  required = false,
}) => {
  const { state, dispatch } = useConfigContext();
  const selected = state.formData[name] as string | null;
  const error = state.validationErrors[String(name)];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_FORM_DATA',
      payload: { field: name, value: event.target.value },
    });

    if (error) {
      const nextErrors = { ...state.validationErrors };
      delete nextErrors[String(name)];
      dispatch({ type: 'SET_VALIDATION_ERRORS', payload: nextErrors });
    }
  };

  return (
    <fieldset className="form-field">
      <legend>{label}</legend>
      {options.map((opt) => (
        <label key={opt.value}>
          <input
            type="radio"
            name={String(name)}
            value={opt.value}
            checked={selected === opt.value}
            required={required}
            onChange={handleChange}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </fieldset>
  );
};