import React, { memo } from "react";
import { Pressable, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";

import AppText from "../../common/AppText";
import {
  Colors,
  Radius,
  Spacing,
  Typography,
} from "../../theme";

import {
  moderateScale,
  verticalScale,
} from "../../utils/responsive";

import { HeroBannerItemType } from "./types";

interface Props {
  item: HeroBannerItemType;
}

function HeroBannerItem({ item }: Props) {
  return (
    <View
      style={{
        marginHorizontal: Spacing.md,
        borderRadius: Radius.xl,
        overflow: "hidden",
        height: verticalScale(260),
      }}
    >
      <Image
        source={item.image}
        contentFit="cover"
        transition={500}
        style={{
          width: "100%",
          height: "100%",
        }}
      />

      <LinearGradient
        colors={[
          "transparent",
          "rgba(15,23,42,0.30)",
          "rgba(15,23,42,0.95)",
        ]}
        locations={[0, 0.45, 1]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          justifyContent: "flex-end",
          padding: Spacing.lg,
        }}
      >
        <AppText
          style={[
            Typography.h2,
            {
              color: Colors.white,
            },
          ]}
        >
          {item.title}
        </AppText>

        <AppText
          style={{
            color: Colors.textSecondary,
            marginTop: moderateScale(6),
          }}
        >
          {item.subtitle}
        </AppText>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            marginTop: moderateScale(12),
          }}
        >
          {item.genres.map((genre) => (
            <View
              key={genre}
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                paddingHorizontal: moderateScale(12),
                paddingVertical: moderateScale(5),
                borderRadius: Radius.round,
                marginRight: moderateScale(8),
                marginBottom: moderateScale(8),
              }}
            >
              <AppText
                style={{
                  color: Colors.white,
                  fontSize: moderateScale(12),
                }}
              >
                {genre}
              </AppText>
            </View>
          ))}
        </View>

        <Pressable
          style={{
            marginTop: moderateScale(18),
            height: moderateScale(48),
            width: moderateScale(160),
            borderRadius: Radius.round,
            backgroundColor: Colors.primary,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons
            name="play"
            size={18}
            color={Colors.white}
          />

          <AppText
            style={{
              color: Colors.white,
              marginLeft: moderateScale(8),
              fontWeight: "700",
            }}
          >
            Watch Now
          </AppText>
        </Pressable>
      </LinearGradient>
    </View>
  );
}

export default memo(HeroBannerItem);