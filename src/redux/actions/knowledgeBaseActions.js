import api from '../../api/axios';

// Action Types
export const GET_PROMPT_REQUEST = 'GET_PROMPT_REQUEST';
export const GET_PROMPT_SUCCESS = 'GET_PROMPT_SUCCESS';
export const GET_PROMPT_FAILURE = 'GET_PROMPT_FAILURE';

export const SAVE_PROMPT_REQUEST = 'SAVE_PROMPT_REQUEST';
export const SAVE_PROMPT_SUCCESS = 'SAVE_PROMPT_SUCCESS';
export const SAVE_PROMPT_FAILURE = 'SAVE_PROMPT_FAILURE';

// Get Prompt Action
export const getPrompt = () => async (dispatch) => {
  try {
    dispatch({ type: GET_PROMPT_REQUEST });
    const response = await api.get(`agentPrompt/getPrompt`);
    const data = response?.data || {};
    dispatch({ type: GET_PROMPT_SUCCESS, payload: data });
    return data;
  } catch (error) {
    const errorMessage = error?.response?.data?.message || 'Failed to fetch prompt data';
    dispatch({ type: GET_PROMPT_FAILURE, error: errorMessage });
    throw error;
  }
};

// Update Prompt Action
export const updatePrompt = (promptData) => async (dispatch) => {
  try {
    dispatch({ type: SAVE_PROMPT_REQUEST });
    const response = await api.post('agentPrompt/updatePrompt', promptData);
    const data = response?.data || {};
    dispatch({ type: SAVE_PROMPT_SUCCESS, payload: data });
    return data;
  } catch (error) {
    const errorMessage = error?.response?.data?.message || 'Failed to update prompt data';
    dispatch({ type: SAVE_PROMPT_FAILURE, error: errorMessage });
    throw error;
  }
};
