// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.tsx to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });


import React from "react";

import { AppProviders } from "@/providers";

import { RootNavigator } from "@/navigation";

import { useAppFonts } from "@/hooks/useAppFonts";

import AppLoader from "@/components/common/AppLoader";

export default function App() {

  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {

    return <AppLoader />;

  }

  return (

    <AppProviders>

      <RootNavigator />

    </AppProviders>

  );

}