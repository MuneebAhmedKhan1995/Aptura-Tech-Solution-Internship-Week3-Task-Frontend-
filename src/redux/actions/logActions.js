import { API_BASE, apiFetch } from './api';

export const getActivityLogs = (params = {}) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'logs/fetchRequest' });
    
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE}/logs${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiFetch(url, {
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch activity logs');
    }

    dispatch({ type: 'logs/fetchSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'logs/fetchFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const clearLogs = (olderThan) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'logs/clearRequest' });
    
    const response = await apiFetch(`${API_BASE}/logs/clear`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ olderThan })
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to clear logs');
    }

    dispatch({ type: 'logs/clearSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'logs/clearFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};