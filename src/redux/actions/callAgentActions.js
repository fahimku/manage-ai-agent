import api from '../../api/axios';

export const CALL_AGENT_NUMBERS_REQUEST = 'CALL_AGENT_NUMBERS_REQUEST';
export const CALL_AGENT_NUMBERS_SUCCESS = 'CALL_AGENT_NUMBERS_SUCCESS';
export const CALL_AGENT_NUMBERS_FAILURE = 'CALL_AGENT_NUMBERS_FAILURE';
export const CALL_AGENT_PURCHASE_REQUEST = 'CALL_AGENT_PURCHASE_REQUEST';
export const CALL_AGENT_PURCHASE_SUCCESS = 'CALL_AGENT_PURCHASE_SUCCESS';
export const CALL_AGENT_PURCHASE_FAILURE = 'CALL_AGENT_PURCHASE_FAILURE';
export const CALL_AGENT_CANCEL_PLAN_REQUEST = 'CALL_AGENT_CANCEL_PLAN_REQUEST';
export const CALL_AGENT_CANCEL_PLAN_SUCCESS = 'CALL_AGENT_CANCEL_PLAN_SUCCESS';
export const CALL_AGENT_CANCEL_PLAN_FAILURE = 'CALL_AGENT_CANCEL_PLAN_FAILURE';

export const fetchAvailablePhoneNumbers = (page = 1, limit = 25, append = false, filters = {}) => async (dispatch) => {
  dispatch({ type: CALL_AGENT_NUMBERS_REQUEST, append });
  try {
    const params = { page, limit };
    
    // Add filters to params
    if (filters.state) {
      params.state = filters.state;
    }
    if (filters.contains) {
      params.contains = filters.contains;
    }
    
    const response = await api.get(`voiceAgent/getAvailablePhoneNumbers`, {
      params,
    });
    const { data } = response;
    const items = data?.data || [];
    dispatch({
      type: CALL_AGENT_NUMBERS_SUCCESS,
      payload: {
        items,
        page: data?.page ?? page,
        limit: data?.limit ?? limit,
        total: data?.total ?? (items.length || 0),
      },
      append,
    });
    return items;
  } catch (error) {
    dispatch({
      type: CALL_AGENT_NUMBERS_FAILURE,
      error: error?.response?.data?.message || error?.message || 'Failed to load phone numbers',
    });
    return [];
  }
};

export const purchasePhoneNumber = (phoneNumber) => async (dispatch) => {
  dispatch({ type: CALL_AGENT_PURCHASE_REQUEST });
  try {
    const res = await api.post('voiceAgent/purchasePhoneNumber', { phoneNumber });
    const ok = !!(res?.data?.success);
    if (!ok) throw new Error(res?.data?.message || 'Failed to purchase number');
    dispatch({ type: CALL_AGENT_PURCHASE_SUCCESS, payload: { phoneNumber } });
    return { success: true, message: res?.data?.message };
  } catch (error) {
    const message = error?.response?.data?.message || error?.message || 'Failed to purchase number';
    dispatch({ type: CALL_AGENT_PURCHASE_FAILURE, error: message });
    return { success: false, error: message };
  }
};

export const cancelPlan = (planId) => async (dispatch) => {
  dispatch({ type: CALL_AGENT_CANCEL_PLAN_REQUEST });
  try {
    const res = await api.put(`/subscriptions/${planId}/cancel`, {
      cancelAtPeriodEnd: true
    });
    const ok = !!(res?.data?.success);
    if (!ok) throw new Error(res?.data?.message || 'Failed to cancel plan');
    dispatch({ type: CALL_AGENT_CANCEL_PLAN_SUCCESS });
    return { success: true, message: res?.data?.message };
  } catch (error) {
    const message = error?.response?.data?.message || error?.message || 'Failed to cancel plan';
    dispatch({ type: CALL_AGENT_CANCEL_PLAN_FAILURE, error: message });
    return { success: false, error: message };
  }
};


