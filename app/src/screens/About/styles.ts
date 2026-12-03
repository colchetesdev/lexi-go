import { StyleSheet } from "react-native";
import { pageGutter } from "../../styles/spacing";

export const styles = StyleSheet.create({
  container: { flex: 1, height: "100%", minHeight: 0, overflow: "hidden", backgroundColor: "#242432" },
  back: { position: "absolute", top: 80, left: 12 },
  scroll: { flex: 1, minHeight: 0 },
  scrollContent: { paddingTop: 88, paddingBottom: 40 },
  card: { marginHorizontal: pageGutter, padding: 24, borderRadius: 24 },
  icon: { alignSelf: "center", width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(57,40,75,0.9)", borderWidth: 1, borderColor: "rgba(255,255,255,0.3)", marginBottom: 16 },
  title: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 24, lineHeight: 32, textAlign: "center" },
  description: { color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 16, lineHeight: 24, textAlign: "left", marginTop: 16 },
  divider: { height: 1, backgroundColor: "rgba(57,40,75,0.2)", marginVertical: 24 },
  sectionTitle: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 16 },
  item: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginTop: 16, padding: 12, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.24)", borderWidth: 1, borderColor: "rgba(255,255,255,0.36)" },
  itemText: { flex: 1, color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 16, lineHeight: 24 },
  audienceHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
});
