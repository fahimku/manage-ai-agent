import { LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE, SIGNUP_REQUEST, SIGNUP_SUCCESS, SIGNUP_FAILURE, CLEAR_AUTH_ERROR } from '../actions/authActions';
import { AUTH_LOGOUT, AUTH_VALIDATE_SUCCESS } from '../actions/validateAction';

const initialState = {
  token: localStorage.getItem('token') || null,
  user: null,
  loading: false,
  error: null,
  signupResponse: null,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_REQUEST:
    case SIGNUP_REQUEST:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, token: action.payload?.token || null };
    case AUTH_VALIDATE_SUCCESS:
      return {
        ...state,
        user: action.payload?.user || null,
        token: action.payload?.token || state.token,
      };
    case SIGNUP_SUCCESS:
      return { ...state, loading: false, signupResponse: action.payload };
    case LOGIN_FAILURE:
    case SIGNUP_FAILURE:
      return { ...state, loading: false, error: action.error };
    case CLEAR_AUTH_ERROR:
      return { ...state, error: null };
    case AUTH_LOGOUT:
      return { ...state, token: null, user: null };
    default:
      return state;
  }
}
