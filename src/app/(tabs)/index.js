import { Stack, router } from "expo-router";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "../../components/card";
import Carousel from "../../components/carousel";

const API_URL = "https://openbookrank.com/en/open-data";
const API_TEST = "https://openbookrank.com/api/v1/books/the-name-of-the-wind.json";

/*

useEffect(() => {
  charger();
}, []);

async function charger() {
  try {
    const reponse = await fetch(API_TEST);
    const data = await reponse.json();
    //const liste = data.results.map((p, i) => ({
    //  number: i + 1,
    //  title: p.title,
    //  type: p.type,
    //}));
    console.log("Données chargées avec succès :", data);
  } catch (erreur) {
    console.error("Impossible de charger les Images", erreur);
  }
}
*/
export default function Index() {

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
      <Stack.Screen options={{ title: "Booh'kShelf" }} />
      <FlatList
        //data={Filter.visibles}
        data={[
          { id: "1", title: "Livre 1", type: "Roman" },
          { id: "2", title: "Livre 2", type: "Fantasy" },
          { id: "3", title: "Livre 3", type: "Policier" },
          { id: "4", title: "Livre 4", type: "Science-fiction" },
          { id: "5", title: "Livre 5", type: "Roman" },
          { id: "6", title: "Livre 6", type: "Fantasy" },
          { id: "7", title: "Livre 7", type: "Policier" },
          { id: "8", title: "Livre 8", type: "Science-fiction" },
          { id: "9", title: "Livre 9", type: "Roman" },
        ]}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable 
            style={styles.cell}
            onPress={() => router.push(`/components/${item.id}`)}>
              <View style={styles.bookInfo}>
                <Card />
              </View>
          </Pressable>
        )}
        />
      <Carousel/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: { padding: 0, margin: 10 },
  cell: {
    flex: 1,
    padding: 0, 
    margin: 0,
    marginHorizontal: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookInfo: {
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    textAlign: "center",
  },
});
