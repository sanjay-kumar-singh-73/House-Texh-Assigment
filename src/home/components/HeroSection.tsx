import React, { memo } from "react";
import { View } from "react-native";

import HeroBanner from "../../components/HeroBanner";
import MovieSkeleton from "../../components/MovieSkeleton";
import AppText from "../../common/AppText";

import { Colors } from "../../theme";
import { Movie } from "../../services/movie.service";

interface Props {
  loading: boolean;
  error: string | null;
  movies: Movie[];
}

function HeroSection({
  loading,
  error,
  movies,
}: Props) {
  if (loading) {
    return <MovieSkeleton />;
  }

  if (error) {
    return (
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 20,
        }}
      >
        <AppText
          color={Colors.error}
          center
        >
          {error}
        </AppText>
      </View>
    );
  }

  if (!movies.length) {
    return (
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 20,
        }}
      >
        <AppText
          color={Colors.textSecondary}
          center
        >
          No Banner Available
        </AppText>
      </View>
    );
  }

  const banners = movies.slice(0, 5).map((movie) => ({
    id: movie.id,
    title: movie.title,
    subtitle: movie.subtitle,
    image: movie.poster,
    genres: movie.genres,
  }));

  return <HeroBanner data={banners} />;
}

export default memo(HeroSection);