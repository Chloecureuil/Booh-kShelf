import {
  StyleSheet,
  View
} from "react-native";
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
      <Carousel />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
  },
});
