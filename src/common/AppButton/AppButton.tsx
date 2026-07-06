import React from "react";

import {
  Pressable,
  StyleSheet,
  Text,
} from "react-native";

import {
  Colors,
  Radius,
  Spacing,
  Typography,
} from "@/theme";

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

const AppButton = ({
  title,
  onPress,
  disabled = false,
}: Props) => {
  return (
    <Pressable
      android_ripple={{
        color: "#ffffff20",
      }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text
        allowFontScaling={false}
        style={styles.title}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default React.memo(AppButton);

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,

    paddingVertical: Spacing.md,

    borderRadius: Radius.lg,

    justifyContent: "center",

    alignItems: "center",
  },

  pressed: {
    opacity: 0.85,
  },

  disabled: {
    opacity: 0.5,
  },

  title: {
    ...Typography.button,

    color: Colors.white,
  },
});