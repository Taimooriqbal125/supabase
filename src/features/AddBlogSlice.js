import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addBlogService } from "../supabase/services/blogService";

// ✅ Thunk for adding blog
export const addBlog = createAsyncThunk(
  "blogs/addBlog",
  async ({ title, content }, { rejectWithValue }) => {
    try {
      const blog = await addBlogService({ title, content });
      return blog;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const AddBlogSlice = createSlice({
  name: "addBlog",
  initialState: {
    loading: false,
    error: null,
    success: false,
    blog: null,
  },
  reducers: {
    resetAddBlogState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.blog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBlog.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.blog = action.payload;
        console.log(state.blog)
      })
      .addCase(addBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetAddBlogState } = AddBlogSlice.actions;
export default AddBlogSlice.reducer;
