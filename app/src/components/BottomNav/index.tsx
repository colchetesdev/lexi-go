import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RotateCcw, Search, Dices } from "lucide-react-native";
import { Animated, StyleSheet, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { useEffect, useRef } from "react";
import { RootStackParamList } from "../../types/navigation";
import { useLanguage } from "../../context/LanguageContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { navGlass } from "../../styles/glass";

type Route = "home" | "history";
type Props = { navigation: NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>; active: Route };
export default function BottomNav({ navigation, active }: Props) {
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const lift = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(lift, { toValue: 1, speed: 13, bounciness: 3, useNativeDriver: true }).start(); }, [lift]);
  const navWidth = Math.max(0, Math.min(280, width - 24));
  const circleSize = Math.min(52, Math.max(44, Math.floor((navWidth - 32) / 3 / 4) * 4));
  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate("Home");
  };
  return <Animated.View style={[styles.container, navGlass, { width: navWidth, bottom: Math.max(12, insets.bottom + 12, Math.min(20, height * 0.025)), opacity: lift, transform: [{ translateY: lift.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }), scale: lift.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) }] }]}>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={t("previousScreen")} hitSlop={8} style={[styles.circle, { width: circleSize, height: circleSize, borderRadius: circleSize / 2 }]} onPress={goBack}><RotateCcw color="#FFF" size={24}/></TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={t("openSearch")} hitSlop={8} style={[styles.circle, { width: circleSize + 4, height: circleSize + 4, borderRadius: (circleSize + 4) / 2 }]} onPress={() => navigation.navigate("Search")}><Search color="#FFF" size={24}/></TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={t("openHistory")} accessibilityState={{ selected: active === "history" }} hitSlop={8} style={[styles.circle, active === "history" && styles.active, { width: circleSize, height: circleSize, borderRadius: circleSize / 2 }]} onPress={() => navigation.navigate("History")}><Dices color="#FFF" size={24}/></TouchableOpacity>
  </Animated.View>;
}
const styles = StyleSheet.create({ container: { position: "absolute", bottom: 20, alignSelf: "center", height: 64, borderRadius: 24, flexDirection: "row", alignItems: "center", justifyContent: "space-evenly" }, circle: { alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.1)", borderWidth: 1, borderColor: "rgba(255,255,255,0.05)" }, active: { backgroundColor: "#39284B", borderColor: "rgba(255,255,255,0.1)", borderWidth: 1 } });
