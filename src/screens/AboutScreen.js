// src/screens/AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  ScreenWrapper, AppHeader, LanguageBar,
} from '../components/SharedComponents';
import { T } from '../data/translations';
import { TONE_INFO } from '../data/troparia';
import { Colors } from '../theme';

export default function AboutScreen({ lang, dayData, setLang }) {
  const L = T[lang] || T.en;
  const tone = dayData?.tone || 1;
  const toneInfo = (TONE_INFO[lang] || TONE_INFO.en)[tone];
  const isRTL = lang === 'ar';

  const toneLabel =
    lang === 'uk' ? `Глас ${tone}` :
    lang === 'el' ? `Ἦχος ${tone}` :
    lang === 'ar' ? `اللحن ${tone}` :
    `Tone ${tone}`;

  const sections = [
    { title: L.about_title_1, text: L.about_text_1 },
    { title: L.about_title_2, text: L.about_text_2 },
    { title: L.about_title_3, text: L.about_text_3 },
    { title: L.about_title_4, text: L.about_text_4 },
  ];

  return (
    <ScreenWrapper>
      <AppHeader dayData={dayData} lang={lang} />
      <LanguageBar lang={lang} setLang={setLang} />

      <View style={{ paddingHorizontal: 16 }}>

        {/* Tone Card */}
        <View style={ab.toneCard}>
          <View style={ab.toneCardTop}>
            <Text style={[ab.toneSection, isRTL && ab.rtl]}>{L.tone_section}</Text>
            <Text style={ab.toneNum}>{toneLabel}</Text>
            <Text style={[ab.toneMode, isRTL && ab.rtl]}>{toneInfo?.mode}</Text>
          </View>
          <View style={ab.toneCardDivider} />
          <Text style={[ab.toneChar, isRTL && ab.rtl]}>{toneInfo?.character}</Text>
        </View>

        {/* About sections */}
        {sections.map((s, i) => (
          <View key={i} style={ab.section}>
            <Text style={[ab.secTitle, isRTL && ab.rtl]}>{s.title}</Text>
            <Text style={[ab.secText, isRTL && ab.rtl]}>{s.text}</Text>
          </View>
        ))}

        {/* Credits */}
        <View style={ab.credits}>
          <Text style={ab.creditsTitle}>✠ Ad Orientem ✠</Text>
          <Text style={ab.creditsText}>
            Byzantine Catholic Daily Office{'\n'}
            Orthros · Vespers · Scripture · Divine Liturgy{'\n\n'}
            Prayers from the Ruthenian Byzantine Catholic tradition.{'\n'}
            Scripture: Douay-Rheims (EN) · Biblia de Jerusalén (ES){'\n'}
            Khomenko translation (UK) · LXX Septuagint (EL){'\n'}
            Catholic Arabic Bible (AR){'\n\n'}
            Omnia ad maiorem Dei gloriam.
          </Text>
          <Text style={ab.version}>Version 1.0</Text>
        </View>

      </View>
    </ScreenWrapper>
  );
}

const ab = StyleSheet.create({
  toneCard: {
    backgroundColor: Colors.blackCard,
    borderWidth: 1, borderColor: Colors.blackBorder,
    borderTopWidth: 3, borderTopColor: Colors.red,
    borderRadius: 3, marginBottom: 24, overflow: 'hidden',
  },
  toneCardTop: { padding: 16, paddingBottom: 12 },
  toneSection: {
    fontSize: 9, letterSpacing: 3, color: Colors.smoke,
    textTransform: 'uppercase', marginBottom: 8,
  },
  toneNum: { fontSize: 26, color: Colors.white, fontWeight: '300', letterSpacing: 2, marginBottom: 4 },
  toneMode: { fontSize: 11, color: Colors.redDim, letterSpacing: 1, fontStyle: 'italic' },
  toneCardDivider: { height: 1, backgroundColor: Colors.blackBorder },
  toneChar: { padding: 16, fontSize: 15, color: Colors.whiteDim, fontStyle: 'italic', lineHeight: 24 },
  section: { marginBottom: 24 },
  secTitle: {
    fontSize: 13, letterSpacing: 1.5, color: Colors.red,
    textTransform: 'uppercase', marginBottom: 8,
  },
  secText: { fontSize: 15, color: Colors.whiteDim, lineHeight: 24 },
  rtl: { textAlign: 'right', writingDirection: 'rtl' },
  credits: {
    marginTop: 8, paddingTop: 24,
    borderTopWidth: 1, borderTopColor: Colors.blackBorder,
    alignItems: 'center', paddingBottom: 16,
  },
  creditsTitle: { fontSize: 16, color: Colors.red, letterSpacing: 3, marginBottom: 12 },
  creditsText: { fontSize: 12, color: Colors.smoke, textAlign: 'center', lineHeight: 20 },
  version: { fontSize: 10, color: Colors.blackBorder, marginTop: 16, letterSpacing: 2 },
});
