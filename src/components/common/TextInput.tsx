import React from 'react';
import { useConfigContext } from '../../state/ConfigContext';
import type { FormData } from '../../state/types';

type TextInputProps = {
  name: keyof FormData;
  label: string;
  placeholder?: string;
  required?: boolean;
};

export const TextInput: React.FC<TextInputProps> = ({
  name,
  label,
  placeholder,
  required = false,
}) => {
  const { state, dispatch } = useConfigContext();
  const value = state.formData[name] as string;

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
          type="text"
          name={name}
          value={value ?? ''}
          placeholder={placeholder}
          required={required}
          onChange={handleChange}
        />
      </label>
    </div>
  );
};