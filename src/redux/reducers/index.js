import { combineReducers } from 'redux';
import auth from './authReducer';
import shopify from './shopifyReducer';

const rootReducer = combineReducers({
  auth,
  shopify,
});

export default rootReducer;
