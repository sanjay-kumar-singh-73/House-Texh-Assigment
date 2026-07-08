import React, { memo } from "react";
import { Pressable, View } from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AppText from "../../common/AppText";
import { Colors, Spacing } from "../../theme";
import { moderateScale } from "../../utils/responsive";

import { AppHeaderProps } from "./types";

const DEFAULT_AVATAR =
  "https://i.pravatar.cc/150?img=12";

function AppHeader({
  title = "Good Morning 👋",
  subtitle = "Sanjay Kumar",
  showNotification = true,
  showAvatar = true,
  avatarUrl = DEFAULT_AVATAR,
  onPressAvatar,
  onPressNotification,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-center justify-between bg-background"
      style={{
        paddingTop: insets.top + moderateScale(10),
        paddingHorizontal: Spacing.md,
        paddingBottom: moderateScale(12),
      }}
    >
      {/* Left */}

      <View className="flex-row items-center">

        {showAvatar && (
          <Pressable
            onPress={onPressAvatar}
            className="overflow-hidden rounded-full"
          >
            <Image
              source={avatarUrl}
              contentFit="cover"
              style={{
                width: moderateScale(56),
                height: moderateScale(56),
                borderRadius: moderateScale(28),
              }}
            />
          </Pressable>
        )}

        <View
          style={{
            marginLeft: moderateScale(12),
          }}
        >
          <AppText
            style={{
              color: Colors.textMuted,
            }}
          >
            {title}
          </AppText>

          <AppText
            style={{
              fontSize: moderateScale(20),
              fontWeight: "700",
            }}
          >
            {subtitle}
          </AppText>
        </View>

      </View>

      {/* Right */}

      {showNotification && (
        <Pressable
          onPress={onPressNotification}
          className="items-center justify-center rounded-full bg-surface"
          style={{
            width: moderateScale(52),
            height: moderateScale(52),
          }}
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color={Colors.white}
          />

          <View
            className="absolute rounded-full bg-red-500"
            style={{
              width: moderateScale(10),
              height: moderateScale(10),
              right: moderateScale(14),
              top: moderateScale(14),
            }}
          />
        </Pressable>
      )}
    </View>
  );
}

export default memo(AppHeader);