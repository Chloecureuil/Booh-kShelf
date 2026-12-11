import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../../components/card";
import Filter from "../../components/filter";
import { getBooks } from "../../services/api";

export default function Catalog() {
  const [livres, setLivres] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const choisirCategorie = useCallback(async (category) => {
    try {
      setLoading(true);
      setError(null);
      const booksData = await getBooks(category.slug);
      setLivres(booksData);
    } catch (loadError) {
      console.error("Erreur lors du chargement des livres :", loadError);
      setLivres([]);
      setError("Impossible de charger cette catégorie.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <View style={styles.container}>
      <Filter onSelect={choisirCategorie} />
      {error && <Text>{error}</Text>}
      <FlatList
        data={livres}
        keyExtractor={(item) => item.slug}
        numColumns={3}
        contentContainerStyle={styles.bookList}
        ListEmptyComponent={
          loading ? <ActivityIndicator /> : <Text>Aucun livre trouve.</Text>
        }
        renderItem={({ item }) => (
          <Card title={item.title} slug={item.slug} author={item.author} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bookList: {
    paddingHorizontal: 8,
  },
});
