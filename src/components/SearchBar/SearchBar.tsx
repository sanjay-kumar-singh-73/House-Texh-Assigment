import React, { memo } from "react";
import { Pressable, TextInput, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { Colors, Radius, Spacing } from "../../theme";
import { moderateScale } from "../../utils/responsive";

import { SearchBarProps } from "./types";

function SearchBar({
  value,
  placeholder = "Search movies...",
  onChangeText,
  onPressFilter,
  onSubmitEditing,
}: SearchBarProps) {
  return (
    <View
      style={{
        marginHorizontal: Spacing.md,
        marginTop: Spacing.sm,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <View
        className="flex-1 flex-row items-center bg-surface"
        style={{
          borderRadius: Radius.lg,
          paddingHorizontal: moderateScale(14),
          height: moderateScale(56),
        }}
      >
        <Ionicons
          name="search"
          size={22}
          color={Colors.textMuted}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          allowFontScaling={false}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={onSubmitEditing}
          style={{
            flex: 1,
            color: Colors.white,
            marginLeft: moderateScale(10),
            fontSize: moderateScale(15),
          }}
        />
      </View>

      <Pressable
        onPress={onPressFilter}
        className="items-center justify-center bg-primary"
        style={{
          width: moderateScale(56),
          height: moderateScale(56),
          borderRadius: Radius.lg,
          marginLeft: moderateScale(12),
        }}
      >
        <Ionicons
          name="options-outline"
          size={22}
          color={Colors.white}
        />
      </Pressable>
    </View>
  );
}

export default memo(SearchBar);