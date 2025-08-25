// src/navigation/HomeTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialIcons";
import LockerScreen from "../screens/LockerScreen";
import HomeScreen from "../screens/HomeScreen";
import ServiceScreen from "../screens/ServiceScreen";
import ProductScreen from "../screens/ProductScreen";
import PlayScreen from "../screens/PlayScreen";
// import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#006A42",
        tabBarInactiveTintColor: "#8a8a8a",
        tabBarStyle: { 
          height: 60, 
          paddingBottom: 8, 
          paddingTop: 6,
          backgroundColor: '#fff',
          elevation: 8,
          shadowOpacity: 0.1,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarIcon: ({ color, size }) => {
          let icon = "home";
          if (route.name === "Home") icon = "home";
          else if (route.name === "Services") icon = "miscellaneous-services";
          else if (route.name === "OurProducts") icon = "inventory";
          else if (route.name === "Play") icon = "play-circle-filled";
          else if (route.name === "Locker") icon = "lock"; // Added Locker icon
          // else if (route.name === "Profile") icon = "person";
          return <Icon name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServiceScreen} />
      <Tab.Screen
        name="OurProducts"
        component={ProductScreen}
        options={{ tabBarLabel: "Products" }}
      />
      <Tab.Screen name="Play" component={PlayScreen} />
      <Tab.Screen name="Locker" component={LockerScreen} />
      {false && <Tab.Screen name="Profile" component={ProfileScreen} />}
    </Tab.Navigator>
  );
}