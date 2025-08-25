import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ServiceScreen from '../screens/ServiceScreen';
import PlayScreen from '../screens/PlayScreen';
import ProductScreen from '../screens/ProductScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="home" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Service" 
        component={ServiceScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="construct" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Play" 
        component={PlayScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="play" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Product" 
        component={ProductScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="pricetag" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="person" color={color} size={size} />
        }}
      />
    </Tab.Navigator>
  );
}
