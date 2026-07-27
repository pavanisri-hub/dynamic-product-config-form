// src/state/ConfigContext.tsx
import React, { createContext, useContext, useReducer } from 'react';
import type { ConfigState } from './types';
import type { ConfigAction } from './actions';
import { initialState } from './initialState';
import { configReducer } from './reducer';

type ConfigContextValue = {
  state: ConfigState;
  dispatch: React.Dispatch<ConfigAction>;
};

const ConfigContext = createContext<ConfigContextValue | undefined>(undefined);

export const ConfigContextProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(configReducer, initialState);

  return (
    <ConfigContext.Provider value={{ state, dispatch }}>
      {children}
    </ConfigContext.Provider>
  );
};

export function useConfigContext(): ConfigContextValue {
  const ctx = useContext(ConfigContext);
  if (!ctx) {
    throw new Error('useConfigContext must be used within ConfigContextProvider');
  }
  return ctx;
}