import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import SearchBar from "../../components/search_bar";
import Carousel from "../../components/carousel";
import Card from "../../components/card";
import ErrorMessage from "../../components/error_message";
import { getBooks } from "../../services/api";
import COLORS from "../../constants/colors";

function normalize(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export default function Index() {
  const [search, setSearch] = useState("");
  const [newsBooks, setNewsBooks] = useState([]);
  const [weekBooks, setWeekBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadBooks() {
    setLoading(true);
    setError(false);
    try {
      const fantasy = await getBooks("fantasy");
      const sciFi = await getBooks("science-fiction");

      const newest = [...fantasy]
        .sort((a, b) => (b.year || 0) - (a.year || 0))
        .slice(0, 12);

      const seen = new Set();
      const merged = [...fantasy, ...sciFi].filter((book) => {
        if (seen.has(book.slug)) return false;
        seen.add(book.slug);
        return true;
      });

      setNewsBooks(newest);
      setWeekBooks(sciFi.slice(0, 12));
      setAllBooks(merged);
    } catch (e) {
      console.log(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  const query = normalize(search);
  const searchResults = query
    ? allBooks
        .filter(
          (book) =>
            normalize(book.title).includes(query) ||
            normalize(book.author).includes(query)
        )
        .slice(0, 40)
    : [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : error ? (
        <ErrorMessage
          message="Could not load books."
          onRetry={loadBooks}
        />
      ) : query ? (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item.slug}
          numColumns={2}
          contentContainerStyle={styles.resultsList}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No books found.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.resultCell}>
              <Card
                title={item.title}
                slug={item.slug}
                author={item.author}
              />
            </View>
          )}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Carousel title="News" books={newsBooks} />
          <Carousel title="Week Selection" books={weekBooks} />
        </ScrollView>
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
    paddingBottom: 6,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.dark,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    paddingBottom: 28,
  },
  resultsList: {
    padding: 12,
  },
  resultCell: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    color: COLORS.gray,
    fontSize: 15,
    marginTop: 32,
  },
});
