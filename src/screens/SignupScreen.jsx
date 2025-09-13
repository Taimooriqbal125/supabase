import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { signup } from '../auth/AuthHandler';  
import { AuthContext } from '../auth/AuthContext';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [full_name, setfull_name] = useState('');
  const [phone, setPhone] = useState('');

  const { setUser } = useContext(AuthContext);
  const isMounted = useRef(true);

  useEffect(() => {
    return () => { isMounted.current = false; };
  }, []);

 const handleSignup = async () => {
  const { data, error } = await signup(email, password, full_name, phone);

  console.log("Signup Response:", data, error);  // 👈 yahan check karo

  if (error) {
    Alert.alert("Error", error.message);
    return;
  }
};


  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <TextInput
        placeholder="Full Name"
        value={full_name}
        onChangeText={setfull_name}
        placeholderTextColor="grey"
        style={{ marginBottom: 10, borderBottomWidth: 1, borderColor: 'grey', padding: 8 }}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        placeholderTextColor="grey"
        keyboardType="phone-pad"
        style={{ marginBottom: 10, borderBottomWidth: 1, borderColor: 'grey', padding: 8 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="grey"
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ marginBottom: 10, borderBottomWidth: 1, borderColor: 'grey', padding: 8 }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="grey"
        secureTextEntry
        style={{ marginBottom: 20, borderBottomWidth: 1, borderColor: 'grey', padding: 8 }}
      />
      <Button title="Sign Up" onPress={handleSignup} />

      <View style={{ marginTop: 15 }}>
        <Button
          title="Already have an account? Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </View>
  );
}
