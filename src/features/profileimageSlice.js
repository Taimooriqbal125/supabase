import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { uploadProfileImage, getProfileImageUrl } from '..//supabase/services/ProfileImage';

// ✅ Upload Profile Image Thunk
export const uploadUserProfileImage = createAsyncThunk(
  'profile/uploadImage',
  async ({ userId, file }, { rejectWithValue }) => {
    try {
      const filePath = await uploadProfileImage(userId, file);
      const publicUrl = getProfileImageUrl(filePath);
      return { filePath, publicUrl };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const profileimageSlice = createSlice({
  name: 'profile',
  initialState: {
    profileImageUrl: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadUserProfileImage.pending, (state) => {
        state.loading = true;
      })
      .addCase(uploadUserProfileImage.fulfilled, (state, action) => {
        state.loading = false;
        state.profileImageUrl = action.payload.publicUrl;
      })
      .addCase(uploadUserProfileImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default profileimageSlice.reducer;
