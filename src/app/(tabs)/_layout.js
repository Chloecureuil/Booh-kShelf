import { Tabs } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{headerShown:false}}>
      <Tabs.Screen name="index" options={{
        title: "Discover",
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="compass-outline" size={size} color={color}/>
        ),
      }} />
      <Tabs.Screen name="library" options={{
        title: "Library",
        tabBarIcon: ({ color, size }) => (
          <Entypo name="book" size={size} color={color} />
        )

      }} />
      <Tabs.Screen name="catalog" options={{
        title: "Catalog",
        tabBarIcon: ({ color, size }) => (
          <Feather name="book-open" size={size} color={color} />
        )

      }} />
      <Tabs.Screen name="account" options={{
        title: "Account",
        tabBarIcon: ({ color, size }) => (
          <EvilIcons name="user" size={size} color={color} />
        ),
      }} />

    </Tabs>
  );
}
