import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { skyColors } from '../game/colors';
import { StackGame } from '../game/engine';
import { feedbackForPlace, feedbackSelect } from '../haptics/feedback';
import {
  LOCALES,
  LOCALE_LABELS,
  isRtl,
  resolveLocale,
  t,
} from '../i18n/strings';
import {
  loadSettings,
  saveBest,
  saveHaptics,
  saveLanguage,
  type LanguagePref,
} from '../storage/settings';
import { StackScene } from './StackScene';

export function SkyStackApp() {
  const { width, height } = useWindowDimensions();
  const gameRef = useRef(new StackGame());
  const [, setFrame] = useState(0);
  const [best, setBest] = useState(0);
  const [hapticsOn, setHapticsOn] = useState(true);
  const [langPref, setLangPref] = useState<LanguagePref>('system');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const locale = resolveLocale(langPref);
  const rtl = isRtl(locale);
  const game = gameRef.current;

  useEffect(() => {
    let mounted = true;
    loadSettings().then((settings) => {
      if (!mounted) return;
      setBest(settings.best);
      setHapticsOn(settings.haptics);
      setLangPref(settings.language);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = Date.now();
    const loop = () => {
      const now = Date.now();
      gameRef.current.update((now - last) / 1000);
      last = now;
      setFrame((n) => (n + 1) % 1_000_000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const copy = useMemo(
    () => ({
      title: t(locale, 'title'),
      tagline: t(locale, 'tagline'),
      play: t(locale, 'play'),
      best: t(locale, 'best'),
      score: t(locale, 'score'),
      combo: t(locale, 'combo'),
      perfect: t(locale, 'perfect'),
      gameOver: t(locale, 'gameOver'),
      replay: t(locale, 'replay'),
      home: t(locale, 'home'),
      settings: t(locale, 'settings'),
      haptics: t(locale, 'haptics'),
      language: t(locale, 'language'),
      tapHint: t(locale, 'tapHint'),
      newBest: t(locale, 'newBest'),
      systemLanguage: t(locale, 'systemLanguage'),
    }),
    [locale],
  );

  const onTap = () => {
    if (game.status !== 'playing' || settingsOpen) return;
    const result = game.tap();
    if (!result) return;
    void feedbackForPlace(result.kind, hapticsOn);
    if (result.kind === 'miss') {
      const isRecord = game.score > best;
      setNewBest(isRecord);
      if (isRecord) {
        void saveBest(game.score).then(setBest);
      }
    }
  };

  const play = () => {
    void feedbackSelect(hapticsOn);
    setNewBest(false);
    setSettingsOpen(false);
    game.start();
  };

  const home = () => {
    void feedbackSelect(hapticsOn);
    setSettingsOpen(false);
    game.decorateMenu();
  };

  const sky = skyColors(game.status === 'menu' ? 12 : game.slabs.length);
  const padTop = Platform.OS === 'ios' ? 58 : 36;

  return (
    <Pressable style={styles.root} onPressIn={onTap}>
      <LinearGradient colors={sky} style={StyleSheet.absoluteFill} />
      <StatusBar style="light" />
      <StackScene game={game} width={width} height={height} />

      {game.status === 'playing' ? (
        <View
          style={[styles.hud, { paddingTop: padTop }, rtl ? styles.rtl : null]}
          pointerEvents="none"
        >
          <Text style={styles.score}>{game.score}</Text>
          {game.combo > 1 ? (
            <Text style={styles.combo}>
              {copy.combo} x{game.combo}
            </Text>
          ) : null}
          {game.flash === 'perfect' ? <Text style={styles.perfect}>{copy.perfect}</Text> : null}
          {game.score === 0 ? <Text style={styles.hint}>{copy.tapHint}</Text> : null}
        </View>
      ) : null}

      {game.status === 'menu' ? (
        <View style={[styles.overlay, { paddingTop: padTop }, rtl ? styles.rtl : null]} pointerEvents="box-none">
          <Text style={styles.logo}>{copy.title}</Text>
          <Text style={styles.tagline}>{copy.tagline}</Text>
          <Text style={styles.bestLine}>
            {copy.best} {best}
          </Text>
          <Pressable style={styles.playBtn} onPress={play}>
            <Text style={styles.playText}>{copy.play}</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn} onPress={() => setSettingsOpen(true)}>
            <Text style={styles.ghostText}>{copy.settings}</Text>
          </Pressable>
        </View>
      ) : null}

      {game.status === 'over' ? (
        <View style={[styles.overlay, { paddingTop: padTop }, rtl ? styles.rtl : null]} pointerEvents="box-none">
          <Text style={styles.overTitle}>{copy.gameOver}</Text>
          <Text style={styles.score}>{game.score}</Text>
          {newBest ? <Text style={styles.perfect}>{copy.newBest}</Text> : null}
          <Text style={styles.bestLine}>
            {copy.best} {best}
          </Text>
          <Pressable style={styles.playBtn} onPress={play}>
            <Text style={styles.playText}>{copy.replay}</Text>
          </Pressable>
          <Pressable style={styles.ghostBtn} onPress={home}>
            <Text style={styles.ghostText}>{copy.home}</Text>
          </Pressable>
        </View>
      ) : null}

      {settingsOpen ? (
        <View style={styles.sheetWrap} pointerEvents="auto">
          <Pressable style={styles.sheetDim} onPress={() => setSettingsOpen(false)} />
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{copy.settings}</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>{copy.haptics}</Text>
              <Switch
                value={hapticsOn}
                onValueChange={(value) => {
                  setHapticsOn(value);
                  void saveHaptics(value);
                  void feedbackSelect(value);
                }}
                trackColor={{ false: '#3a3352', true: '#7C5CFF' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={[styles.rowLabel, styles.langLabel]}>{copy.language}</Text>
            <View style={styles.langWrap}>
              <LangChip
                label={copy.systemLanguage}
                active={langPref === 'system'}
                onPress={() => {
                  setLangPref('system');
                  void saveLanguage('system');
                }}
              />
              {LOCALES.map((code) => (
                <LangChip
                  key={code}
                  label={LOCALE_LABELS[code]}
                  active={langPref === code}
                  onPress={() => {
                    setLangPref(code);
                    void saveLanguage(code);
                  }}
                />
              ))}
            </View>
          </View>
        </View>
      ) : null}
    </Pressable>
  );
}

function LangChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipOn]}>
      <Text style={[styles.chipText, active && styles.chipTextOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#12081F',
  },
  hud: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  rtl: {
    direction: 'rtl',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logo: {
    marginTop: 28,
    color: '#fff',
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: 1.2,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowRadius: 12,
  },
  tagline: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.86)',
    fontSize: 16,
    fontWeight: '600',
  },
  bestLine: {
    marginTop: 18,
    color: 'rgba(255,255,255,0.8)',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  playBtn: {
    marginTop: 28,
    backgroundColor: '#fff',
    paddingHorizontal: 54,
    paddingVertical: 16,
    borderRadius: 28,
  },
  playText: {
    color: '#1A0B2E',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 2,
  },
  ghostBtn: {
    marginTop: 14,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
  ghostText: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  score: {
    color: '#fff',
    fontSize: 56,
    fontWeight: '800',
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowRadius: 10,
  },
  combo: {
    marginTop: 2,
    color: '#FFE27A',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
  },
  perfect: {
    marginTop: 10,
    color: '#FFF6C7',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 3,
  },
  hint: {
    marginTop: 18,
    color: 'rgba(255,255,255,0.78)',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 6,
  },
  overTitle: {
    marginTop: 36,
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 3,
  },
  sheetWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  sheetDim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(8,4,18,0.45)',
  },
  sheet: {
    backgroundColor: '#1B1430',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 36,
  },
  sheetTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
    letterSpacing: 1.2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rowLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    fontWeight: '700',
  },
  langLabel: {
    marginBottom: 10,
  },
  langWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#2A2344',
  },
  chipOn: {
    backgroundColor: '#7C5CFF',
  },
  chipText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '700',
  },
  chipTextOn: {
    color: '#fff',
  },
});
