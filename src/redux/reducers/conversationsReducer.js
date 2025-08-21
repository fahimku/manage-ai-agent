import {
  GET_CONVERSATIONS_REQUEST,
  GET_CONVERSATIONS_SUCCESS,
  GET_CONVERSATIONS_FAILURE,
} from '../actions/conversationsActions';

const initialState = {
  conversations: [],
  loading: false,
  error: null,
  pagination: {
    nextCursor: null,
    hasMore: false,
    totalConversations: 0
  }
};

const conversationsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CONVERSATIONS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case GET_CONVERSATIONS_SUCCESS:
      console.log('Conversations Reducer processing success:', action.payload);
      return {
        ...state,
        loading: false,
        conversations: action.payload.data?.conversations || [],
        pagination: {
          nextCursor: action.payload.data?.pagination?.nextCursor || null,
          hasMore: action.payload.data?.pagination?.hasMore || false,
          totalConversations: action.payload.data?.pagination?.totalConversations || 0
        },
        error: null,
      };

    case GET_CONVERSATIONS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default conversationsReducer;
