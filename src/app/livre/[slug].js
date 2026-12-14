import { getBookCover, getBookDetails } from "@/services/api";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import COLORS from "../../constants/colors";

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
        {detail?.score?.value != null && (
          <Text style={styles.note}>
            Note : {detail.score.value}/{detail.score.scale}
            {detail.score.ratings != null ? ` (${detail.score.ratings} avis)` : ""}
          </Text>
        )}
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
    borderColor: COLORS.dark,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  author: {
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
  },
  note : {
    fontSize: 13,
    color: "black",
    marginBottom: 8,
  },
  bouton: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    color: "white",
    borderColor: COLORS.dark,
  },
  ecran: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  carte: {
    backgroundColor: COLORS.card,
    width: "75%",
    height: "75%",
    margin:200,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
});