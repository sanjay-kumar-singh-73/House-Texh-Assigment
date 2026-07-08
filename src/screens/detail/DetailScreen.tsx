import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  View,
} from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";

import ScreenWrapper from "../../common/ScreenWrapper";
import AppText from "../../common/AppText";

import { Colors } from "../../theme";
import { RootStackParamList } from "../../navigation/navigationTypes";

import useDetail from "@/useDetail";

type DetailRouteProp = RouteProp<
  RootStackParamList,
  "Detail"
>;

export default function DetailScreen() {
  const route = useRoute<DetailRouteProp>();

  const { movieId } = route.params;

  const {
    movie,
    loading,
    error,
  } = useDetail(movieId);

  if (loading) {
    return (
      <ScreenWrapper>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator
            size="large"
            color={Colors.primary}
          />
        </View>
      </ScreenWrapper>
    );
  }

  if (error || !movie) {
    return (
      <ScreenWrapper>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <AppText
            center
            color={Colors.error}
          >
            {error ?? "Movie not found"}
          </AppText>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <AppText
          style={{
            fontSize: 28,
            fontWeight: "700",
            marginTop: 20,
          }}
        >
          {movie.title}
        </AppText>

        <AppText
          color={Colors.textSecondary}
          style={{
            marginTop: 8,
          }}
        >
          {movie.subtitle}
        </AppText>

        <AppText
          style={{
            marginTop: 20,
          }}
        >
          ⭐ {movie.rating}
        </AppText>

        <AppText
          style={{
            marginTop: 10,
          }}
        >
          ⏱ {movie.duration}
        </AppText>

        <AppText
          style={{
            marginTop: 20,
          }}
        >
          {movie.genres.join(" • ")}
        </AppText>
      </ScrollView>
    </ScreenWrapper>
  );
}