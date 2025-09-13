import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTasksFromSupabase, addTaskToSupabase, deleteTaskFromSupabase, updateTaskFromSupabase } from '../supabase/services/tasksService';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  return await fetchTasksFromSupabase();
});

export const addTask = createAsyncThunk('tasks/addTask', async (task) => {
  return await addTaskToSupabase(task);
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
  return await deleteTaskFromSupabase(id);
});

export const updateTask = createAsyncThunk('tasks/updateTask', async ({id,task}) => {
  return await updateTaskFromSupabase(id,task)
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {
    //  ye realtime ke liye reducers
    taskAdded: (state, action) => {
      state.tasks.push(action.payload);
    },
    taskUpdated: (state, action) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.tasks[index] = action.payload;
    },
    taskDeleted: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload; // updated row se replace karo
      }
    })
    .addCase(updateTask.rejected, (state, action) => {
      state.error = action.error.message;
    });
  },
});

export const { taskAdded, taskUpdated, taskDeleted } = tasksSlice.actions;
export default tasksSlice.reducer;
