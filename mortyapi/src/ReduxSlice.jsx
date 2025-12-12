import { createSlice } from "@reduxjs/toolkit";

export const Counter = createSlice({
    name: 'cdmi',
    initialState: {
        no: 0
    },
    reducers: {
        incre: (state) => {
            // console.log("=====");
            state.no += 1
        },
        decre: (state) => {
            state.no -= 1
        },
        inputSub1: (state, action) => {
            console.log(action.payload);
            state.no += action.payload
        },
        inputSub2: (state, action) => {
            console.log(action.payload);
            state.no -= action.payload
        },
        inputSub3: (state, action) => {
            console.log(action.payload);
            state.no *= action.payload
        },
        inputSub4: (state, action) => {
            console.log(action.payload);
            state.no /= action.payload
        },
    }
})

export default Counter.reducer
export const { incre, decre, inputSub1 , inputSub2 , inputSub3 , inputSub4 } = Counter.actions
