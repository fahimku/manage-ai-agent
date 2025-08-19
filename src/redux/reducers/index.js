import { combineReducers } from 'redux';
import auth from './authReducer';
import shopify from './shopifyReducer';
import knowledgeBase from './knowledgeBaseReducer';
import email from './emailReducer';
import widget from './widgetReducer';

const rootReducer = combineReducers({
  auth,
  shopify,
  knowledgeBase,
  email,
  widget,
});

export default rootReducer;
