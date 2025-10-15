import api from '../../api/axios';

export const CALL_AGENT_NUMBERS_REQUEST = 'CALL_AGENT_NUMBERS_REQUEST';
export const CALL_AGENT_NUMBERS_SUCCESS = 'CALL_AGENT_NUMBERS_SUCCESS';
export const CALL_AGENT_NUMBERS_FAILURE = 'CALL_AGENT_NUMBERS_FAILURE';

export const fetchAvailablePhoneNumbers = (page = 1, limit = 25, append = false) => async (dispatch) => {
  dispatch({ type: CALL_AGENT_NUMBERS_REQUEST, append });
  try {
    const response = await api.get(`voiceAgent/getAvailablePhoneNumbers`, {
      params: { page, limit },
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


