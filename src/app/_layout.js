import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function Layout() {
  return (
    <Stack style={styles.container}>
      <Stack.Screen name="(tabs)" style={styles.title} options={{ headerShown: true, title:"Booh'kShelf" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems:"center"
  },
  title: {
    justifyContent: "center",

  }
});
