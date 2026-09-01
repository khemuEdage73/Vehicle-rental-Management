import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import vehicleReducer from "./slices/vehicleSlice";
import { injectStore } from "../api/axios";


export const store =configureStore({
    reducer:{
        auth: authReducer,
        vehicle: vehicleReducer,
    }
})

    injectStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


// export type RootState = ReturnType<typeof store.getState>;
// This gives us the complete Redux state type.

// export type AppDispatch = typeof store.dispatch;
// This gives us a properly typed dispatch.


// injectStore(store) means:
// "Give my Axios module access to the Redux store so its interceptors can read Redux state and dispatch Redux actions."
// And in our project, this is particularly useful for the access-token refresh flow we already built.