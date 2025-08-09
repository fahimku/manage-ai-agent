import api from '../../api/axios';

export const AUTH_LOGOUT = 'AUTH_LOGOUT';
export const AUTH_VALIDATE_SUCCESS = 'AUTH_VALIDATE_SUCCESS';

export const validateToken = () => async (dispatch) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return false;
  }
  try {
    // Validate and receive user + possibly refreshed token
    const response = await api.post(`auth/validatetoken`, null);
    const envelope = response?.data || {};
    const apiPayload = envelope?.data || {};
    const user = apiPayload?.user || null;
    const refreshedToken = apiPayload?.token || null;

    if (refreshedToken && refreshedToken !== token) {
      localStorage.setItem('token', refreshedToken);
    }

    // Store user (and token if provided) in reducer
    dispatch({
      type: AUTH_VALIDATE_SUCCESS,
      payload: { user, token: refreshedToken || token },
    });
    return true;
  } catch (error) {
    // Invalid/expired token
    localStorage.removeItem('token');
    // No need to clear Authorization on instance; it reads token per request
    dispatch({ type: AUTH_LOGOUT });
    return false;
  }
};
