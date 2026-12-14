import { View, Text, FlatList, StyleSheet } from "react-native";
import Card from "./card";
import COLORS from "../constants/colors";

export default function Carousel({ title, books = [] }) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={books}
        horizontal
        keyExtractor={(item) => item.slug}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cardBox}>
            <Card
              title={item.title}
              slug={item.slug}
              author={item.author}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 10,
    marginHorizontal: 16,
  },
  list: {
    paddingHorizontal: 12,
    gap: 8,
  },
  cardBox: {
    width: 145,
  },
});
