import React, { memo } from "react";
import { Pressable, View } from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";

import AppText from "../common/AppText";

import {
  Colors,
  Radius,
  Spacing,
} from "../theme";

import {
  moderateScale,
} from "../utils/responsive";

import { MovieCardProps } from "./types";

function MovieCard({
  title,
  subtitle,
  poster,
  rating,
  duration,
  onPress,
  variant = "medium",
}: MovieCardProps) {

  const width =
    variant === "small"
      ? moderateScale(130)
      : variant === "large"
      ? moderateScale(260)
      : moderateScale(170);

  const height =
    variant === "small"
      ? moderateScale(190)
      : variant === "large"
      ? moderateScale(340)
      : moderateScale(250);

  return (
    <Pressable
      onPress={onPress}
      style={{
        width,
        marginRight: Spacing.md,
      }}
    >
      <View
        style={{
          borderRadius: Radius.xl,
          overflow: "hidden",
        }}
      >
        <Image
          source={poster}
          contentFit="cover"
          transition={300}
          style={{
            width,
            height,
          }}
        />

        <View
          style={{
            position: "absolute",
            top: moderateScale(10),
            right: moderateScale(10),
            backgroundColor: "rgba(0,0,0,0.75)",
            paddingHorizontal: moderateScale(8),
            paddingVertical: moderateScale(4),
            borderRadius: Radius.round,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons
            name="star"
            color="#FFD700"
            size={14}
          />

          <AppText
            style={{
              color: Colors.white,
              marginLeft: 4,
              fontSize: moderateScale(12),
            }}
          >
            {rating}
          </AppText>
        </View>
      </View>

      <AppText
        numberOfLines={1}
        style={{
          marginTop: moderateScale(10),
          fontSize: moderateScale(16),
          fontWeight: "700",
        }}
      >
        {title}
      </AppText>

      <AppText
        numberOfLines={1}
        style={{
          color: Colors.textSecondary,
          marginTop: 4,
        }}
      >
        {subtitle}
      </AppText>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: moderateScale(6),
        }}
      >
        <Ionicons
          name="time-outline"
          size={14}
          color={Colors.primary}
        />

        <AppText
          style={{
            marginLeft: 6,
            color: Colors.textMuted,
            fontSize: moderateScale(12),
          }}
        >
          {duration}
        </AppText>
      </View>
    </Pressable>
  );
}

export default memo(MovieCard);