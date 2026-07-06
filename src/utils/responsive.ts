import { Dimensions, PixelRatio, Platform } from "react-native";

const { width, height } = Dimensions.get("window");

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const scale = (size: number) =>
  (width / guidelineBaseWidth) * size;

export const verticalScale = (size: number) =>
  (height / guidelineBaseHeight) * size;

export const moderateScale = (
  size: number,
  factor: number = 0.5
) => size + (scale(size) - size) * factor;

export const normalizeFont = (size: number) => {
  const newSize = moderateScale(size);

  if (Platform.OS === "ios") {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }

  return Math.round(
    PixelRatio.roundToNearestPixel(newSize)
  ) - 1;
};

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const isSmallDevice = width < 360;
export const isTablet = width >= 768;