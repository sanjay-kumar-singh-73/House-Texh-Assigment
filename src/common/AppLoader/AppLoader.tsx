import React from "react";

import {
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { Colors } from "../../theme";

const AppLoader = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        color={Colors.primary}
        size="large"
      />
    </View>
  );
};

export default React.memo(AppLoader);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});