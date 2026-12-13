import { useCallback, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../../components/card";
import Filter from "../../components/filter";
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
  const [inLibrary, setLibrary] = useState([]);
  const [read, setRead] = useState([]);

  const loadCategoryBooks = useCallback(async (slug) => {
      try {
        setLoading(true);
        setError("");
        const booksData = await getBooks(slug);
        setBooks(Array.isArray(booksData) ? booksData : []);
      } catch (loadError) {
        console.error("Erreur lors du chargement des livres :", loadError);
        setBooks([]);
        setError("Impossible de charger les livres.");
      } finally {
        setLoading(false);
      }
  }, []);

  const choisirCategorie = useCallback(
    (category) => {
      if (!category.slug) return;
      loadCategoryBooks(category.slug);
  }, [loadCategoryBooks]);

  useEffect(() => {
    loadCategoryBooks("fantasy");
  }, [loadCategoryBooks]);
  const query = normalize(search);
  const visibleBooks = query
    ? books.filter(
        (book) =>
          normalize(book.title).includes(query) ||
          normalize(book.author).includes(query),
      )
    : books.slice(0, 50);

  //Put the books in the Already read/ Not read
  useEffect(() => {
    async function loadRead() {
      try {
        const saved = await AsyncStorage.getItem("read");
        if (saved) {
          const parsed = JSON.parse(saved);
          setRead(parsed);
        }
      } catch (error) {
        console.error("Erreur lors du chargement de read");
      }
    }
    loadRead();
  }, []);

  const onRead = useCallback(
    async (slugBook) => {
      if (!slugBook) return;
      const updatedRead = read.includes(slugBook)
        ? read.filter((slug) => slug !== slugBook)
        : [...read, slugBook];
      setRead(updatedRead);

      try {
        await AsyncStorage.setItem('read', JSON.stringify(updatedRead));
      } catch (error) {
        console.error("Erreur lors de la sauvegarde de read");
      }
    },
    [read]
  )

  //Put the books in the library
  useEffect(() => {
    async function loadLibrary() {
      try {
        const saved = await AsyncStorage.getItem("inLibrary");
        if (saved) {
          const parsed = JSON.parse(saved);
          setLibrary(parsed);
        }
      } catch (error) {
        console.error("Erreur lors du chargement de la libraie");
      }
    }
    loadLibrary();
  }, []);

  const onLibrary = useCallback(
    async (slugBook) => {
      if (!slugBook) return;
      const updatedLibrary = inLibrary.includes(slugBook)
        ? inLibrary.filter((slug) => slug !== slugBook)
        : [...inLibrary, slugBook];

      setLibrary(updatedLibrary);

      try {
        await AsyncStorage.setItem('inLibrary', JSON.stringify(updatedLibrary));
      } catch (error) {
        console.error("Erreur lors de la sauvegarde de la libraie");
      }
    },
    [inLibrary]
  )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SearchBar value={search} onChangeText={setSearch} />
        <Filter onSelect={choisirCategorie} />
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
          keyExtractor={(item) => String(item.slug)}
          numColumns={3}
          contentContainerStyle={styles.bookList}
          ListEmptyComponent={
            <Text style={styles.infoText}>No books found.</Text>
          }
          renderItem={({ item }) => (
            <Card title={item.title} slug={item.slug} author={item.author}
              inLibrary={inLibrary.includes(item.slug)}
              OnLibrary={() => onLibrary(item.slug)}
              read={read.includes(item.slug)}
              OnRead={()=>onRead(item.slug)}
            />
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
  bookList: {
    paddingHorizontal: 8,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 16,
    paddingBottom:6,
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
  item: {
    fontSize: 15,
    // color: COLORS.dark,
    color: "red",
  },
});
