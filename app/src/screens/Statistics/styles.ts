import { StyleSheet } from "react-native";
import { pageGutter } from "../../styles/spacing";

export const styles = StyleSheet.create({
  container: { flex: 1, height: "100%", minHeight: 0, overflow: "hidden", backgroundColor: "#242432" },
  back: { position: "absolute", left: 12, zIndex: 2 },
  scroll: { flex: 1, minHeight: 0 },
  scrollContent: { paddingTop: 88, paddingBottom: 40 },
  card: { marginHorizontal: pageGutter, padding: 24, borderRadius: 24 },
  title: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 24, lineHeight: 32, textAlign: "center", marginBottom: 20 },
  statGrid: { flexDirection: "row", gap: 12, marginBottom: 32 },
  stat: { flex: 1, minHeight: 88, borderRadius: 16, backgroundColor: "rgba(57,40,75,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.32)", alignItems: "center", justifyContent: "center", paddingHorizontal: 8, backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" } as any,
  statValue: { color: "#FFF", fontFamily: "MontserratBold", fontSize: 24 },
  statLabel: { color: "#FFF", fontFamily: "MontserratRegular", fontSize: 12, lineHeight: 16, textAlign: "center", marginTop: 8 },
  sectionTitle: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 16, marginTop: 24, marginBottom: 12 },
  line: { minHeight: 44, borderTopWidth: 1, borderTopColor: "rgba(57,40,75,0.16)", flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  lineLabel: { color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 12, flexShrink: 1 },
  lineValue: { color: "#39284B", fontFamily: "MontserratBold", fontSize: 12, marginLeft: 12 },
  empty: { color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 12, lineHeight: 20, marginTop: 4 },
});
