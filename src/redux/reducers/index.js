import { combineReducers } from 'redux';
import auth from './authReducer';
import shopify from './shopifyReducer';
import knowledgeBase from './knowledgeBaseReducer';
import email from './emailReducer';

const rootReducer = combineReducers({
  auth,
  shopify,
  knowledgeBase,
  email,
});

export default rootReducer;
