import React from "react";

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";

import { Colors } from "../../theme";

interface Props {
  children: React.ReactNode;
}

const ScreenWrapper = ({ children }: Props) => {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.background}
      />

      <View style={styles.container}>
        {children}
      </View>
    </SafeAreaView>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});