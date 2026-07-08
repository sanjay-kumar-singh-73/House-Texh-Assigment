import React, { memo } from "react";
import { View } from "react-native";

import SectionTitle from "../../components/SectionTitle";
import HorizontalCarousel from "../../components/HorizontalCarousel";
import MovieSkeleton from "../../components/MovieSkeleton";
import AppText from "../../common/AppText";

import { Colors } from "@/theme";

import { MovieSectionProps } from "./types";

function MovieSection({
  title,
  movies,
  loading,
  error,
  onPressMovie,
}: MovieSectionProps) {

  if (loading) {
    return (
      <View>
        <SectionTitle title={title} />
        <MovieSkeleton />
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <SectionTitle title={title} />

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 24,
          }}
        >
          <AppText
            center
            color={Colors.error}
          >
            {error}
          </AppText>
        </View>
      </View>
    );
  }

  if (!movies.length) {
    return (
      <View>
        <SectionTitle title={title} />

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 24,
          }}
        >
          <AppText
            center
            color={Colors.textSecondary}
          >
            No Data Found
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <View>
      <SectionTitle title={title} />

      <HorizontalCarousel
        data={movies}
        onPressItem={onPressMovie}
      />
    </View>
  );
}

export default memo(MovieSection);