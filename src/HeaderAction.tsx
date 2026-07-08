import React from "react";

import { Pressable } from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

import { Colors } from "./theme";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
}

export default function HeaderAction({
  icon,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="h-12 w-12 items-center justify-center rounded-full bg-slate-800"
    >
      <Ionicons
        name={icon}
        size={22}
        color={Colors.white}
      />
    </Pressable>
  );
}