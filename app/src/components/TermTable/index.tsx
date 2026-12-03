import { ArrowUpRight, History } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { useLanguage } from "../../context/LanguageContext";
import { categoryLabels, WordCategory, wordCatalog } from "../../data/wordCatalog";
import { glassSurface } from "../../styles/glass";
import { pageGutter } from "../../styles/spacing";

type Row = string | { term: string; category: WordCategory };
type Props = { title: string; rows: Row[]; variant: "related" | "history" | "results"; compact?: boolean; embedded?: boolean; top?: number; onRowPress?: (term: string) => void; onRowsScroll?: (offsetY: number) => void };
export default function TermTable({ title, rows, variant, compact = false, embedded = false, top, onRowPress, onRowsScroll }: Props) {
  const { language, t } = useLanguage();
  const { width, height } = useWindowDimensions();
  const cardWidth = Math.max(1, Math.min(344, width - pageGutter * 2));
  const cardTop = top ?? (compact ? 390 : 90);
  const snapToGrid = (value: number) => Math.round(value / 4) * 4;
  const cardHeight = compact ? snapToGrid(Math.min(248, Math.max(192, height * 0.34))) : snapToGrid(Math.min(536, Math.max(220, height - cardTop - 108)));
  const titleBarStyle = variant === "related" ? styles.relatedTitle : variant === "history" ? styles.historyTitle : styles.resultsTitle;
  return <View style={[styles.card, glassSurface, embedded ? styles.embeddedCard : { width: cardWidth, left: (width - cardWidth) / 2, top: cardTop, height: cardHeight }, embedded && { width: cardWidth, height: cardHeight }]}>
    <View style={[styles.titleBar, titleBarStyle]}>{variant === "history" && <History color="#FFF" size={20}/>}<Text style={styles.title}>{title}</Text></View>
    <View style={styles.headers}><Text style={styles.header}>{t("term")}</Text><Text style={styles.header}>{t("category")}</Text></View>
    <ScrollView style={styles.rows} contentContainerStyle={rows.length === 0 ? styles.emptyContainer : undefined} showsVerticalScrollIndicator={false} nestedScrollEnabled onScroll={(event) => onRowsScroll?.(event.nativeEvent.contentOffset.y)} scrollEventThrottle={16}>
      {rows.length === 0 ? <Text style={styles.empty}>{t("noResults")}</Text> : rows.map((row, index) => { const term = typeof row === "string" ? row : row.term; const catalogEntry = typeof row === "string" ? wordCatalog.find((word) => word.term.toLowerCase() === term.toLowerCase()) : undefined; const category = typeof row === "string" ? categoryLabels[catalogEntry?.category ?? "Back-end"][language] : categoryLabels[row.category][language]; return <TouchableOpacity key={`${term}-${index}`} accessibilityRole="button" accessibilityLabel={`${t("openTerm")}: ${term}`} style={styles.row} onPress={() => onRowPress?.(term)}><Text style={styles.cell}>{term}</Text><Text style={styles.cell}>{category}</Text><View pointerEvents="none" style={styles.action}><ArrowUpRight color="#FFF" size={14}/></View></TouchableOpacity>; })}
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({ card: { position: "absolute", borderRadius: 20, overflow: "hidden" }, embeddedCard: { position: "relative", alignSelf: "center", left: undefined, top: undefined, marginTop: 0 }, titleBar: { minHeight: 48, flexDirection: "row", gap: 12, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 12 }, relatedTitle: { backgroundColor: "rgba(57,40,75,0.94)", justifyContent: "flex-start" }, historyTitle: { backgroundColor: "rgba(57,40,75,0.94)" }, resultsTitle: { backgroundColor: "rgba(57,40,75,0.94)", justifyContent: "flex-start" }, title: { color: "#FFF", fontFamily: "MontserratBold", fontSize: 16, letterSpacing: 0.2, flexShrink: 1 }, headers: { height: 32, backgroundColor: "rgba(229,229,229,0.9)", flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, alignItems: "center", borderBottomWidth: 1, borderBottomColor: "rgba(57,40,75,0.18)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" } as any, header: { color: "#39284B", fontFamily: "MontserratSemibold", fontSize: 12, letterSpacing: 0.2 }, rows: { flex: 1, minHeight: 0 }, emptyContainer: { flexGrow: 1 }, row: { minHeight: 52, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "rgba(57,40,75,0.12)" }, cell: { flex: 1, minWidth: 0, color: "#1E1E1E", fontFamily: "MontserratRegular", fontSize: 12 }, empty: { color: "#39284B", fontFamily: "MontserratRegular", fontSize: 16, textAlign: "center", marginTop: 28 }, action: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#B9684D", borderWidth: 1, borderColor: "rgba(255,255,255,0.45)", alignItems: "center", justifyContent: "center" } });
