"use client";

import { useCallback, useEffect, useEffectEvent, useState } from "react";
import { errorMessage } from "@/lib/api";

interface State<T> {
  key: string;
  data?: T;
  error?: string;
}

/**
 * Charge des données au montage puis à chaque changement de `key` (null = ne rien charger).
 * `reload()` relance l'appel en gardant les données affichées pendant le rechargement.
 */
export const useApi = <T>(key: string | null, load: () => Promise<T>) => {
  const [state, setState] = useState<State<T> | null>(null);
  const [version, setVersion] = useState(0);
  const fetchData = useEffectEvent(load);
  const requestKey = key === null ? null : `${key}#${version}`;

  useEffect(() => {
    if (requestKey === null) return;
    let active = true;
    fetchData().then(
      (data) => active && setState({ key: requestKey, data }),
      (error) => active && setState({ key: requestKey, error: errorMessage(error) }),
    );
    return () => {
      active = false;
    };
  }, [requestKey]);

  const sameResource = key !== null && state?.key.startsWith(`${key}#`);
  const settled = state?.key === requestKey;
  return {
    data: sameResource ? state?.data : undefined,
    error: settled ? state?.error : undefined,
    loading: requestKey !== null && !settled,
    reload: useCallback(() => setVersion((value) => value + 1), []),
  };
};
