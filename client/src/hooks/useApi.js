import { useEffect, useState } from 'react';

const cache = new Map();

export async function apiRequest(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...options.headers },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.error || `Request failed (${response.status})`);
    error.status = response.status;
    error.fields = body.fields;
    throw error;
  }
  return body;
}

export function useApi(path) {
  const [state, setState] = useState(() => ({
    data: cache.get(path) ?? null,
    error: null,
    loading: !cache.has(path),
  }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache.has(path) && attempt === 0) {
      setState({ data: cache.get(path), error: null, loading: false });
      return;
    }
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));
    apiRequest(path, { signal: controller.signal })
      .then((data) => {
        cache.set(path, data);
        setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, error, loading: false });
      });
    return () => controller.abort();
  }, [path, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
