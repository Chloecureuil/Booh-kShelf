import {
  StyleSheet,
  View
} from "react-native";
import Card from "../../components/card";
import Carousel from "../../components/carousel";


const API_URL = "https://openbookrank.com/en/open-data";
const API_TEST = "https://openbookrank.com/api/v1";

export default function Index() {

  // const [visibles, setVisibles] = useState(null);
  // const [rightCategory, setRightCategory] = useState(true);
  //const filtre = rightCategory
  //  ? visibles.filter((livre) => rightCategory.includes(livre.slug))
  //  : visibles;

  return (
    <View>
      <Card />
      <Carousel />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: { padding: 0, margin: 10 },
  categories: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: "#eeeeee",
  },
  selectedCategory: {
    backgroundColor: "#333333",
  },
  categoryText: {
    color: "#333333",
  },
  selectedCategoryText: {
    color: "#ffffff",
  },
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
  author: {
    textAlign: "center",
  },
});
