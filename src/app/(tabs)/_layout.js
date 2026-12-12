import { Tabs } from "expo-router";
import { StyleSheet} from "react-native";
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import COLORS from "../../constants/colors";

export default function TabsLayout() {
  const colorI = ["white", "brown"];

  return (
  <Tabs screenOptions={{headerShown:false, tabBarActiveBackgroundColor: COLORS.icon, tabBarInactiveBackgroundColor:COLORS.layout}}>
      <Tabs.Screen name="index" options={{
        title: "Discover",
        tabBarIcon: ({size, focused }) => (
          <MaterialCommunityIcons name="compass-outline" size={size} color={focused ? COLORS.icon_active : COLORS.icon} />
        ),
        tabBarIconStyle: {
          color:"white"
        }
      }} />
      <Tabs.Screen name="library" options={{
        title: "Library",
        tabBarIcon: ({ size, focused }) => (
          <Entypo name="book" size={size} color={focused ? COLORS.icon_active : COLORS.icon} />
        )

      }} />
      <Tabs.Screen name="catalog" options={{
        title: "Catalog",
        tabBarIcon: ({ size, focused }) => (
          <Feather name="book-open" size={size} color={focused ? COLORS.icon_active : COLORS.icon} />
        )

      }} />
      <Tabs.Screen name="account" options={{
        title: "Account",
        tabBarIcon: ({ size, focused }) => (
          <EvilIcons name="user" size={size} color={focused ? COLORS.icon_active : COLORS.icon} />
        ),
      }} />

    </Tabs>
  );
}
