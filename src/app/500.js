import { View, StyleSheet } from "react-native";
import { Stack, useRouter } from "expo-router";
import ErrorMessage from "../components/error_message";
import COLORS from "../constants/colors";

export default function ServerError() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Server error" }} />
      <ErrorMessage
        code="500"
        title="Internal Server Error"
        message="Something went wrong on the server. Please try again later."
        buttonText="Back to home"
        onRetry={() => router.replace("/")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
