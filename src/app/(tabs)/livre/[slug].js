import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { } from "typescript";

export default function Card() {
// Pour le pressable retrouver la syntaxe du onPress
  return (
    <SafeAreaView style={styles.container} >
        <View style={[styles.card, styles.button]}>
          <Text>Card</Text>
          <Text style={styles.title}>Title</Text>
          <Text style={styles.subtitle}>Type</Text>
        </View>
        <Pressable onPress={() => router.back()}>
          <Text> Back to home </Text>
        </Pressable>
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
  style: {
    fontSize : "bold",
    color : "black",
    padding : 10
  },
  subtitle : {
    fontSize : "italic",
    color : "grey",
    padding : 10
  },
  button: {
    padding: 10,
    alignItems: 'center',
  }
});
