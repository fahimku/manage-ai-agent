import api from '../../api/axios';
import { showError } from '../../Components/reuse/Toast';

// Action Types
export const GET_CONVERSATIONS_REQUEST = 'GET_CONVERSATIONS_REQUEST';
export const GET_CONVERSATIONS_SUCCESS = 'GET_CONVERSATIONS_SUCCESS';
export const GET_CONVERSATIONS_FAILURE = 'GET_CONVERSATIONS_FAILURE';

// Get conversations
export const getConversations = (agentId, limit = 10, nextCursor = null) => async (dispatch) => {
  dispatch({ type: GET_CONVERSATIONS_REQUEST });
  try {
    const payload = {
      agentId: agentId,
      limit: limit
    };
    
    if (nextCursor) {
      payload.nextCursor = nextCursor;
    }

    const response = await api.post('conversations/getConversations', payload);
    if (response.data.success) {
      console.log('Conversations API Response:', response.data);
      dispatch({ type: GET_CONVERSATIONS_SUCCESS, payload: response.data });
    } else {
      dispatch({ type: GET_CONVERSATIONS_FAILURE, error: response.data.message || 'Failed to fetch conversations' });
      showError(response.data.message || 'Failed to fetch conversations');
    }
  } catch (error) {
    console.error('Failed to fetch conversations:', error);
    dispatch({ type: GET_CONVERSATIONS_FAILURE, error: 'Failed to fetch conversations' });
    showError('Failed to fetch conversations');
  }
};
