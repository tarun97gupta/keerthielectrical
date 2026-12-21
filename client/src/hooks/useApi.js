import { useEffect, useState } from 'react';

const cache = new Map();
const inflight = new Map();

function load(path) {
  if (!inflight.has(path)) {
    const request = apiRequest(path)
      .then((data) => {
        cache.set(path, data);
        return data;
      })
      .finally(() => inflight.delete(path));
    inflight.set(path, request);
  }
  return inflight.get(path);
}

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
    let active = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    load(path)
      .then((data) => {
        if (active) setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (active) setState({ data: null, error, loading: false });
      });
    return () => {
      active = false;
    };
  }, [path, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
