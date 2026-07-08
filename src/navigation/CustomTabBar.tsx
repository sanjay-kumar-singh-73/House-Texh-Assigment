import React from "react";
import {
    View,
    Pressable,
    StyleSheet,
} from "react-native";

import { BlurView } from "expo-blur";

import {
    BottomTabBarProps,
} from "@react-navigation/bottom-tabs";

import {
    useSafeAreaInsets,
} from "react-native-safe-area-context";

import Ionicons from "@expo/vector-icons/Ionicons";

import {
    Colors,
    Radius,
    Shadows,
    Spacing,
} from "../theme";

import {
    moderateScale,
    verticalScale,
} from "../utils/responsive";

// import AppText from "./components/common/AppText";
import AppText from "../common/AppText";

const ICONS = {
    Home: "home",
    Discover: "compass",
    Profile: "person",
} as const;

export default function CustomTabBar({
    state,
    descriptors,
    navigation,
}: BottomTabBarProps) {

    const insets = useSafeAreaInsets();

    return (

        <View
            style={[
                styles.wrapper,
                {
                    paddingBottom:
                        insets.bottom > 0
                            ? insets.bottom
                            : moderateScale(12),
                },
            ]}
        >

            <BlurView

                intensity={70}

                tint="dark"

                style={styles.blur}

            >

                {state.routes.map((route, index) => {

                    const focused =
                        state.index === index;

                    const onPress = () => {

                        const event =
                            navigation.emit({
                                type: "tabPress",
                                target: route.key,
                                canPreventDefault: true,
                            });

                        if (
                            !focused &&
                            !event.defaultPrevented
                        ) {
                            navigation.navigate(
                                route.name
                            );
                        }
                    };

                    return (

                        <Pressable

                            key={route.key}

                            style={styles.item}

                            onPress={onPress}

                        >

                            <Ionicons

                                name={
                                    ICONS[
                                    route.name as keyof typeof ICONS
                                    ]
                                }

                                size={24}

                                color={
                                    focused
                                        ? Colors.primary
                                        : Colors.textSecondary
                                }

                            />

                            <AppText

                                style={{

                                    marginTop: 4,

                                    color: focused
                                        ? Colors.primary
                                        : Colors.textSecondary,

                                    fontSize: 12,

                                }}

                            >

                                {route.name}

                            </AppText>

                        </Pressable>

                    );

                })}

            </BlurView>

        </View>

    );

}

const styles = StyleSheet.create({

    wrapper: {

        position: "absolute",

        left: 0,

        right: 0,

        bottom: 0,

        alignItems: "center",

    },

    blur: {

        width: "92%",

        flexDirection: "row",

        justifyContent: "space-around",

        alignItems: "center",

        borderRadius: Radius.xl,

        paddingVertical: verticalScale(14),

        overflow: "hidden",

        backgroundColor: "rgba(15,23,42,0.75)",

        ...Shadows.lg,

    },

    item: {

        alignItems: "center",

        justifyContent: "center",

        paddingHorizontal: Spacing.md,

    },

});