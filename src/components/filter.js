import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Filter() {
  const [selected, setSelected] = useState([]);
  const [bonType, setBonType] = useState(true);

  const visibles = bonType
    ? list.filter((p) => selected.includes(p.id))
    : list;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.filter} />
      <Pressable onPress={() => router.back()}>
        <Text> Back to home </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filter: {
    backgroundColor : "grey",
    borderRadius: 12,
    borderColor: "black",
  },
  title: {
    //flex: 1,
    fontSize : "bold",
    color : "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    fontStyle: "italic",
    color: "grey",
    alignItems: 'center',
  }
});
