import { configureStore } from '@reduxjs/toolkit';
import bukuReducer from './bukuSlice';

export const store = configureStore({
  reducer: {
    buku: bukuReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;