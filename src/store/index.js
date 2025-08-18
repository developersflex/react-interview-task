import { configureStore } from '@reduxjs/toolkit';
import jobsiteReducer from './jobsiteSlice';

export const store = configureStore({
  reducer: {
    jobsite: jobsiteReducer,
  },
});
