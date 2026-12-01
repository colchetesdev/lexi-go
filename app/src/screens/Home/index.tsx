import { Animated, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ArrowUpRight, BarChart3, RotateCcw, Search, Sparkles, Volume2 } from "lucide-react-native";
import * as Speech from "expo-speech";
import Header from "@components/Header";
import AppBackground from "@components/AppBackground";
import BottomNav from "@components/BottomNav";
import GlassButton from "@components/GlassButton";
import TermTable from "@components/TermTable";
import { styles } from "./styles";
import { RootStackParamList } from "../../types/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useLanguage } from "../../context/LanguageContext";
import { getDailyWord } from "../../data/dailyWords";
import { wordCatalog } from "../../data/wordCatalog";
import { loadLearnedTerms } from "../../data/progress";
import { liquidGlassLight } from "../../styles/glass";
type Props = NativeStackScreenProps<RootStackParamList, "Home">;
export default function Home({ navigation }: Props) {
  const { t } = useLanguage();
  const dailyWord = getDailyWord();
  const [markedCount, setMarkedCount] = useState(0);
  const [progressError, setProgressError] = useState(false);
  const progressAnimation = useRef(new Animated.Value(0)).current;
  const entrance = useRef(new Animated.Value(0)).current;
  const totalWords = wordCatalog.length;
  const progress = totalWords > 0 ? Math.min(markedCount / totalWords, 1) : 0;
  const discoveredLabel = t("discoveredCount").replace("{{count}}", String(markedCount)).replace("{{total}}", String(totalWords));

  useEffect(() => {
    Animated.spring(entrance, { toValue: 1, speed: 14, bounciness: 3, useNativeDriver: true }).start();
  }, [entrance]);

  useEffect(() => {
    Animated.timing(progressAnimation, {
      toValue: progress,
      duration: 280,
      useNativeDriver: false,
    }).start();
  }, [progress, progressAnimation]);

  const loadProgress = useCallback(async () => {
    const result = await loadLearnedTerms();
    setProgressError(!result.ok);
    if (result.ok) setMarkedCount(result.data.length);
  }, []);

  useFocusEffect(useCallback(() => {
    loadProgress();
  }, [loadProgress]));

  const openDailyWord = () => navigation.push("Word", { term: dailyWord.term });
  const playDailyWord = async () => {
    await Speech.stop();
    Speech.speak(dailyWord.term, { language: "en-US" });
  };
  return <AppBackground style={styles.container}>
    <Header />
    <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.heroCard, { opacity: entrance, transform: [{ translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }, { scale: entrance.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) }] }]}>
        <View style={styles.wordHeading}>
          <View style={styles.eyebrow}><Sparkles color="#39284B" size={15}/><Text numberOfLines={1} style={styles.today}>{t("todayWordIs")}</Text></View>
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5} style={styles.word}>{dailyWord.term}</Text>
        </View>
        <View style={styles.soundRow}><GlassButton size={42} accessibilityLabel={t("playPronunciation")} onPress={playDailyWord} style={styles.soundButton}><Volume2 color="#39284B" size={21}/></GlassButton><TouchableOpacity accessibilityRole="button" accessibilityLabel={t("seeMore")} activeOpacity={0.75} style={[styles.seeMore, liquidGlassLight]} onPress={openDailyWord}><Text style={styles.seeMoreText}>{t("seeMore")}</Text><ArrowUpRight color="#39284B" size={18}/></TouchableOpacity></View>
        <View style={styles.progressDivider}/>
        <View style={styles.progressHeading}><Text style={styles.progressTitle}>{t("discoveredCount").split("{{")[0].trim() || t("relatedWords")}</Text><Text accessibilityRole={progressError ? "alert" : undefined} style={styles.progressLabel}>{progressError ? t("progressLoadError") : discoveredLabel}</Text></View>
        <View accessible accessibilityRole="progressbar" accessibilityLabel={discoveredLabel} accessibilityValue={{ min: 0, max: totalWords, now: markedCount, text: discoveredLabel }} style={styles.progressTrack}><Animated.View style={[styles.progressFill, { width: progressAnimation.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }]}/></View>
      </Animated.View>
      <Animated.View style={[styles.quickActions, { opacity: entrance, transform: [{ translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }]}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={t("openReview")} activeOpacity={0.78} style={[styles.quickAction, liquidGlassLight]} onPress={() => navigation.navigate("Review")}>
          <View style={[styles.actionIcon, styles.reviewIcon]}><RotateCcw color="#FFF" size={17}/></View><Text style={styles.quickActionText}>{t("dailyReview")}</Text><ArrowUpRight color="#8A6556" size={16}/>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={t("openStatistics")} activeOpacity={0.78} style={[styles.quickAction, liquidGlassLight]} onPress={() => navigation.navigate("Statistics")}>
          <View style={[styles.actionIcon, styles.statsIcon]}><BarChart3 color="#FFF" size={17}/></View><Text style={styles.quickActionText}>{t("statistics")}</Text><ArrowUpRight color="#8A6556" size={16}/>
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={{ opacity: entrance, transform: [{ translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] }}><TermTable title={t("relatedWords")} variant="related" rows={dailyWord.relatedTerms} compact embedded onRowPress={(term) => navigation.navigate("Word", { term })} /></Animated.View>
    </ScrollView><BottomNav navigation={navigation} active="home" />
  </AppBackground>;
}
