import React, { memo } from "react";
import { View } from "react-native";

import SectionTitle from "./components/SectionTitle";
import HorizontalCarousel from "./components/HorizontalCarousel";
import MovieSkeleton from "./components/MovieSkeleton";
import AppText from "./common/AppText";

import { Colors } from "./theme";

import { TrendingSectionProps } from "./types";

function TrendingSection({
  loading,
  error,
  movies,
  onPressMovie,
}: TrendingSectionProps) {
  if (loading) {
    return (
      <View>
        <SectionTitle title="Trending Movies" />
        <MovieSkeleton />
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <SectionTitle title="Trending Movies" />

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 20,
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
        <SectionTitle title="Trending Movies" />

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 20,
          }}
        >
          <AppText
            center
            color={Colors.textSecondary}
          >
            No Trending Movies Found
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <View>
      <SectionTitle
        title="Trending Movies"
      />

      <HorizontalCarousel
        data={movies}
        onPressItem={onPressMovie}
      />
    </View>
  );
}

export default memo(TrendingSection);