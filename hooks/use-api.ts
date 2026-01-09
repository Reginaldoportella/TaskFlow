'use client';

import { useCallback, useMemo } from 'react';

export function useApi() {
  const getHeaders = useCallback(() => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }, []);

  const handleResponse = async (response: Response) => {
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      throw new Error(data.error || 'Erro na requisição');
    }

    return data;
  };

  const get = useCallback(
    async (url: string) => {
      const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders(),
      });
      return handleResponse(response);
    },
    [getHeaders]
  );

  const post = useCallback(
    async (url: string, body: unknown) => {
      const response = await fetch(url, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(body),
      });
      return handleResponse(response);
    },
    [getHeaders]
  );

  const patch = useCallback(
    async (url: string, body: unknown) => {
      const response = await fetch(url, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify(body),
      });
      return handleResponse(response);
    },
    [getHeaders]
  );

  const del = useCallback(
    async (url: string) => {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return handleResponse(response);
    },
    [getHeaders]
  );

  return useMemo(
    () => ({ get, post, patch, del }),
    [get, post, patch, del]
  );
}
