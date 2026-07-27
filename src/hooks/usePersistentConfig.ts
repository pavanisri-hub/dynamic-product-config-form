
import { useEffect } from 'react';
import { useConfigContext } from '../state/ConfigContext';
import { saveConfigState, loadConfigState } from '../utils/storage';

export function usePersistentConfig() {
  const { state, dispatch } = useConfigContext();

  // Hydrate from localStorage on mount
  useEffect(() => {
    const loaded = loadConfigState();
    if (loaded) {
      dispatch({ type: 'HYDRATE_STATE', payload: loaded });
    }
  }, [dispatch]);

  // Persist on every state change
  useEffect(() => {
    saveConfigState(state);
  }, [state]);
}