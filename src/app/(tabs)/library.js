import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, FlatList, StyleSheet, Text, View, Pressable } from "react-native";
import Card from "../../components/card";
import { getBookDetails } from "../../services/api";
import COLORS from "../../constants/colors";

export default function Library() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [inLibrary, setLibrary] = useState([]);
  const [read, setRead] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [readFilter, setReadFilter] = useState(false);
  const [notReadFilter, setNotReadFilter] = useState(false);
  const [allFilter, setAllFilter] = useState(true);


  const loadStorageAndBooks = useCallback(async () => {
      try {
        setLoading(true);
        setError("");

        const [savedLibrary, savedRead] = await Promise.all([
          AsyncStorage.getItem("inLibrary"),
          AsyncStorage.getItem("read"),
        ]);

        const parsedLib = savedLibrary ? JSON.parse(savedLibrary) : [];
        const parsedRead = savedRead ? JSON.parse(savedRead) : [];

        const safeLib = Array.isArray(parsedLib) ? parsedLib : [];
        const safeRead = Array.isArray(parsedRead) ? parsedRead : [];

        setLibrary(safeLib);
        setRead(safeRead);
        const loadedBooks = await Promise.all(
          safeLib.map(async (slug) => {
            try {
              const detail = await getBookDetails(slug);
              const authorName =
                typeof detail?.author === "string"
                  ? detail.author
                  : detail?.author?.name ?? "";

              return {
                slug,
                title: detail?.title ?? slug,
                author: authorName,
              };
            } catch {
              return { slug, title: slug, author: "" };
            }
          })
        );
        setAllBooks(loadedBooks);
      } catch (err) {
        console.error("Erreur lors du chargement de la library :", err);
        setError("Impossible de charger la library");
      } finally {
        setLoading(false);
      }
  }, []);

    useFocusEffect(
      useCallback(() => {
        loadStorageAndBooks();
      }, [loadStorageAndBooks]),
    );

  //Books in the Already read/ Not read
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
  );

  //Books in the library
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
  );

  const visibleBooks = useMemo(() => {
      const libraryBooks = allBooks.filter((book) => inLibrary.includes(book.slug));
      if (readFilter === true) {
        return libraryBooks.filter((book) => read.includes(book.slug));
      }
      if (notReadFilter === true) {
        return libraryBooks.filter((book) => !read.includes(book.slug));
      }
      return libraryBooks;
    }, [allBooks, inLibrary, read, readFilter, notReadFilter]);


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={[styles.filter, allFilter && styles.filterSelected]} onPress={() => { setReadFilter(false); setAllFilter(true); setNotReadFilter(false); }}>
          <Text>All</Text>
        </Pressable>
        <Pressable style={[styles.filter, notReadFilter && styles.filterSelected]} onPress={() => { setReadFilter(false); setAllFilter(false); setNotReadFilter(true); }}>
          <Text>Not Read</Text>
        </Pressable>
        <Pressable style={[styles.filter, readFilter && styles.filterSelected]} onPress={() => { setReadFilter(true); setAllFilter(false); setNotReadFilter(false); }}>
          <Text>Read Only</Text>
        </Pressable>
      </View>
      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />
      ) : error ? (
        <Text style={styles.infoText}>{error}</Text>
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
            <Card
              title={item.title}
              slug={item.slug}
              author={item.author}
              inLibrary={inLibrary.includes(item.slug)}
              OnLibrary={() => onLibrary(item.slug)}
              read={read.includes(item.slug)}
              OnRead={() => onRead(item.slug)}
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
  header: {
    backgroundColor: COLORS.primary,
    padding: 16,
    paddingBottom:6,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.dark,
    flexDirection: "row"
  },
  bookList: {
    paddingHorizontal: 8,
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
    color: "red",
  },
  filter: {
    margin: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.secondary,
  },
  filterSelected: {
  backgroundColor: "#cccccc",
  },
});
