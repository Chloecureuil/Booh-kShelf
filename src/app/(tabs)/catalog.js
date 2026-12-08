import { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import SearchBar from "../../components/search_bar";
import { getBooks } from "../../services/api";
import COLORS from "../../constants/colors";

function normalize(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export default function Catalog() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await getBooks("fantasy");
        setBooks(data);
      } catch (e) {
        console.log(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadBooks();
  }, []);

  const query = normalize(search);
  const visibleBooks = query
    ? books.filter(
        (book) =>
          normalize(book.title).includes(query) ||
          normalize(book.author).includes(query),
      )
    : books.slice(0, 50);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />
      ) : error ? (
        <Text style={styles.infoText}>Could not load books.</Text>
      ) : (
        <FlatList
          data={visibleBooks}
          keyExtractor={(item) => item.slug}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.infoText}>No books found.</Text>
          }
          renderItem={({ item }) => (
            <Text style={styles.item}>
              {item.title} - {item.author}
            </Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.dark,
  },
  loader: {
    marginTop: 40,
  },
  infoText: {
    textAlign: "center",
    color: COLORS.gray,
    fontSize: 15,
    marginTop: 24,
  },
  list: {
    padding: 16,
    gap: 10,
  },
  item: {
    fontSize: 15,
    color: COLORS.dark,
  },
});
