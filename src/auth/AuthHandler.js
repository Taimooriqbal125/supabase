import { createProfile } from "../supabase/services/ProfileService";
import { supabase } from "../supabase/supabaseclient";


export const signup = async (email, password, full_name, phone) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name, phone },
    },
  });

  if (error) return { data, error };

  // yahan profile object banake bhejna hai
    const { error: insertError } = await createProfile({
    user_id: data.user.id,
    email,
    full_name,
    phone,
  });

  if (insertError) {
    console.log("Profile Insert Error 🚨:", insertError.message);
  } else {
    console.log("Profile Inserted Successfully ✅");
  }

  return { data, error };
};


export const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const logout = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const resetPassword = async email => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email);
  return { data, error };
};
