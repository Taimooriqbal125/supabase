import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from '../tasksSlice';
import profileReducer from '../profileSlice';
import profileimageSliceReducer from '../profileimageSlice';
import addBlogReducer from '../AddBlogSlice';



export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    profile: profileReducer,
    profileimageSlice: profileimageSliceReducer,
    addBlog : addBlogReducer

  },
});
