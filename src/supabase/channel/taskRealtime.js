
import { taskAdded, taskUpdated, taskDeleted } from '../../features/tasksSlice';
import { supabase } from '../supabaseclient';

export const subscribeToTasks = (dispatch) => {
  const channel = supabase
    .channel('tasks-channel')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'Tasks' },
      (payload) => {
        if (payload.eventType === 'INSERT') {
          dispatch(taskAdded(payload.new));
        }
        if (payload.eventType === 'UPDATE') {
          dispatch(taskUpdated(payload.new));
        }
        if (payload.eventType === 'DELETE') {
          dispatch(taskDeleted(payload.old.id));
        }
      }
    )
    .subscribe();

  return channel; 
};
