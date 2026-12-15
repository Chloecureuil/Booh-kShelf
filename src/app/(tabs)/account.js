import { useState, useEffect, useMemo, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import COLORS from "../../constants/colors";
import { useLibrary } from "../../context/LibraryContext";


export default function Account() {
  const { inLibrary, read, resetLibrary } = useLibrary();
  const [name, setName] = useState("Reader");
  const [newName, setNewName] = useState("");
  const [editing, setEditing] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const libraryCount = inLibrary.length;

  const readCount = useMemo(
    () => inLibrary.filter((slug) => read.includes(slug)).length,
    [inLibrary, read]
  );

  const notReadCount = useMemo(() => inLibrary.filter((slug) => !read.includes(slug)).length,
    [inLibrary, read]);

  const readingStat = libraryCount === 0 ? 0 : ((readCount / libraryCount) * 100);

  const resetAccount = useCallback(async () => {
    try {
      await AsyncStorage.removeItem("username");
      await resetLibrary();
      setName("Reader");
    } catch (err) {
      console.error("Erreur lors de la réinitialisation :", err);
    }
  }, [resetLibrary]);

  const handleLibraryReset = () => {
    Alert.alert("Delete Library", "Do you really want to delete all the books in your library ?",
      [{
        text: "Cancel", style: "cancel"
      },
      { text: "I'm sure", style: "destructive", onPress: () => resetLibrary(), },
      ]);
  };

  const handleAccountReset = () => {
    Alert.alert("Delete Account", "Do you really want to delete your account ?",
      [{
        text: "Cancel", style: "cancel"
      },
      { text: "I'm sure", style: "destructive", onPress: () => resetAccount(), },
      ]);
  };

  useEffect(() => {
    async function loadData() {
      try {
        const savedName = await AsyncStorage.getItem("username");
        if (savedName) {
          setName(savedName);
        }
        const savedFavs = await AsyncStorage.getItem("favorites");
        if (savedFavs) {
          setFavorites(JSON.parse(savedFavs));
        }
      } catch (e) {
        console.log(e);
      }
    }
    loadData();
  }, []);

  async function saveName() {
    if (newName.trim() === "") return;
    try {
      await AsyncStorage.setItem("username", newName.trim());
      setName(newName.trim());
      setEditing(false);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner} />

      <View style={[styles.card, styles.profileCard]}>
        <Text style={styles.title}>Account</Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name[0].toUpperCase()}</Text>
        </View>

        {editing ? (
          <View style={styles.editBox}>
            <TextInput
              style={[styles.input, Platform.OS === "web" && styles.inputWeb]}
              value={newName}
              onChangeText={setNewName}
              placeholder="Your username"
              placeholderTextColor={COLORS.gray}
            />
            <Pressable style={styles.button} onPress={saveName}>
              <Text style={styles.buttonText}>Save</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.nameBox}>
            <Text style={styles.username}>{name}</Text>
            <Pressable
              style={styles.editButton}
              onPress={() => {
                setNewName(name);
                setEditing(true);
              }}
            >
              <Text style={styles.buttonText}>Edit name</Text>
              </Pressable>
          </View>
        )}
      </View>

      <Text style={styles.sectionTitle}>Your statistic</Text>
      <View style={[styles.card, styles.statCard]}>
        <View style={{alignItems:"center", marginBottom:5}}><Text style={styles.stat}>You've read {readingStat.toFixed(2)}% of your library !</Text></View>
        <Text style={styles.favAuthor}>That's : </Text>
        <Text style={styles.favAuthor}> - {libraryCount} of books in your library</Text>
        <Text style={styles.favAuthor}> - {readCount} happy books already read</Text>
        <Text style={styles.favAuthor}> - {notReadCount} sad books waiting to be read</Text>
      </View>


      <Text style={styles.sectionTitle}>Favorites</Text>

      {favorites.length === 0 ? (
        <View style={[styles.card, styles.favCard]}>
          <View style={styles.bookCover}>
            <Text style={styles.bookText}>Book</Text>
          </View>
          <View style={styles.favInfo}>
            <Text style={styles.favTitle}>No favorites yet</Text>
            <Text style={styles.favAuthor}>
              Mark books as Liked in the catalog to see them here.
            </Text>
          </View>
        </View>
      ) : (
        favorites.map((book, index) => (
          <View key={book.id || index} style={[styles.card, styles.favCard]}>
            {book.cover ? (
              <Image source={{ uri: book.cover }} style={styles.bookCover} />
            ) : (
              <View style={styles.bookCover}>
                <Text style={styles.bookText}>Book</Text>
              </View>
            )}
            <View style={styles.favInfo}>
              <Text style={styles.favTitle}>{book.title}</Text>
              <Text style={styles.favAuthor}>{book.author}</Text>
            </View>
          </View>
        ))
      )}

      <Text style={styles.sectionTitle}>Your account</Text>
      <View style={[styles.card, styles.statCard]}>
        <Pressable onPress={handleLibraryReset} style={styles.deleteButton}>
          <Text style={styles.reset}>Delete your library</Text>
        </Pressable>
        <Pressable onPress={handleAccountReset} style={styles.deleteButton}>
          <Text style={styles.reset}>Delete your account</Text>
        </Pressable>
      </View>


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  banner: {
    height: 90,
    backgroundColor: COLORS.primary,
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.dark,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
    padding: 20,
    marginHorizontal: 16,
  },
  profileCard: {
    marginTop: -55,
    alignItems: "center",
    minHeight: 220,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.secondary,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  nameBox: {
    alignItems: "center",
    gap: 10,
  },
  username: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  editBox: {
    width: "100%",
    gap: 10,
    alignItems: "center",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
    paddingHorizontal: 14,
    height: 42,
    fontSize: 15,
    color: COLORS.dark,
  },
  inputWeb: {
    outlineStyle: "none",
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
  },
  editButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
  },
  buttonText: {
    fontWeight: "bold",
    color: COLORS.dark,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.dark,
    marginTop: 28,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  statCard: {
    flexDirection: "column",
  },
  stat: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.dark,
    justifyContent:"center"
  },
  favCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  bookCover: {
    width: 84,
    height: 118,
    borderRadius: 14,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  bookText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.dark,
  },
  favInfo: {
    flex: 1,
    gap: 6,
  },
  favTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  favAuthor: {
    fontSize: 14,
    color: COLORS.gray,
  },
  reset: {
    fontSize: 14,
    color: "red",
    fontWeight:"bold"
  },
  deleteButton: {
  paddingVertical: 8,
  paddingHorizontal: 16,
  margin: 5,
  borderRadius: 12,
  borderWidth: 1.5,
  borderColor: COLORS.dark,
  backgroundColor: "lightgrey"
  }
});
