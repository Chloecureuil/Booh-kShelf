import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import COLORS from "../constants/colors";

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Search a book...",
}) {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, Platform.OS === "web" && styles.inputWeb]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
      />
      {value.length > 0 && (
        <Pressable style={styles.clearButton} onPress={() => onChangeText("")}>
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
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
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
    color: COLORS.gray,
    fontWeight: "600",
  },
});
