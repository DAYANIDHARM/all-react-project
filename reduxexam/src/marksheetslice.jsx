import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const token = "vQvN1MtIV7bHVDUR";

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
  const res = await axios.get("https://generateapi.techsnack.online/api/ReduxExam", {
    headers: { Authorization: token }
  });
  console.log(dispatch);
  dispatch(setData(res.data.Data));
};

export const addItem = (item) => async (dispatch) => {
  await axios.post("https://generateapi.techsnack.online/api/ReduxExam", item, {
    headers: { Authorization: token }
  });
  dispatch(getData());
};

export const deleteItem = (id) => async (dispatch) => {
  await axios.delete(`https://generateapi.techsnack.online/api/ReduxExam/${id}`, {
    headers: { Authorization: token }
  });
  dispatch(getData());
};

export const updateItem = (id, item) => async (dispatch) => {
  try {
    await axios.patch(`https://generateapi.techsnack.online/api/ReduxExam/${id}`, item, {
      headers: { Authorization: 'vQvN1MtIV7bHVDUR' }
    });
    dispatch(getData());
  } catch (error) {
    console.error("Update failed:", error.response?.data || error.message);
  }
};


export default crudSlice.reducer;

