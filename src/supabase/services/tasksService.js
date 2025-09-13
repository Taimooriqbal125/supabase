import { supabase } from "../supabaseclient";

supabase
// ✅ Get all tasks
export const fetchTasksFromSupabase = async () => {
  const { data, error } = await supabase.from('Tasks').select('*');
  if (error) throw error;
  return data;
};

// ✅ Add task
export const addTaskToSupabase = async (task) => {
  const { data, error } = await supabase.from('Tasks').insert([task]);
  if (error) throw error;
  return data[0];
};

// ✅ Delete task
export const deleteTaskFromSupabase = async (id) => {
  const { error } = await supabase.from('Tasks').delete().eq('id', id);
  if (error) throw error;
  return id;
};

export const updateTaskFromSupabase = async (id,task) => {
  const { error } = await supabase.from('Tasks').update(task).eq('id', id);
  if (error) throw error;
  return data[0];         // ek row return hoga
};
