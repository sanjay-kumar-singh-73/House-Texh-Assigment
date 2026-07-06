import React from "react";

import {

    createNativeStackNavigator,

} from "@react-navigation/native-stack";

import BottomTabs from "./MainTabs";

import SplashScreen from "@/screens/splash/SplashScreen";

import DetailScreen from "@/screens/detail/DetailScreen";

import { RootStackParamList } from "./navigationTypes";
import MainTabs from "./MainTabs";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppStack() {

    return (

        <Stack.Navigator

            screenOptions={{

                headerShown: false,

                animation: "slide_from_right",

            }}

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