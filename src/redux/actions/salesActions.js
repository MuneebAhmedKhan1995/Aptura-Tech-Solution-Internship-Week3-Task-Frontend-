import { API_BASE, apiFetch } from './api';

export const getSales = (params = {}) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'sales/fetchRequest' });
    
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE}/sales${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiFetch(url, {
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch sales');
    }

    dispatch({ type: 'sales/fetchSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'sales/fetchFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const getSaleById = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'sales/fetchRequest' });
    
    const response = await apiFetch(`${API_BASE}/sales/${id}`, {
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch sale');
    }

    dispatch({ type: 'sales/fetchOneSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'sales/fetchFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};

export const createSale = (saleData) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'sales/createRequest' });
    
    const response = await apiFetch(`${API_BASE}/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(saleData)
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to create sale');
    }

    dispatch({ type: 'sales/createSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'sales/createFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};



export const updateSaleStatus = (id, status) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'sales/updateRequest' });
    
    const response = await apiFetch(`${API_BASE}/sales/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ paymentStatus: status })
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update sale status');
    }

    dispatch({ type: 'sales/updateSuccess', payload: data });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'sales/updateFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};
export const deleteSale = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: 'sales/deleteRequest' });
    
    const response = await apiFetch(`${API_BASE}/sales/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    }, getState);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete sale');
    }

    dispatch({ type: 'sales/deleteSuccess', payload: id });
    return { success: true, data };
  } catch (error) {
    dispatch({ type: 'sales/deleteFailure', payload: error.message });
    return { success: false, error: error.message };
  }
};