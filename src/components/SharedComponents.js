// src/components/SharedComponents.js

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, Animated, I18nManager
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, SeasonColors } from '../theme';
import { T } from '../data/translations';

// ─── LANGUAGE BAR ────────────────────────────────────────────────────────────
export function LanguageBar({ lang, setLang }) {
  const langs = [
    { code: 'en', label: 'English', native: 'Douay-Rheims' },
    { code: 'es', label: 'Español', native: 'Torres Amat' },
  ];

  return (
    <View style={lb.container}>
      {langs.map((l, i) => (
        <TouchableOpacity
          key={l.code}
          style={[
            lb.btn,
            i < langs.length - 1 && lb.btnBorder,
            lang === l.code && lb.btnActive,
          ]}
          onPress={() => setLang(l.code)}
          activeOpacity={0.7}
        >
          <Text style={[lb.label, lang === l.code && lb.labelActive]}>{l.label}</Text>
          <Text style={[lb.native, lang === l.code && lb.nativeActive]}>{l.native}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const lb = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.blackBorder,
    borderRadius: 4,
    overflow: 'hidden',
  },
  btn: { flex: 1, paddingVertical: 8, alignItems: 'center' },
  btnBorder: { borderRightWidth: 1, borderRightColor: Colors.blackBorder },
  btnActive: { backgroundColor: 'rgba(192,0,26,0.18)' },
  label: { fontSize: 13, color: Colors.smoke, fontWeight: '600' },
  labelActive: { color: Colors.redBright },
  native: { fontSize: 9, color: Colors.smoke, marginTop: 1 },
  nativeActive: { color: Colors.redBright },
});

// ─── HEADER ──────────────────────────────────────────────────────────────────
export function AppHeader({ dayData, lang }) {
  const insets = useSafeAreaInsets();
  const L = T[lang] || T.en;
  const season = dayData?.season || 'ordinary';
  const sc = SeasonColors[season] || SeasonColors.ordinary;
  const tone = dayData?.tone || 1;
  const m = dayData?.month || 1;
  const d = dayData?.day || 1;
  const weekday = dayData?.weekday || '';

  return (
    <View style={[hdr.wrapper, { paddingTop: insets.top + 12 }]}>
      {/* Season banner */}
      <View style={[hdr.seasonBanner, { backgroundColor: sc.bg, borderBottomColor: sc.border }]}>
        <Text style={[hdr.seasonText, { color: sc.text }]}>
          ✠ {L.season_names[season] || L.season_names.ordinary} ✠
        </Text>
      </View>

      {/* Wordmark */}
      <View style={hdr.wordmarkRow}>
        <Text style={hdr.wordmark}>Ad <Text style={hdr.wordmarkRed}>Orientem</Text></Text>
      </View>
      <View style={hdr.dividerRow}>
        <View style={hdr.dividerLine} />
        <Text style={hdr.cross}>✠</Text>
        <View style={hdr.dividerLine} />
      </View>
      <Text style={hdr.subtitle}>Byzantine Daily Office · Horologion</Text>

      {/* Date & Tone */}
      <Text style={hdr.date}>{weekday} · {L.menologion_label(m, d)}</Text>
      <View style={hdr.toneBadge}>
        <Text style={hdr.toneText}>{L.tone_label(tone)}</Text>
      </View>

      {/* Fasting */}
      {dayData?.fastKey && (
        <View style={[hdr.fastBar, { backgroundColor: getFastBg(dayData.fastLevel) }]}>
          <Text style={[hdr.fastText, { color: getFastColor(dayData.fastLevel) }]}>
            {L.fast_keys[dayData.fastKey] || ''}
          </Text>
        </View>
      )}
    </View>
  );
}

function getFastBg(level) {
  if (level === 'strict') return 'rgba(192,0,26,0.15)';
  if (level === 'fast') return 'rgba(192,0,26,0.07)';
  return 'rgba(30,30,30,0.5)';
}
function getFastColor(level) {
  if (level === 'strict') return Colors.redBright;
  if (level === 'fast') return '#CC4444';
  return Colors.smoke;
}

const hdr = StyleSheet.create({
  wrapper: { backgroundColor: Colors.black },
  seasonBanner: {
    paddingVertical: 7, paddingHorizontal: 16,
    borderBottomWidth: 1, alignItems: 'center',
  },
  seasonText: { fontSize: 11, letterSpacing: 2, fontWeight: '600' },
  wordmarkRow: { alignItems: 'center', paddingTop: 16, paddingBottom: 6 },
  wordmark: { fontSize: 28, color: Colors.white, letterSpacing: 2, fontFamily: 'Cinzel_400Regular' },
  wordmarkRed: { color: Colors.red },
  dividerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 48, marginBottom: 4 },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.redDim, opacity: 0.5 },
  cross: { color: Colors.red, marginHorizontal: 10, fontSize: 16 },
  subtitle: { textAlign: 'center', fontSize: 10, letterSpacing: 3, color: Colors.smoke, marginBottom: 10 },
  date: { textAlign: 'center', fontSize: 13, color: Colors.white, letterSpacing: 1, marginBottom: 6 },
  toneBadge: {
    alignSelf: 'center',
    borderWidth: 1, borderColor: Colors.blackBorder, borderRadius: 3,
    paddingHorizontal: 14, paddingVertical: 3, marginBottom: 8,
  },
  toneText: { fontSize: 11, color: Colors.smoke, letterSpacing: 1.5 },
  fastBar: {
    paddingVertical: 7, paddingHorizontal: 16,
    borderTopWidth: 1, borderTopColor: Colors.blackBorder,
  },
  fastText: { fontSize: 12, textAlign: 'center', fontStyle: 'italic' },
});

// ─── SAINT CARD ──────────────────────────────────────────────────────────────
export function SaintCard({ dayData, lang }) {
  const L = T[lang] || T.en;
  const saint = dayData?.saint;
  const m = dayData?.month || 1;
  const d = dayData?.day || 1;

  const typeLabel = saint
    ? (saint.type === 'great' ? L.feast_great : saint.type === 'lesser' ? L.feast_lesser : L.feast_commemoration)
    : L.feast_commemoration;
  const typeColor = saint?.type === 'great' ? Colors.redBright : saint?.type === 'lesser' ? Colors.red : Colors.smoke;

  return (
    <View style={sc2.card}>
      <View style={sc2.iconCol}>
        <Text style={sc2.icon}>{saint?.icon || '☩'}</Text>
      </View>
      <View style={sc2.textCol}>
        <Text style={sc2.label}>{L.menologion_label(m, d)}</Text>
        <Text style={sc2.name}>{saint?.name || L.weekday_saint}</Text>
        <Text style={sc2.desc} numberOfLines={3}>{saint?.desc || L.weekday_desc}</Text>
        <Text style={[sc2.badge, { color: typeColor, borderColor: typeColor + '66' }]}>{typeLabel}</Text>
      </View>
    </View>
  );
}

const sc2 = StyleSheet.create({
  card: {
    flexDirection: 'row', marginHorizontal: 16, marginBottom: 16,
    backgroundColor: Colors.blackCard,
    borderWidth: 1, borderColor: Colors.blackBorder,
    borderLeftWidth: 3, borderLeftColor: Colors.red,
    borderRadius: 3, overflow: 'hidden',
  },
  iconCol: {
    width: 52, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(192,0,26,0.07)',
    borderRightWidth: 1, borderRightColor: Colors.blackBorder,
  },
  icon: { fontSize: 22 },
  textCol: { flex: 1, padding: 12 },
  label: { fontSize: 10, letterSpacing: 2, color: Colors.smoke, marginBottom: 4 },
  name: { fontSize: 14, color: Colors.white, marginBottom: 3, lineHeight: 20, fontFamily: 'IMFellEnglish_400Regular' },
  desc: { fontSize: 13, color: Colors.whiteDim, fontStyle: 'italic', lineHeight: 19, marginBottom: 6, fontFamily: 'IMFellEnglish_400Regular_Italic' },
  badge: { fontSize: 9, letterSpacing: 1.5, borderWidth: 1, borderRadius: 2, alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 2 },
});

// ─── COLLAPSIBLE SECTION ─────────────────────────────────────────────────────
export function Section({ label, title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <View style={sec.wrapper}>
      <TouchableOpacity style={sec.header} onPress={() => setOpen(o => !o)} activeOpacity={0.7}>
        <View>
          <Text style={sec.label}>{label}</Text>
          <Text style={sec.title}>{title}</Text>
        </View>
        <Text style={[sec.toggle, { transform: [{ rotate: open ? '0deg' : '-90deg' }] }]}>▾</Text>
      </TouchableOpacity>
      {open && <View style={sec.body}>{children}</View>}
    </View>
  );
}

const sec = StyleSheet.create({
  wrapper: { marginBottom: 20 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: Colors.blackBorder,
    marginBottom: 12,
  },
  label: { fontSize: 9, letterSpacing: 2.5, color: Colors.smoke, marginBottom: 3, textTransform: 'uppercase', fontFamily: 'Cinzel_400Regular' },
  title: { fontSize: 15, color: Colors.white, fontFamily: 'Cinzel_400Regular', letterSpacing: 0.3 },
  toggle: { color: Colors.redDim, fontSize: 18 },
  body: { paddingBottom: 4 },
});

// ─── PRAYER TEXT ─────────────────────────────────────────────────────────────
export function PrayerText({ text, lang, style }) {
  const isRTL = lang === 'ar';
  // Parse response lines (prefixed with 4 spaces or tab)
  const lines = text.split('\n');

  return (
    <View style={[pt.wrapper, style]}>
      {lines.map((line, i) => {
        const isResponse = line.startsWith('     ') || line.startsWith('\t');
        const content = isResponse ? line.trim() : line;
        if (!content) return <View key={i} style={{ height: 8 }} />;
        return (
          <Text
            key={i}
            style={[
              pt.text,
              isResponse && pt.response,
              isRTL && pt.rtl,
            ]}
          >
            {content}
          </Text>
        );
      })}
    </View>
  );
}

const pt = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  text: { fontSize: 17, color: Colors.white, lineHeight: 28, marginBottom: 2, fontFamily: 'IMFellEnglish_400Regular' },
  response: {
    color: Colors.whiteDim,
    borderLeftWidth: 2, borderLeftColor: Colors.red,
    paddingLeft: 12, marginVertical: 3,
  },
  rtl: { textAlign: 'right', writingDirection: 'rtl', fontSize: 17, lineHeight: 30 },
});

// ─── RUBRIC ──────────────────────────────────────────────────────────────────
export function Rubric({ text, lang }) {
  const isRTL = lang === 'ar';
  return (
    <Text style={[rub.text, isRTL && rub.rtl]}>{text}</Text>
  );
}

const rub = StyleSheet.create({
  text: { fontSize: 13, color: Colors.red, fontStyle: 'italic', marginBottom: 8, lineHeight: 20, fontFamily: 'IMFellEnglish_400Regular_Italic' },
  rtl: { textAlign: 'right' },
});

// ─── TROPARION BOX ───────────────────────────────────────────────────────────
export function TroparionBox({ text, lang }) {
  const isRTL = lang === 'ar';
  return (
    <View style={tb.wrapper}>
      <Text style={[tb.text, isRTL && tb.rtl]}>{text}</Text>
    </View>
  );
}

const tb = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(192,0,26,0.06)',
    borderWidth: 1, borderColor: 'rgba(192,0,26,0.22)',
    borderRadius: 4, padding: 14, marginBottom: 12,
  },
  text: { fontSize: 16, color: Colors.white, lineHeight: 26, fontFamily: 'IMFellEnglish_400Regular' },
  rtl: { textAlign: 'right', writingDirection: 'rtl', fontSize: 16, lineHeight: 28 },
});

// ─── INFO BOX ────────────────────────────────────────────────────────────────
export function InfoBox({ text, lang }) {
  const isRTL = lang === 'ar';
  return (
    <View style={ib.wrapper}>
      <Text style={[ib.text, isRTL && ib.rtl]}>{text}</Text>
    </View>
  );
}

const ib = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(192,0,26,0.06)',
    borderWidth: 1, borderColor: 'rgba(192,0,26,0.22)',
    borderRadius: 3, padding: 13, marginBottom: 16,
  },
  text: { fontSize: 14, color: Colors.whiteDim, fontStyle: 'italic', lineHeight: 22, fontFamily: 'IMFellEnglish_400Regular_Italic' },
  rtl: { textAlign: 'right', writingDirection: 'rtl' },
});

// ─── TONE INLINE NOTE ────────────────────────────────────────────────────────
export function ToneNote({ tone, lang, toneInfo }) {
  const L = T[lang] || T.en;
  const info = toneInfo || { character: '', mode: '' };
  const toneLabel = lang === 'uk' ? `Глас ${tone}` : lang === 'el' ? `Ἦχος ${tone}` : lang === 'ar' ? `اللحن ${tone}` : `Tone ${tone}`;

  return (
    <View style={tn.wrapper}>
      <Text style={tn.badge}>{toneLabel} · {info.mode}</Text>
      <Text style={[tn.text, lang === 'ar' && tn.rtl]}>{info.character}</Text>
    </View>
  );
}

const tn = StyleSheet.create({
  wrapper: {
    borderLeftWidth: 3, borderLeftColor: Colors.red,
    backgroundColor: 'rgba(192,0,26,0.07)',
    borderRadius: 2, padding: 12, marginBottom: 16,
  },
  badge: { fontSize: 10, letterSpacing: 2, color: Colors.red, marginBottom: 4, textTransform: 'uppercase', fontFamily: 'Cinzel_400Regular' },
  text: { fontSize: 15, color: Colors.whiteDim, fontStyle: 'italic', lineHeight: 24, fontFamily: 'IMFellEnglish_400Regular_Italic' },
  rtl: { textAlign: 'right', writingDirection: 'rtl' },
});

// ─── SCREEN WRAPPER ──────────────────────────────────────────────────────────
export function ScreenWrapper({ children }) {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.black }}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
