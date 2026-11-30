import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const list = [
    { id: "1", title: "Book 1", type: "Type A" },
    { id: "2", title: "Book 2", type: "Type B" },
    { id: "3", title: "Book 3", type: "Type C" },
    { id: "4", title: "Book 4", type: "Type A" },
    { id: "5", title: "Book 5", type: "Type B" },
    { id: "6", title: "Book 6", type: "Type C" },
    { id: "7", title: "Book 7", type: "Type A" },
    { id: "8", title: "Book 8", type: "Type B" },
    { id: "9", title: "Book 9", type: "Type C" },
  ];


export default function Card() {
  return (
    <SafeAreaView style={styles.container}>
      {list.map((item) => (
        <View>
        <Pressable
          key={item.id}
          style={styles.card}
          onPress={() => router.push(`/${item.id}`)}
        >
        </Pressable>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.type}>{item.type}</Text>
        </View>  
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor : "beige",
    height : 170,
    width : 120,
    borderRadius: 12,
    padding: 16,
    margin: 8,

    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre pour Android
    elevation: 3,
  },
  title: {
    //flex: 1,
    color : "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  type: {
    fontSize: 14,
    fontStyle: "italic",
    color: "grey",
    alignItems: 'center',
  }
});
