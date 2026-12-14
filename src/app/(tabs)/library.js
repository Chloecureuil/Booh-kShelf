import { useCallback, useMemo, useState,useEffect } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View, Pressable } from "react-native";
import Card from "../../components/card";
import { getBookDetails } from "../../services/api";
import { useLibrary } from "../../context/LibraryContext";
import COLORS from "../../constants/colors";

export default function Library() {
  const { inLibrary, read, ready } = useLibrary();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [allBooks, setAllBooks] = useState([]);
  const [readFilter, setReadFilter] = useState(false);
  const [notReadFilter, setNotReadFilter] = useState(false);
  const [allFilter, setAllFilter] = useState(true);


  const loadBooks = useCallback(async () => {
      try {
        setLoading(true);
        setError("");
        const loadedBooks = await Promise.all(
          inLibrary.map(async (slug) => {
            try {
              const detail = await getBookDetails(slug);
              const rawTitle = detail?.title;
              const rawAuthor =
                typeof detail?.author === "string"
                  ? detail.author
                  : detail?.author?.name;

              return {
                slug: String(slug),
                title: typeof rawTitle === "string" ? rawTitle : String(slug),
                author: typeof rawAuthor === "string" ? rawAuthor : "",
              };
            } catch {
              return { slug: String(slug), title: String(slug), author: "" };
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
  }, [inLibrary, ready]);

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

  const visibleBooks = useMemo(() => {
      const libraryBooks = allBooks.filter((book) => inLibrary.includes(book.slug));
      if (readFilter === true) {
        return libraryBooks.filter((book) => read.includes(book.slug));
      }
      if (notReadFilter === true) {
        return libraryBooks.filter((book) => !read.includes(book.slug));
      }
      return libraryBooks;
    }, [allBooks, inLibrary, read, readFilter, notReadFilter, allFilter]);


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
