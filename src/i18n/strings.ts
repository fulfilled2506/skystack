import { getLocales } from 'expo-localization';

export const LOCALES = [
  'en',
  'ko',
  'ja',
  'zh',
  'es',
  'pt',
  'ar',
  'de',
  'fr',
  'hi',
  'id',
  'vi',
  'ru',
  'tr',
] as const;

export type LocaleCode = (typeof LOCALES)[number];

export type MessageKey =
  | 'title'
  | 'tagline'
  | 'play'
  | 'best'
  | 'score'
  | 'combo'
  | 'perfect'
  | 'gameOver'
  | 'replay'
  | 'home'
  | 'settings'
  | 'haptics'
  | 'language'
  | 'tapHint'
  | 'newBest'
  | 'systemLanguage';

const dict: Record<LocaleCode, Record<MessageKey, string>> = {
  en: {
    title: 'SkyStack',
    tagline: 'Tap. Stack. Perfect.',
    play: 'PLAY',
    best: 'BEST',
    score: 'SCORE',
    combo: 'COMBO',
    perfect: 'PERFECT',
    gameOver: 'GAME OVER',
    replay: 'AGAIN',
    home: 'HOME',
    settings: 'SETTINGS',
    haptics: 'Haptics',
    language: 'Language',
    tapHint: 'TAP',
    newBest: 'NEW BEST',
    systemLanguage: 'System',
  },
  ko: {
    title: 'SkyStack',
    tagline: '탭하고, 쌓고, 완벽하게.',
    play: '시작',
    best: '최고',
    score: '점수',
    combo: '콤보',
    perfect: '퍼펙트',
    gameOver: '게임 오버',
    replay: '다시',
    home: '홈',
    settings: '설정',
    haptics: '진동',
    language: '언어',
    tapHint: '탭',
    newBest: '신기록',
    systemLanguage: '시스템',
  },
  ja: {
    title: 'SkyStack',
    tagline: 'タップして、積んで、完璧に。',
    play: 'スタート',
    best: 'ベスト',
    score: 'スコア',
    combo: 'コンボ',
    perfect: 'パーフェクト',
    gameOver: 'ゲームオーバー',
    replay: 'もう一度',
    home: 'ホーム',
    settings: '設定',
    haptics: '振動',
    language: '言語',
    tapHint: 'タップ',
    newBest: '新記録',
    systemLanguage: 'システム',
  },
  zh: {
    title: 'SkyStack',
    tagline: '点按。堆叠。完美。',
    play: '开始',
    best: '最高',
    score: '分数',
    combo: '连击',
    perfect: '完美',
    gameOver: '游戏结束',
    replay: '再来',
    home: '主页',
    settings: '设置',
    haptics: '震动',
    language: '语言',
    tapHint: '点按',
    newBest: '新纪录',
    systemLanguage: '系统',
  },
  es: {
    title: 'SkyStack',
    tagline: 'Toca. Apila. Perfecto.',
    play: 'JUGAR',
    best: 'MEJOR',
    score: 'PUNTOS',
    combo: 'COMBO',
    perfect: 'PERFECTO',
    gameOver: 'FIN',
    replay: 'OTRA',
    home: 'INICIO',
    settings: 'AJUSTES',
    haptics: 'Vibración',
    language: 'Idioma',
    tapHint: 'TOCA',
    newBest: 'RÉCORD',
    systemLanguage: 'Sistema',
  },
  pt: {
    title: 'SkyStack',
    tagline: 'Toque. Empilhe. Perfeito.',
    play: 'JOGAR',
    best: 'MELHOR',
    score: 'PONTOS',
    combo: 'COMBO',
    perfect: 'PERFEITO',
    gameOver: 'FIM',
    replay: 'DE NOVO',
    home: 'INÍCIO',
    settings: 'AJUSTES',
    haptics: 'Vibração',
    language: 'Idioma',
    tapHint: 'TOQUE',
    newBest: 'RECORDE',
    systemLanguage: 'Sistema',
  },
  ar: {
    title: 'SkyStack',
    tagline: 'انقر. كدّس. أتقن.',
    play: 'العب',
    best: 'الأفضل',
    score: 'النقاط',
    combo: 'كومبو',
    perfect: 'مثالي',
    gameOver: 'انتهت اللعبة',
    replay: 'مرة أخرى',
    home: 'الرئيسية',
    settings: 'الإعدادات',
    haptics: 'الاهتزاز',
    language: 'اللغة',
    tapHint: 'انقر',
    newBest: 'رقم قياسي',
    systemLanguage: 'النظام',
  },
  de: {
    title: 'SkyStack',
    tagline: 'Tippen. Stapeln. Perfekt.',
    play: 'SPIELEN',
    best: 'BESTE',
    score: 'PUNKTE',
    combo: 'COMBO',
    perfect: 'PERFEKT',
    gameOver: 'GAME OVER',
    replay: 'NOCHMAL',
    home: 'HOME',
    settings: 'EINSTELLUNGEN',
    haptics: 'Haptik',
    language: 'Sprache',
    tapHint: 'TIPPEN',
    newBest: 'REKORD',
    systemLanguage: 'System',
  },
  fr: {
    title: 'SkyStack',
    tagline: 'Tape. Empile. Parfait.',
    play: 'JOUER',
    best: 'MEILLEUR',
    score: 'SCORE',
    combo: 'COMBO',
    perfect: 'PARFAIT',
    gameOver: 'TERMINÉ',
    replay: 'ENCORE',
    home: 'ACCUEIL',
    settings: 'RÉGLAGES',
    haptics: 'Vibration',
    language: 'Langue',
    tapHint: 'TAPER',
    newBest: 'RECORD',
    systemLanguage: 'Système',
  },
  hi: {
    title: 'SkyStack',
    tagline: 'टैप करो. स्टैक करो. परफेक्ट.',
    play: 'खेलें',
    best: 'सर्वश्रेष्ठ',
    score: 'स्कोर',
    combo: 'कॉम्बो',
    perfect: 'परफेक्ट',
    gameOver: 'खेल खत्म',
    replay: 'फिर से',
    home: 'होम',
    settings: 'सेटिंग्स',
    haptics: 'कंपन',
    language: 'भाषा',
    tapHint: 'टैप',
    newBest: 'नया रिकॉर्ड',
    systemLanguage: 'सिस्टम',
  },
  id: {
    title: 'SkyStack',
    tagline: 'Ketuk. Tumpuk. Sempurna.',
    play: 'MAIN',
    best: 'TERBAIK',
    score: 'SKOR',
    combo: 'KOMBO',
    perfect: 'SEMPURNA',
    gameOver: 'SELESAI',
    replay: 'LAGI',
    home: 'BERANDA',
    settings: 'PENGATURAN',
    haptics: 'Getar',
    language: 'Bahasa',
    tapHint: 'KETUK',
    newBest: 'REKOR BARU',
    systemLanguage: 'Sistem',
  },
  vi: {
    title: 'SkyStack',
    tagline: 'Chạm. Xếp. Hoàn hảo.',
    play: 'CHƠI',
    best: 'CAO NHẤT',
    score: 'ĐIỂM',
    combo: 'COMBO',
    perfect: 'HOÀN HẢO',
    gameOver: 'KẾT THÚC',
    replay: 'LẠI',
    home: 'TRANG CHỦ',
    settings: 'CÀI ĐẶT',
    haptics: 'Rung',
    language: 'Ngôn ngữ',
    tapHint: 'CHẠM',
    newBest: 'KỶ LỤC',
    systemLanguage: 'Hệ thống',
  },
  ru: {
    title: 'SkyStack',
    tagline: 'Тап. Стек. Идеально.',
    play: 'ИГРАТЬ',
    best: 'РЕКОРД',
    score: 'СЧЁТ',
    combo: 'КОМБО',
    perfect: 'ИДЕАЛЬНО',
    gameOver: 'КОНЕЦ',
    replay: 'ЕЩЁ',
    home: 'ДОМОЙ',
    settings: 'НАСТРОЙКИ',
    haptics: 'Вибрация',
    language: 'Язык',
    tapHint: 'ТАП',
    newBest: 'РЕКОРД',
    systemLanguage: 'Система',
  },
  tr: {
    title: 'SkyStack',
    tagline: 'Dokun. Diz. Mükemmel.',
    play: 'OYNA',
    best: 'EN İYİ',
    score: 'SKOR',
    combo: 'KOMBO',
    perfect: 'MÜKEMMEL',
    gameOver: 'BİTTİ',
    replay: 'TEKRAR',
    home: 'ANA SAYFA',
    settings: 'AYARLAR',
    haptics: 'Titreşim',
    language: 'Dil',
    tapHint: 'DOKUN',
    newBest: 'REKOR',
    systemLanguage: 'Sistem',
  },
};

export const LOCALE_LABELS: Record<LocaleCode, string> = {
  en: 'English',
  ko: '한국어',
  ja: '日本語',
  zh: '中文',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
  de: 'Deutsch',
  fr: 'Français',
  hi: 'हिन्दी',
  id: 'Indonesia',
  vi: 'Tiếng Việt',
  ru: 'Русский',
  tr: 'Türkçe',
};

export function deviceLanguage(): LocaleCode {
  const code = getLocales()[0]?.languageCode?.toLowerCase() ?? 'en';
  if ((LOCALES as readonly string[]).includes(code)) {
    return code as LocaleCode;
  }
  if (code === 'zh') return 'zh';
  if (code.startsWith('pt')) return 'pt';
  return 'en';
}

export function resolveLocale(override: 'system' | LocaleCode): LocaleCode {
  if (override === 'system') {
    return deviceLanguage();
  }
  return override;
}

export function t(locale: LocaleCode, key: MessageKey): string {
  return dict[locale][key] ?? dict.en[key];
}

export function isRtl(locale: LocaleCode): boolean {
  return locale === 'ar';
}
