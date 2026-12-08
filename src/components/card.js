import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import getBooks, { getCategories } from "../services/api";

export default function Card() {

  const [livres, setLivres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categorieChoisie, setCategorieChoisie] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData);
        if (categoriesData.length > 0) {
          const firstCategory = categoriesData[0];
          setCategorieChoisie(firstCategory);
          //console.log("First Category:", firstCategory);
          const booksData = await getBooks(firstCategory.toLowerCase());
          //console.log("BooksData:", booksData);
          setLivres(booksData);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des données :", error);
      }finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);
  



  // const visibleBooks = categorieChoisie
  //   ? books.filter(
  //       (book) =>
  //         book.title
  //     )
  //   : books.categorie.title;

  // return (
  //   <View style={styles.container}>
  //     <View style={styles.header}>
  //       <SearchBar value={search} onChangeText={setSearch} />
  //     </View>

  //     {loading ? (
  //       <ActivityIndicator
  //         size="large"
  //         color={COLORS.primary}
  //         style={styles.loader}
  //       />
  //     ) : error ? (
  //       <Text style={styles.infoText}>Could not load books.</Text>
  //     ) : (
  //       <FlatList
  //         data={visibleBooks}
  //         keyExtractor={(item) => item.slug}
  //         contentContainerStyle={styles.list}
  //         ListEmptyComponent={
  //           <Text style={styles.infoText}>No books found.</Text>
  //         }
  //         renderItem={({ item }) => (
  //           <Text style={styles.item}>
  //             {item.title} - {item.author}
  //           </Text>
  //         )}
  //       />
  //     )}
  //   </View>
  // );







  return (

      
  

    // <SafeAreaView style={styles.container}>
    //   {list.map((item) => (
    //     <View>
    //     <Pressable
    //       key={item.id}
    //       style={styles.card}
    //       onPress={() => router.push(`/${item.id}`)}
    //     >
    //     </Pressable>
    //       <Text style={styles.title}>{item.title}</Text>
    //       <Text style={styles.type}>{item.type}</Text>
    //     </View>  
    //   ))}
    //</SafeAreaView>
  
    <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
        {loading ? (
    <ActivityIndicator size="large" color="#0000ff" />
   ) : error ? (
    <Text>Could not load books.</Text>
  ) : (
      <Pressable
        key={categorie}
        style={[styles.categoryButton, categorieChoisie === categorie && styles.selectedCategory]}
        onPress={() => getBooks(categorie)}
      >
        <Text style={[styles.categoryText, categorieChoisie === categorie && styles.selectedCategoryText]}>
          {categorie}
        </Text>
      </Pressable>
        )
      }
      </ScrollView>
      <FlatList
        data={livres}
        keyExtractor={(item) => item.slug}
        numColumns={3}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable 
            style={styles.cell}
            onPress={() => router.push(`/livre/${item.slug}`)}>
              <View style={styles.bookInfo}>
                <Card />
              </View>
          </Pressable>
        )}
        />
    </SafeAreaView> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor : "beige",
    height : 170,
    width : 120,
    borderRadius: 12,
    padding: 16,
    margin: 8,

    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre pour Android
    elevation: 3,
  },
  title: {
    //flex: 1,
    color : "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  type: {
    fontSize: 14,
    fontStyle: "italic",
    color: "grey",
    alignItems: 'center',
  }
});
