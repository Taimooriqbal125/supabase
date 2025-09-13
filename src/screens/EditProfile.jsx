import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { editProfile } from '../features/profileSlice';

export default function EditProfile({ route, navigation }) {
  const { userId } = route.params; // 👈 param receive
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const dispatch = useDispatch();

  const handleUpdate = async () => {
  // quick guards
  if (!userId) {
    console.error('No userId provided to EditProfile');
    return Alert.alert('Error', 'Missing user id');
  }

  const updates = {};
  if (fullName?.trim()) updates.full_name = fullName.trim();
  if (phone?.trim()) updates.phone = phone.trim();

  if (Object.keys(updates).length === 0) {
    return Alert.alert('Error', 'Please change at least one field');
  }

  try {
    // dispatch thunk and unwrap to catch real error
    const result = await dispatch(editProfile({ userId, updates })).unwrap();
    console.log('Profile update success:', result);
    Alert.alert('Success', 'Profile updated successfully!');
    navigation.goBack();
  } catch (err) {
    // err can be string or object depending on rejectWithValue
    console.error('Profile update failed:', err);
    const message = err?.message || err || 'Server error - check console';
    Alert.alert('Update failed', message);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Profile</Text>

      <TextInput
        placeholder="New Full Name"
        value={fullName}
        onChangeText={setFullName}
        placeholderTextColor='grey'
        style={styles.input}
      />

      <TextInput
        placeholder="New Phone No"
        value={phone}
        onChangeText={setPhone}
        placeholderTextColor='grey'
        style={styles.input}
        keyboardType="phone-pad"
      />

      <Button title="Update Profile" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  heading: { fontSize: 22, marginBottom: 20, fontWeight: 'bold' },
  input: {
    borderBottomWidth: 1,
    borderColor: 'grey',
    marginBottom: 15,
    padding: 8,
  },
});
