import { configureStore } from "@reduxjs/toolkit";
import Counter from "./ReduxSlice";

export default configureStore({
    reducer: {
        demo: Counter,
        // second : secondSlice
    }
})