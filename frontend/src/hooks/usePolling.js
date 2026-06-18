import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for interval-based data fetching with visibility awareness.
 * @param {() => Promise<*>} fetchFn - Async function to call on each poll
 * @param {number} [intervalMs=30000] - Polling interval in milliseconds
 * @param {boolean} [enabled=true] - Whether polling is active
 * @returns {{ data: *, loading: boolean, error: Error|null, refetch: () => Promise<void> }}
 */
export function usePolling(fetchFn, intervalMs = 30000, enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchFnRef = useRef(fetchFn);
  const intervalIdRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    fetchFnRef.current = fetchFn;
  }, [fetchFn]);

  const executeFetch = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchFnRef.current();
      if (mountedRef.current) {
        setData(result);
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const startPolling = useCallback(() => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
    }
    intervalIdRef.current = setInterval(() => {
      if (!document.hidden) {
        executeFetch();
      }
    }, intervalMs);
  }, [executeFetch, intervalMs]);

  const stopPolling = useCallback(() => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    if (!enabled) {
      stopPolling();
      return;
    }

    // Fetch immediately on mount / enable
    executeFetch();
    startPolling();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopPolling();
      } else {
        executeFetch();
        startPolling();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled, executeFetch, startPolling, stopPolling]);

  return { data, loading, error, refetch: executeFetch };
}
