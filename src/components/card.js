import { getBookCover } from "@/services/api";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ title, slug, author }) {
  return (
    <Pressable
      style={styles.card}
      disabled={!slug}
      onPress={() => router.push({ pathname: "/livre/[slug]", params: { slug } })}
    >
      <View style={styles.bookInfo}>
        {slug && (
          <Image
            source={{ uri: getBookCover(slug) }}
            style={styles.cover}
            resizeMode="cover"
          />
        )}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.author}>{author}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "beige",
    borderRadius: 12,
    padding: 8,
    margin: 4,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bookInfo: {
    width: "100%",
    alignItems: "center",
  },
  cover: {
    width: "100%",
    height: 140,
    borderRadius: 8,
  },
  title: {
    color: "black",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 8,
  },
  author: {
    color: "grey",
    fontSize: 13,
    textAlign: "center",
    marginTop: 5,
  }
});
