import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../auth/AuthContext';
import AuthNavigation from './AuthNavigation';
import BottomTabsNavigation from './BottomTabsNavigation';
import { ActivityIndicator, View } from 'react-native';

export default function RootNavigation() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <BottomTabsNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
}
