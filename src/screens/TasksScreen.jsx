import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, TextInput, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, addTask, deleteTask, updateTask } from '../features/tasksSlice';
import { subscribeToTasks } from '../supabase/channel/taskRealtime';

export default function TasksScreen() {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector((state) => state.tasks);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editId, setEditId] = useState(null); // ✅ track karne ke liye ki update mode me hain ya nahi

  useEffect(() => {
    dispatch(fetchTasks());
    const channel = subscribeToTasks(dispatch);

    return () => {
      channel.unsubscribe();
    };
  }, [dispatch]);

  // Add or Update Task
  const handleSaveTask = () => {
    if (!title.trim() || !description.trim()) return;

    if (editId) {
      // ✅ agar update mode hai
      dispatch(updateTask({ id: editId, task: { title, description } }));
      setEditId(null);
    } else {
      // ✅ normal add
      dispatch(addTask({ title, description }));
    }

    // clear inputs
    setTitle('');
    setDescription('');
  };

  // Jab user update button dabaye
  const handleEditClick = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task.id); // ✅ update mode on
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 My Tasks</Text>

      {/* Inputs for new or edit task */}
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task title"
        style={styles.input}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Task description"
        style={[styles.input, { height: 60 }]}
        multiline
      />
      <Button title={editId ? "Update Task" : "Add Task"} onPress={handleSaveTask} />

      {loading && <Text>Loading...</Text>}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <View>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <Text style={styles.taskDesc}>{item.description}</Text>
              <Text style={styles.timestamp}>
                {new Date(item.created_at).toLocaleString()}
              </Text>
            </View>
            <View>
              <Button title="Edit" onPress={() => handleEditClick(item)} />
              <Button title="Delete" onPress={() => dispatch(deleteTask(item.id))} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    elevation: 2,
  },
  taskTitle: { fontSize: 18, fontWeight: '600' },
  taskDesc: { fontSize: 14, color: '#555', marginTop: 4 },
  timestamp: { fontSize: 12, color: '#999', marginTop: 6 },
});
