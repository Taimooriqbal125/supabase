import { supabase } from '../supabaseclient';

export const addBlogService = async ({ title, content }) => {
  try {
    // current logged in user
    const {
      data: { user },
    } = await supabase.auth.getUser();
    console.log(user.id);
    if (!user) {
      throw new Error('No logged in user found');
    }

    const { data, error } = await supabase
      .from('blogs')
      .insert([
        {
          title,
          content,
        user_id: supabase.auth.getUser().then(res => res.data.user.id) // ya jo tum context se le rahe ho
        },
      ])
      .select("*");
    console.log('insert result:', data, error);

    if (error) throw error;

    console.log('inserted blog:', data);
    return data[0];
  } catch (err) {
    console.error('addBlogService error:', err.message);
    return null;
  }
};
