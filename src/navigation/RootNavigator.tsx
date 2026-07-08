import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import {
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import {
  SafeAreaProvider,
} from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";

import AppStack from "./AppStack";

import { NavigationTheme } from "./navigationTheme";

import { navigationRef } from "./navigationRef";

export default function RootNavigator() {

  return (

    <GestureHandlerRootView
      style={{ flex: 1 }}
    >

      <SafeAreaProvider>

        <StatusBar style="light" />

        <NavigationContainer
          ref={navigationRef}
          theme={NavigationTheme}
        >

          <AppStack />

        </NavigationContainer>

      </SafeAreaProvider>

    </GestureHandlerRootView>

  );

}