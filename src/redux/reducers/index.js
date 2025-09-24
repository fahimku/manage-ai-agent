import { combineReducers } from 'redux';
import auth from './authReducer';
import shopify from './shopifyReducer';
import knowledgeBase from './knowledgeBaseReducer';
import email from './emailReducer';
import widget from './widgetReducer';
import conversations from './conversationsReducer';
import voice from './voiceReducer';
import billing from './billingReducer';
import payment from './paymentReducer';
import language from './languageReducer';
import redo from './redoReducer';
import ups from './upsReducer';

const rootReducer = combineReducers({
  auth,
  shopify,
  knowledgeBase,
  email,
  widget,
  conversations,
  voice,
  billing,
  payment,
  language,
  redo,
  ups,
});

export default rootReducer;
