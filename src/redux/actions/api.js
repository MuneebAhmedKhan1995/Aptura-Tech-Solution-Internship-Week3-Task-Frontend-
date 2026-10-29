export const API_BASE = 'https://aptura-tech-solution-internship.vercel.app/api';

export const apiFetch = (url, options = {}, getState) => {
  const token = getState?.()?.auth?.token;
  const headers = new Headers(options.headers || {});

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return fetch(url, {
    ...options,
    credentials: options.credentials || 'include',
    headers
  });
};