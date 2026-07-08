import React, { memo } from "react";
import { Pressable, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import AppText from "../../common/AppText";
import { Colors } from "../../theme";
import { moderateScale } from "../../utils/responsive";

import { SectionTitleProps } from "./types";

function SectionTitle({
  title,
  showSeeAll = true,
  onPressSeeAll,
}: SectionTitleProps) {
  return (
    <View
      className="flex-row items-center justify-between"
      style={{
        marginTop: moderateScale(24),
        marginBottom: moderateScale(14),
        marginHorizontal: moderateScale(16),
      }}
    >
      <AppText
        style={{
          fontSize: moderateScale(20),
          fontWeight: "700",
          color: Colors.white,
        }}
      >
        {title}
      </AppText>

      {showSeeAll && (
        <Pressable
          onPress={onPressSeeAll}
          className="flex-row items-center"
        >
          <AppText
            style={{
              color: Colors.primary,
              fontSize: moderateScale(14),
            }}
          >
            See All
          </AppText>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={Colors.primary}
            style={{
              marginLeft: moderateScale(2),
            }}
          />
        </Pressable>
      )}
    </View>
  );
}

export default memo(SectionTitle);