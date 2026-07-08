import React, { memo } from "react";
import { View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { Colors } from "../../theme";
import { moderateScale } from "../../utils/responsive";

interface Props {
  total: number;
  activeIndex: number;
}

interface DotProps {
  active: boolean;
}

const Dot = memo(({ active }: DotProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(active ? moderateScale(24) : moderateScale(8)),
      backgroundColor: withSpring(0)
        ? interpolateColor(
            active ? 1 : 0,
            [0, 1],
            [Colors.textMuted, Colors.primary]
          )
        : Colors.primary,
      transform: [
        {
          scale: withSpring(active ? 1 : 0.9),
        },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        {
          height: moderateScale(8),
          borderRadius: moderateScale(100),
          marginHorizontal: moderateScale(4),
        },
        animatedStyle,
      ]}
    />
  );
});

function Pagination({
  total,
  activeIndex,
}: Props) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: moderateScale(14),
      }}
    >
      {Array.from({ length: total }).map((_, index) => (
        <Dot
          key={index}
          active={index === activeIndex}
        />
      ))}
    </View>
  );
}

export default memo(Pagination);