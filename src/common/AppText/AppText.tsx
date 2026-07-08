import React from "react";
import {
  Text,
  TextProps,
  StyleSheet,
} from "react-native";

import { Colors, Typography } from "../../theme";

interface Props extends TextProps {
  children: React.ReactNode;
  color?: string;
  center?: boolean;
  style?: any;
}

const AppText = ({
  children,
  color = Colors.textPrimary,
  center,
  style,
  ...rest
}: Props) => {
  return (
    <Text
      allowFontScaling={false}
      style={[
        styles.text,
        Typography.body,
        {
          color,
          textAlign: center ? "center" : "left",
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default React.memo(AppText);

const styles = StyleSheet.create({
  text: {
    includeFontPadding: false,
  },
});