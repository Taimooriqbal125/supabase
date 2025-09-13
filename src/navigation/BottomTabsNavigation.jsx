import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigation from './StackNavigation';
import Ionicons from '@react-native-vector-icons/ionicons';
import DashboardScreen from '../screens/DashboardScreen';
import AddBlogScreen from '../screens/AddBlogScreen';
const Tab = createBottomTabNavigator();

export default function BottomTabsNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home-outline';
          else if (route.name === 'AddBlogScreen') iconName = 'add-circle-outline';
          else if (route.name === 'ProfileScreen') iconName = 'body-outline';
          return <Ionicons name={iconName} size={size} color={color} /> ;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={StackNavigation}  />
      <Tab.Screen name="AddBlogScreen" component={AddBlogScreen}  />
      <Tab.Screen name="ProfileScreen" component={DashboardScreen}  />

    </Tab.Navigator>
  );
}
