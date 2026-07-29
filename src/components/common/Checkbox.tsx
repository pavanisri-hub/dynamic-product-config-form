import React from 'react';
import { useConfigContext } from '../../state/ConfigContext';
import type { FormData } from '../../state/types';

type CheckboxProps = {
  name: keyof FormData;
  label: string;
};

export const Checkbox: React.FC<CheckboxProps> = ({ name, label }) => {
  const { state, dispatch } = useConfigContext();
  const checked = state.formData[name] as boolean;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_FORM_DATA',
      payload: { field: name, value: event.target.checked },
    });
  };

  return (
    <div className="form-field">
      <label>
        <input
          type="checkbox"
          name={String(name)}
          checked={checked}
          onChange={handleChange}
        />
        <span>{label}</span>
      </label>
    </div>
  );
};