import { useState, useCallback, useRef, useEffect } from 'react';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>(endpoint: string, options: RequestInit = {}) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  // Cancel previous request when endpoint changes
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [endpoint]);

  const execute = useCallback(async (body?: any) => {
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(endpoint, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: abortControllerRef.current?.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setState({ data, loading: false, error: null });
      return data;
    } catch (error: any) {
      if (error.name === 'AbortError') {
        return null;
      }
      setState({ data: null, loading: false, error: error.message });
      throw error;
    }
  }, [endpoint, options]);

  return { ...state, execute };
}

export const useAiAnalyze = (transactions: any[], balance: number) => {
  return useApi('/api/v1/ai/analyze', {
    method: 'POST',
  });
};