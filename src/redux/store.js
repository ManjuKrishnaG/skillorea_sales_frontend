import { configureStore } from '@reduxjs/toolkit';
import adminReducer from './authSlice';
import mouReducer from './mou/mouSlice'

export const store = configureStore({
  reducer: {
    admin: adminReducer,
    mou:mouReducer
  }
})