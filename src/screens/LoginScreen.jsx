import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { login } from '../auth/AuthHandler';
import { AuthContext } from '../auth/AuthContext';
import { useDispatch } from 'react-redux';
import { fetchProfile } from '../features/profileSlice';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(AuthContext);

  const dispatch = useDispatch();
  const isMounted = useRef(true);

  useEffect(() => {
    return () => { isMounted.current = false; }; // Cleanup on unmount
  }, []);

  const handleLogin = async () => {
    const { data, error } = await login(email, password);

    if (error && isMounted.current) {
      setTimeout(() => Alert.alert('Error', error.message), 100); // Android-safe
      return;
    }

    if (data?.user && isMounted.current) {
      setUser(data.user);

      // ✅ Fetch user profile from profiles table
      dispatch(fetchProfile(data.user.id));

      setTimeout(() => Alert.alert('Success', 'Logged in successfully!'), 100);

      // Agar RootNavigation use kar rahe ho to yeh zaroori nahi
      // navigation.navigate('Dashboard');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="grey"
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          marginBottom: 10,
          borderBottomWidth: 1,
          borderColor: 'grey',
          padding: 8,
        }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="grey"
        secureTextEntry
        style={{
          marginBottom: 20,
          borderBottomWidth: 1,
          borderColor: 'grey',
          padding: 8,
        }}
      />
      <Button title="Login" onPress={handleLogin} />
      <View style={{ marginTop: 15 }}>
        <Button
          title="Go to Register"
          onPress={() => navigation.navigate('Signup')}
        />
      </View>
    </View>
  );
}
