import type {
  NativeStackNavigationOptions,
} from "@react-navigation/native-stack";

import type {
  BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";

import { Colors } from "../theme";

export const stackScreenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: "fade",
  gestureEnabled: true,
  fullScreenGestureEnabled: true,
  contentStyle: {
    backgroundColor: Colors.background,
  },
};

export const tabScreenOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarHideOnKeyboard: true,
  lazy: true,
  freezeOnBlur: true,
  animation: "fade",
};