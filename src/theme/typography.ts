import { Fonts } from "../constants/fonts";
import { normalizeFont } from "../utils/responsive";

export const Typography = {

  h1: {
    fontFamily: Fonts.bold,
    fontSize: normalizeFont(32),
    lineHeight: normalizeFont(42),
  },

  h2: {
    fontFamily: Fonts.bold,
    fontSize: normalizeFont(26),
    lineHeight: normalizeFont(36),
  },

  h3: {
    fontFamily: Fonts.semiBold,
    fontSize: normalizeFont(22),
    lineHeight: normalizeFont(30),
  },

  title: {
    fontFamily: Fonts.semiBold,
    fontSize: normalizeFont(18),
    lineHeight: normalizeFont(26),
  },

  body: {
    fontFamily: Fonts.regular,
    fontSize: normalizeFont(16),
    lineHeight: normalizeFont(24),
  },

  caption: {
    fontFamily: Fonts.regular,
    fontSize: normalizeFont(13),
    lineHeight: normalizeFont(20),
  },

  button: {
    fontFamily: Fonts.medium,
    fontSize: normalizeFont(16),
  },

};