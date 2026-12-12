import { View, Text, Pressable, StyleSheet } from "react-native";
import COLORS from "../constants/colors";

export default function ErrorMessage({
  code = "500",
  title = "Server error",
  message = "Something went wrong. Please try again later.",
  onRetry,
  buttonText = "Try again",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {code && <Text style={styles.code}>{code}</Text>}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        {onRetry && (
          <Pressable style={styles.button} onPress={onRetry}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
    padding: 24,
    alignItems: "center",
  },
  code: {
    fontSize: 48,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.dark,
    marginTop: 4,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
  },
  buttonText: {
    fontWeight: "bold",
    color: COLORS.dark,
    fontSize: 14,
  },
});
