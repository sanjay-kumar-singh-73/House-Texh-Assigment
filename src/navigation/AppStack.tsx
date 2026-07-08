import React from "react";

import {
    createNativeStackNavigator,
} from "@react-navigation/native-stack";

import SplashScreen from "../screens/splash/SplashScreen";

import DetailScreen from "../screens/detail/DetailScreen";

import MainTabs from "./MainTabs";

import {
    RootStackParamList,
} from "./navigationTypes";

import {
    stackScreenOptions,
} from "./screenOptions";

const Stack =
    createNativeStackNavigator<RootStackParamList>();

export default function AppStack() {

    return (

        <Stack.Navigator
            screenOptions={stackScreenOptions}
        >

            <Stack.Screen
                name="Splash"
                component={SplashScreen}
            />

            <Stack.Screen
                name="Main"
                component={MainTabs}
            />

            <Stack.Screen
                name="Detail"
                component={DetailScreen}
            />

        </Stack.Navigator>

    );

}