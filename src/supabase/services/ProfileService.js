import { supabase } from '../supabaseclient';

export const getProfile = async (userId) => {
  return await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single();
};

export const updateProfile = async (userId, updates) => {
  return await supabase
    .from('profiles')
    .update(updates)
    .eq('user_id', userId);
};

export const createProfile = async (profile) => {
  return await supabase
    .from('profiles')
    .insert([profile]);
};
