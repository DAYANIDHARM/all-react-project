
import { configureStore } from '@reduxjs/toolkit';
import crudReducer from './CrudSlice';

const store = configureStore({
  reducer: {
    crud: crudReducer
  }
});

export default store;
