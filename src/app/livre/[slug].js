import { getBookCover, getBookDetails } from "@/services/api";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function BookDetails() {
  const { slug } = useLocalSearchParams();
  const [detail, setDetail] = useState(null);

  async function charger() {
    const data = await getBookDetails(slug);
    setDetail(data);
  }

  useEffect(() => {
    charger();
  }, [slug]);

  const title = detail?.title || slug;
  let author;
  if (typeof detail?.author === "string") {
    author = detail.author;
  } else {
    author = detail?.author?.name;
  }

  if (detail == null) {
    return <ActivityIndicator size="large" color={"black"} />;
  }

  return (
    <View style={styles.ecran}>
      <View style={[{ alignItems: "center", padding: 24 }, styles.carte]}>
        <Stack.Screen options={{ title }} />
        <Image
            source={{ uri: getBookCover(slug) }}
            style={styles.cover}
            resizeMode="cover"
          />
        <Text style={styles.title}>{title}</Text>
        {author ? <Text style={styles.author}>{author}</Text> : null}
        <Pressable onPress={() => router.back()}>
          <Text style={styles.bouton}>Back to Home</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    width: 200,
    height: 300,
    borderRadius: 16,
    padding: 16,
    margin: 20,
    borderWidth: 2,
    borderColor: "black",
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color : "black"
  },
  author: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  bouton: {
    alignSelf: "flex-start",
    backgroundColor: "#3B5BDB",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    color: "white"
  },
  ecran: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F7"
  },
  carte: {
    width: "75%",
    height: "75%",
    margin:200,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
});