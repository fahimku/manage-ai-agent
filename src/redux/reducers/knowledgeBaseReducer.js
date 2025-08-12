import { 
  GET_PROMPT_REQUEST, 
  GET_PROMPT_SUCCESS, 
  GET_PROMPT_FAILURE,
  SAVE_PROMPT_REQUEST,
  SAVE_PROMPT_SUCCESS,
  SAVE_PROMPT_FAILURE
} from '../actions/knowledgeBaseActions';

const initialState = {
  loading: false,
  error: null,
  promptData: null,
  lastFetched: null
};

export default function knowledgeBaseReducer(state = initialState, action) {
  switch (action.type) {
    case GET_PROMPT_REQUEST:
      return { ...state, loading: true, error: null };
    
    case GET_PROMPT_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        promptData: action.payload,
        lastFetched: new Date().toISOString(),
        error: null 
      };
    
    case GET_PROMPT_FAILURE:
      return { 
        ...state, 
        loading: false, 
        error: action.error,
        promptData: null 
      };

    case SAVE_PROMPT_REQUEST:
      return { ...state, loading: true, error: null };
    
    case SAVE_PROMPT_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        promptData: action.payload,
        error: null 
      };
    
    case SAVE_PROMPT_FAILURE:
      return { 
        ...state, 
        loading: false, 
        error: action.error 
      };

    default:
      return state;
  }
}
