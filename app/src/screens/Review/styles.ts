import { StyleSheet } from "react-native";
import { pageGutter } from "../../styles/spacing";

export const styles = StyleSheet.create({
  container: { flex: 1, height: "100%", minHeight: 0, overflow: "hidden", backgroundColor: "#242432" },
  back: { position: "absolute", left: 12, zIndex: 2 },
  scroll: { flex: 1, minHeight: 0 },
  scrollContent: { paddingTop: 88, paddingBottom: 40 },
  card: { marginHorizontal: pageGutter, padding: 24, borderRadius: 24 },
  title: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 24, lineHeight: 32, textAlign: "center" },
  description: { color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 16, lineHeight: 24, textAlign: "center", marginTop: 12, marginBottom: 20 },
  empty: { color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 16, lineHeight: 24, textAlign: "center", paddingVertical: 24 },
  row: { minHeight: 64, borderTopWidth: 1, borderTopColor: "rgba(57,40,75,0.16)", flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  rowText: { flex: 1, minWidth: 0 },
  term: { color: "#1E1E1E", fontFamily: "MontserratBold", fontSize: 16 },
  category: { color: "#39284B", fontFamily: "MontserratRegular", fontSize: 12, marginTop: 4 },
  action: { width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(57,40,75,0.9)", borderWidth: 1, borderColor: "rgba(255,255,255,0.28)", alignItems: "center", justifyContent: "center", marginLeft: 12 },
});
