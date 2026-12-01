import { View, TextInput, Pressable, Text, StyleSheet, Platform } from "react-native";

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Rechercher un livre",
}) {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, Platform.OS === "web" && styles.inputWeb]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#7a7568"
      />
      {value.length > 0 && (
        <Pressable
          style={styles.clearButton}
          onPress={() => onChangeText("")}
        >
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f2e8",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: "#e2dec9",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
  },
  inputWeb: {
    outlineStyle: "none",
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  clearText: {
    fontSize: 14,
    color: "#7a7568",
    fontWeight: "600",
  },
});
