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

// import { AppProviders } from "@/providers";
import { AppProviders } from "./src/providers";

// import { RootNavigator } from "@/navigation";
import { RootNavigator } from "./src/navigation";

import { useAppFonts } from "./src/hooks/useAppFonts";

// import AppLoader from "@/components/common/AppLoader";
import AppLoader from "./src/common/AppLoader";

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