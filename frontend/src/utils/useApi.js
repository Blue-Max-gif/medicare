import { useCallback, useEffect, useState } from "react";
import { api } from "../api.js";

// Loads data from the backend. Call reload() after saving.
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    api(path)
      .then(data => !cancelled && setState({ data, error: "", loading: false }))
      .catch(err => !cancelled && setState(previous => ({ ...previous, error: err.message, loading: false })));
    return () => { cancelled = true; };
  }, [path, version]);

  const reload = useCallback(() => setVersion(number => number + 1), []);
  return { ...state, reload };
}
