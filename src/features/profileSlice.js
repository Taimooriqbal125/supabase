import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProfile, updateProfile } from '../supabase/services/ProfileService';
import { supabase } from '../supabase/supabaseclient';


export const fetchProfile = createAsyncThunk(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError) return rejectWithValue(authError.message);

    const { data, error } = await getProfile(user.id);
    if (error) return rejectWithValue(error.message);
    return data;
  }
);


// ✅ Update profile
export const editProfile = createAsyncThunk(
  'profile/editProfile',
  async ({ userId, updates }, { rejectWithValue }) => {
    const { data, error } = await updateProfile(userId, updates);
    if (error) return rejectWithValue(error.message);
    return data;
  }
);

// ✅ Create profile (first time after signup)
export const addProfile = createAsyncThunk(
  'profile/addProfile',
  async (profile, { rejectWithValue }) => {
    const { data, error } = await createProfile(profile);
    if (error) return rejectWithValue(error.message);
    return data;
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    profile: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // update
      .addCase(editProfile.fulfilled, (state, action) => {
        state.profile = { ...state.profile, ...action.payload };
      })
      // create
      .addCase(addProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
