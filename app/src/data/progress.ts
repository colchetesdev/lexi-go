import AsyncStorage from "@react-native-async-storage/async-storage";
import { CatalogWord, wordCatalog } from "./wordCatalog";

export const MARKED_WORDS_KEY = "@marked_words";
export const HISTORY_TERMS_KEY = "@history_terms";
export const REVIEWED_TERMS_KEY = "@reviewed_terms";

export type ProgressResult<T> = { ok: true; data: T } | { ok: false };

export async function getLearnedTerms(): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(MARKED_WORDS_KEY);
    const parsed = stored ? JSON.parse(stored) as unknown : [];
    if (!Array.isArray(parsed)) return [];

    const catalogTerms = new Set(wordCatalog.map((word) => word.term.toLowerCase()));
    return Array.from(new Set(parsed.filter((term): term is string => typeof term === "string" && catalogTerms.has(term.toLowerCase()))));
  } catch {
    return [];
  }
}

export async function loadLearnedTerms(): Promise<ProgressResult<string[]>> {
  try {
    const stored = await AsyncStorage.getItem(MARKED_WORDS_KEY);
    const parsed = stored ? JSON.parse(stored) as unknown : [];
    if (!Array.isArray(parsed)) return { ok: false };

    const catalogTerms = new Set(wordCatalog.map((word) => word.term.toLowerCase()));
    const terms = parsed.filter((term): term is string => typeof term === "string" && catalogTerms.has(term.toLowerCase()));
    return { ok: true, data: Array.from(new Set(terms.map((term) => term.toLowerCase()))) };
  } catch {
    return { ok: false };
  }
}

export async function getReviewedTermsForToday(date = new Date()): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(REVIEWED_TERMS_KEY);
    const parsed = stored ? JSON.parse(stored) as unknown : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return [];
    const key = localDateKey(date);
    const values = (parsed as Record<string, unknown>)[key];
    return Array.isArray(values) ? values.filter((term): term is string => typeof term === "string") : [];
  } catch {
    return [];
  }
}

export async function markTermsReviewed(terms: string[], date = new Date()): Promise<void> {
  try {
    const stored = await AsyncStorage.getItem(REVIEWED_TERMS_KEY);
    const parsed = stored ? JSON.parse(stored) as unknown : {};
    const state = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {};
    state[localDateKey(date)] = Array.from(new Set(terms.map((term) => term.toLowerCase())));
    const validKeys = Object.keys(state).sort().slice(-7);
    const recentState = Object.fromEntries(validKeys.map((key) => [key, state[key]]));
    await AsyncStorage.setItem(REVIEWED_TERMS_KEY, JSON.stringify(recentState));
  } catch {
    // Falha no histórico de revisão não deve impedir o estudo.
  }
}

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDailyReviewWords(learnedTerms: string[], date = new Date(), reviewedTerms: string[] = []): CatalogWord[] {
  const learned = wordCatalog.filter((word) => learnedTerms.some((term) => term.toLowerCase() === word.term.toLowerCase()));
  if (learned.length === 0) return [];

  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / (24 * 60 * 60 * 1000));
  const reviewed = new Set(reviewedTerms.map((term) => term.toLowerCase()));
  const unreviewed = learned.filter((word) => !reviewed.has(word.term.toLowerCase()));
  const candidates = unreviewed.length > 0 ? unreviewed : learned;
  const start = day % candidates.length;
  const reviewSize = Math.min(5, candidates.length);
  return Array.from({ length: reviewSize }, (_, index) => candidates[(start + index) % candidates.length]);
}

export async function getHistoryTerms(): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(HISTORY_TERMS_KEY);
    const parsed = stored ? JSON.parse(stored) as unknown : [];
    if (!Array.isArray(parsed)) return [];
    const catalogTerms = new Set(wordCatalog.map((word) => word.term.toLowerCase()));
    return parsed.filter((term): term is string => typeof term === "string" && catalogTerms.has(term.toLowerCase()));
  } catch {
    return [];
  }
}

export async function recordHistoryTerm(term: string): Promise<void> {
  try {
    const history = await getHistoryTerms();
    const normalizedTerm = term.toLowerCase();
    const withoutCurrent = history.filter((item) => item.toLowerCase() !== normalizedTerm);
    await AsyncStorage.setItem(HISTORY_TERMS_KEY, JSON.stringify([term, ...withoutCurrent].slice(0, 20)));
  } catch {
    // O histórico é complementar e não deve interromper a abertura do termo.
  }
}
