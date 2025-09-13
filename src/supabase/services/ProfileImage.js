import { supabase } from '../supabaseclient';

// ✅ Upload user profile image
export const uploadProfileImage = async (userId, file) => {
  const filePath = `${userId}/profile.png`; // har user ka apna folder
  const { data, error } = await supabase.storage
    .from('avatars') // bucket name
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true, // overwrite karne ke liye
    });

  if (error) throw error;
  return filePath;
};

// ✅ Get Public URL
export const  getProfileImageUrl = (filePath) => {
  const { data } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  return data.publicUrl;
};
