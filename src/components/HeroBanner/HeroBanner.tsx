import React, { memo, useRef, useState } from "react";
import { View } from "react-native";
import Carousel from "react-native-reanimated-carousel";

import {
  SCREEN_WIDTH,
  moderateScale,
} from "../../utils/responsive";

import HeroBannerItem from "./HeroBannerItem";
import Pagination from "./Pagination";
import { HeroBannerItemType } from "./types";

interface Props {
  data: HeroBannerItemType[];
}

function HeroBanner({ data }: Props) {
  const progress = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View
      style={{
        marginTop: moderateScale(18),
      }}
    >
      <Carousel
        loop
        autoPlay
        autoPlayInterval={4000}
        width={SCREEN_WIDTH}
        height={moderateScale(260)}
        data={data}
        pagingEnabled
        snapEnabled
        scrollAnimationDuration={900}
        onProgressChange={(_, absoluteProgress) => {
          progress.current = absoluteProgress;
          setActiveIndex(Math.round(absoluteProgress));
        }}
        renderItem={({ item }) => (
          <HeroBannerItem item={item} />
        )}
      />

      <Pagination
        total={data.length}
        activeIndex={activeIndex}
      />
    </View>
  );
}

export default memo(HeroBanner);