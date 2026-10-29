import { API_BASE, apiFetch } from './api';

export const getInventory = (params = {}) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'inventory/fetchRequest' });
    
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE}/inventory${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiFetch(url, {
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch inventory');
    }

    dispatch({ type: 'inventory/fetchSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'inventory/fetchFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const getInventoryById = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'inventory/fetchRequest' });
    
    const response = await apiFetch(`${API_BASE}/inventory/${id}`, {
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch inventory item');
    }

    dispatch({ type: 'inventory/fetchOneSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'inventory/fetchFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const createInventoryItem = (itemData) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'inventory/createRequest' });
    
    const response = await apiFetch(`${API_BASE}/inventory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(itemData)
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to create inventory item');
    }

    dispatch({ type: 'inventory/createSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'inventory/createFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const updateInventoryItem = (id, itemData) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'inventory/updateRequest' });
    
    const response = await apiFetch(`${API_BASE}/inventory/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(itemData)
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update inventory item');
    }

    dispatch({ type: 'inventory/updateSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'inventory/updateFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const deleteInventoryItem = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'inventory/deleteRequest' });
    
    const response = await apiFetch(`${API_BASE}/inventory/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete inventory item');
    }

    dispatch({ type: 'inventory/deleteSuccess', payload: id });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'inventory/deleteFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};