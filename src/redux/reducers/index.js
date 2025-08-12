import { combineReducers } from 'redux';
import auth from './authReducer';
import shopify from './shopifyReducer';
import knowledgeBase from './knowledgeBaseReducer';

const rootReducer = combineReducers({
  auth,
  shopify,
  knowledgeBase,
});

export default rootReducer;
