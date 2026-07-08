import React, { memo, useCallback } from "react";
import { View } from "react-native";
import { FlashList } from "@shopify/flash-list";

import MovieCard from "../../MovieCard";
import { Movie } from "../../services/movie.service";

import { HorizontalCarouselProps } from "./types";

function HorizontalCarousel({
  data,
  onPressItem,
}: HorizontalCarouselProps) {

  const renderItem = useCallback(
    ({ item }: { item: Movie }) => (
      <MovieCard
        id={item.id}
        title={item.title}
        subtitle={item.subtitle}
        poster={item.poster}
        rating={item.rating}
        duration={item.duration}
        variant="medium"
        onPress={() => onPressItem?.(item)}
      />
    ),
    [onPressItem]
  );

  const keyExtractor = useCallback(
    (item: Movie) => item.id,
    []
  );

  return (
    <View>
      <FlashList
        horizontal
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        estimatedItemSize={180}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
      />
    </View>
  );
}

export default memo(HorizontalCarousel);