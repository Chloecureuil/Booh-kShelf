import COLORS from "@/constants/colors";
import { getBookCover } from "@/services/api";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useLibrary } from "../context/LibraryContext";

export default function Card({ title, slug, author }) {
  const { inLibrary, read, OnLibrary, OnRead } = useLibrary();

    const isInLibrary = inLibrary.includes(slug);
    const isRead = read.includes(slug);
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
        <Text style={styles.title}>{typeof title==="string"? title : ""}</Text>
        <Text style={styles.author}>{typeof author==="string"?author:""}</Text>
        <View style={{ marginTop: 5 }}>
          <Pressable style={styles.button} onPress={()=>OnLibrary(slug)}>
            <Text style={styles.buttonText}>{!isInLibrary ? "Add to library" : "Remove from library"}</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={()=>OnRead(slug)}>
            <Text style={styles.buttonText}>{isRead ? "Already Read" : "Not Read"}</Text>
          </Pressable>
        </View>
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
  },
  button: {
    borderRadius: 6,
    borderColor: COLORS.gray,
    borderWidth: 2,
    margin: 3,
    padding: 2,
    alignItems: "center",
  },
  buttonText: {
    fontSize:13
  }
});
