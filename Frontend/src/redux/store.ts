import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { injectStore } from "../api/axios";


export const store =configureStore({
    reducer:{
        auth: authReducer,
    }
})

injectStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


// export type RootState = ReturnType<typeof store.getState>;
// This gives us the complete Redux state type.

// export type AppDispatch = typeof store.dispatch;
// This gives us a properly typed dispatch.