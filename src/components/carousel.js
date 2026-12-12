import { useRef } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { } from "typescript";

export default function Carousel() {

  const trackRef = useRef(null);
  const handleNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollLeft += 400;
    }
  };

  const handlePrev = () => {
    if (trackRef.current) {
      trackRef.current.scrollLeft -= 400;
    }
  };


  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  
  return (
    <SafeAreaView style={styles.container} >
      <ScrollView style={styles.carousel}
        ref={trackRef}
        horizontal
        pagingEnabled // Colle les cards
        showsHorizontalScrollIndicator={true} //La barre en bas du carousel
      >
        <View style={styles.slide}>
          <Text>Slide 1</Text>
        </View>
        <View style={styles.slide}>
          <Text>Slide 2</Text>
        </View>
        <View style={styles.slide}>
          <Text>Slide 3</Text>
        </View>
      </ScrollView>      
    </SafeAreaView>

);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  carousel: {
    width: '100%',
  },
  slide: {
    width: 400, // Largeur d'une slide
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
  },
  button: {
    padding: 10,
    backgroundColor: '#ddd',
    alignItems: 'center',
  }
});
