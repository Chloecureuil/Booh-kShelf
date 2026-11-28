import { StyleSheet, View } from "react-native";
import Card from "../../components/card";
import Carousel from "../../components/carousel";

export default function Index() {
  return (
    <View style={styles.container}>
      <Card/>
      <Carousel/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 100, //A enlever plus tard pitié -> TODO
    alignItems: "center",
    justifyContent: "center",
  },
});
