import { StyleSheet } from "react-native";
import { liquidGlass } from "../../styles/glass";
export const styles = StyleSheet.create({ container: { flex: 1, height: "100%", minHeight: 0, overflow: "hidden", backgroundColor: "#242432" }, back: { position: "absolute", left: 12, zIndex: 2, width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", ...liquidGlass } });
