import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// import HomeScreen from "@/screens/home/HomeScreen";
import HomeScreen from "../screens/home/HomeScreen";
import DiscoverScreen from "../screens/discover/DiscoverScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

import CustomTabBar from "./CustomTabBar";
import { BottomTabParamList } from "./navigationTypes";

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        lazy: true,
        animation: "fade",
        tabBarHideOnKeyboard: true,
        sceneStyle: {
          backgroundColor: "transparent",
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Home",
        }}
      />

      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          title: "Discover",
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: "Profile",
        }}
      />
    </Tab.Navigator>
  );
}