import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiSlice } from './services/apiSlice';
import { sidebarManagerReducer } from './features';

//initializing middlewares
const middleware = (getDefaultMiddleware:any) => [
    ...getDefaultMiddleware({}), 
    apiSlice.middleware,
  ]

export const store = configureStore({
    reducer: {
        sidebarManager: sidebarManagerReducer,
        [apiSlice.reducerPath] : apiSlice.reducer,
    },
    // @ts-ignore
    middleware
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;