import React from "react";

import { View } from "react-native";

import AppText from "@/components/common/AppText";

export default function SplashScreen(){

return(

<View

style={{

flex:1,

justifyContent:"center",

alignItems:"center",

}}

>

<AppText>

Splash Screen

</AppText>

</View>

);

}