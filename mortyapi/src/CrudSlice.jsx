import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const token = "d71D06yXKhEb6jQG";

const crudSlice = createSlice({
  name: 'crud',
  initialState: {
    list: [],
  },
  reducers: {
    setData(state, action) {
      state.list = action.payload;
    }
  }
});

export const { setData } = crudSlice.actions;

export const getData = () => async (dispatch) => {
  const res = await axios.get("https://generateapi.techsnack.online/api/Product", {
    headers: { Authorization: token }
  });
  dispatch(setData(res.data.Data));
};

export const addItem = (item) => async (dispatch) => {
  await axios.post("https://generateapi.techsnack.online/api/Product", item, {
    headers: { Authorization: token }
  });
  dispatch(getData());
};

export const deleteItem = (id) => async (dispatch) => {
  await axios.delete(`https://generateapi.techsnack.online/api/Product/${id}`, {
    headers: { Authorization: token }
  });
  dispatch(getData());
};

export const updateItem = (id, item) => async (dispatch) => {
  await axios.patch(`https://generateapi.techsnack.online/api/Product/${id}`, item, {
    headers: { Authorization: token }
  });
  dispatch(getData());
};

export default crudSlice.reducer;
