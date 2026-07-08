import React, { memo } from "react";
import { View } from "react-native";
import SkeletonContent from "react-native-skeleton-content";

export default memo(function MovieSkeleton() {
  return (
    <View style={{ paddingHorizontal: 16 }}>
      <SkeletonContent
        isLoading={true}
        boneColor="#2A2A2A"
        highlightColor="#3A3A3A"
        layout={[
          {
            key: "poster",
            width: 170,
            height: 250,
            borderRadius: 20,
          },
          {
            key: "title",
            width: 120,
            height: 18,
            marginTop: 12,
          },
          {
            key: "subtitle",
            width: 90,
            height: 14,
            marginTop: 8,
          },
        ]}
      />
    </View>
  );
});