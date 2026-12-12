import { Stack } from "expo-router";
import { StyleSheet, Image, View } from "react-native";
import COLORS from "@/constants/colors";

export default function Layout() {
  return (
    <Stack
     screenOptions={{headerStyle:{backgroundColor:COLORS.layout}, headerTitleAlign:"center"}}>
      <Stack.Screen name="(tabs)"
      options={{
        headerShown: true,
        headerShadowVisible: false,
        headerTitle:()=>(
            <Image
            source={require("../../assets/images/logo_booh.png")}
            style={styles.logo}
          />
        )
    }}
    />
    </Stack>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 100,
    height: 50,
  }
});
