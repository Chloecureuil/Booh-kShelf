import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getCategories } from "../services/api";
import COLORS from "@/constants/colors";

export default function Filter({ onSelect }) {
  const [categories, setCategories] = useState([]);
  const [chosenCategory, setChosenCategory] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData);
        if (categoriesData.length > 0) {
          const firstCategory = categoriesData[0];
          setChosenCategory(firstCategory);
          onSelect(firstCategory);
        }
      } catch (loadError) {
        console.error("Erreur lors du chargement des catégories :", loadError);
        setError("Impossible de charger les catégories.");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, [onSelect]);

  function choisirCategorie(category) {
    setChosenCategory(category);
    onSelect(category);
  }

  if (loading) {
    return (
      <View style={styles.status}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.status}>
        <Text>{error}</Text>
      </View>
    );
  }

  if (categories.length === 0) {
    return (
      <View style={styles.status}>
        <Text>Aucune catégorie disponible.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map((category) => (
          <Pressable
            key={category.slug}
            onPress={() => choisirCategorie(category)}
            style={[
              styles.category,
              chosenCategory?.slug === category.slug && styles.categorySelected,
            ]}
          >
            <Text>{category.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop:5
  },
  status: {
    alignItems: "center",
    padding: 8,
  },
  categories: {
    alignItems: "center",
    paddingHorizontal: 8,
  },
  category: {
    margin: 4,
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.secondary,
  },
  categorySelected: {
  backgroundColor: "#cccccc",
  },
});
