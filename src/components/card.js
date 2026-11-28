import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { } from "typescript";

export default function Card() {

  return (
    <SafeAreaView style={styles.container} >
        <View style={styles.card}>
          <Text>Card 1</Text>
        </View>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor : "beige",
    height : 200,
    width : 140,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,

    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre pour Android
    elevation: 3,
  },
  button: {
    padding: 10,
    backgroundColor: '#ddd',
    alignItems: 'center',
  }
});
