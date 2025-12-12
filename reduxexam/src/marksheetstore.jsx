import { configureStore } from '@reduxjs/toolkit';
import crudReducer from './marksheetslice';

const store = configureStore({
  reducer: {
    crud: crudReducer
  }
});

export default store;

