import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LocaleCode } from '../i18n/strings';

const BEST_KEY = '@skystack/best';
const HAPTICS_KEY = '@skystack/haptics';
const LANG_KEY = '@skystack/lang';

export type LanguagePref = 'system' | LocaleCode;

export interface Settings {
  best: number;
  haptics: boolean;
  language: LanguagePref;
}

export const DEFAULT_SETTINGS: Settings = {
  best: 0,
  haptics: true,
  language: 'system',
};

export async function loadSettings(): Promise<Settings> {
  try {
    const [best, haptics, language] = await Promise.all([
      AsyncStorage.getItem(BEST_KEY),
      AsyncStorage.getItem(HAPTICS_KEY),
      AsyncStorage.getItem(LANG_KEY),
    ]);
    return {
      best: best ? Math.max(0, parseInt(best, 10) || 0) : 0,
      haptics: haptics === null ? true : haptics === '1',
      language: (language as LanguagePref | null) ?? 'system',
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveBest(score: number): Promise<number> {
  const current = await loadSettings();
  const next = Math.max(current.best, score);
  await AsyncStorage.setItem(BEST_KEY, String(next));
  return next;
}

export async function saveHaptics(enabled: boolean): Promise<void> {
  await AsyncStorage.setItem(HAPTICS_KEY, enabled ? '1' : '0');
}

export async function saveLanguage(language: LanguagePref): Promise<void> {
  await AsyncStorage.setItem(LANG_KEY, language);
}
