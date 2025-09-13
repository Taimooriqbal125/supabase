import React, { useContext, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../auth/AuthContext';
import { logout } from '../auth/AuthHandler';
import { fetchProfile } from '../features/profileSlice';
import { useSelector, useDispatch } from 'react-redux';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';

export default function DashboardScreen() {
  const navigator = useNavigation();
  const { user, setUser } = useContext(AuthContext);
  const dispatch = useDispatch();
  const { profile } = useSelector((s) => s.profile);

  useEffect(() => {
    if (user) {
      dispatch(fetchProfile());
    }
  }, [dispatch, user]);

  const handleLogout = async () => {
    await logout();
    setUser(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Dashboard</Text>

      {/* Profile Section */}
      <View style={styles.card}>
        <View style={{display:'flex', justifyContent:'flex-end', flexDirection:'row'}}>
          <TouchableOpacity onPress={()=>navigator.navigate('HomeTab',{screen:'EditProfile' , params:{ userId: profile?.user_id }})}>
          <Ionicons name='arrow-up-right-box' size={25}/>
          </TouchableOpacity>
        </View>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>{profile?.full_name || "Not set"}</Text>

        <Text style={styles.label}>Phone no:</Text>
        <Text style={styles.value}>{profile?.phone || "Not set"}</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F7FA",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    color: "#111",
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: "#E63946",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
