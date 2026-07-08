import React, { memo } from "react";
import {
    Pressable,
    View,
} from "react-native";

import {
    BlurView,
} from "expo-blur";

import Ionicons from "@expo/vector-icons/Ionicons";

import {
    useNavigation,
} from "@react-navigation/native";

import {
    useSafeAreaInsets,
} from "react-native-safe-area-context";

import AppText from "../common/AppText";

import {
    Colors,
    Radius,
} from "../theme";

import {
    moderateScale,
} from "@/utils/responsive";

import { DetailHeaderProps } from "./types";

function DetailHeader({

    title,

    isFavorite = false,

    onBack,

    onFavorite,

    onShare,

}: DetailHeaderProps) {

    const navigation = useNavigation();

    const insets = useSafeAreaInsets();

    return (

        <View

            style={{

                paddingTop: insets.top,

                paddingHorizontal: 16,

                position: "absolute",

                left: 0,

                right: 0,

                zIndex: 100,

            }}

        >

            <BlurView

                intensity={50}

                tint="dark"

                style={{

                    height: 64,

                    borderRadius: Radius.xl,

                    flexDirection: "row",

                    alignItems: "center",

                    justifyContent: "space-between",

                    paddingHorizontal: 12,

                }}

            >

                <Pressable

                    onPress={

                        onBack ??

                        (() => navigation.goBack())

                    }

                >

                    <Ionicons

                        name="arrow-back"

                        size={24}

                        color={Colors.white}

                    />

                </Pressable>

                <AppText

                    numberOfLines={1}

                    style={{

                        flex: 1,

                        textAlign: "center",

                        fontWeight: "700",

                        fontSize: 18,

                        marginHorizontal: 12,

                    }}

                >

                    {title}

                </AppText>

                <View

                    style={{

                        flexDirection: "row",

                    }}

                >

                    <Pressable

                        onPress={onFavorite}

                        style={{

                            marginRight: 12,

                        }}

                    >

                        <Ionicons

                            name={

                                isFavorite

                                    ?

                                    "heart"

                                    :

                                    "heart-outline"

                            }

                            size={22}

                            color={Colors.error}

                        />

                    </Pressable>

                    <Pressable

                        onPress={onShare}

                    >

                        <Ionicons

                            name="share-social-outline"

                            size={22}

                            color={Colors.white}

                        />

                    </Pressable>

                </View>

            </BlurView>

        </View>

    );

}

export default memo(DetailHeader);



//  ab kl krenge assignment guys to milte hai kl tab tak ke by aur ha like comment susbcribe jarur kr dena 

//  thanks 🙏🙏 for watching my liveStreaming
