// src/screens/OrthrosScreen.js
import React from 'react';
import { View } from 'react-native';
import {
  ScreenWrapper, AppHeader, LanguageBar, SaintCard,
  Section, PrayerText, Rubric, TroparionBox, InfoBox, ToneNote,
} from '../components/SharedComponents';
import { T } from '../data/translations';
import { PRAYERS, PSALM_3, PSALM_62, PSALM_142, GREAT_DOXOLOGY } from '../data/prayers';
import { TROPARIA, TONE_INFO } from '../data/troparia';

export default function OrthrosScreen({ lang, dayData, setLang }) {
  const L = T[lang] || T.en;
  const tone = dayData?.tone || 1;
  const troparion = TROPARIA[lang]?.[tone] || TROPARIA.en[tone];
  const toneInfo = (TONE_INFO[lang] || TONE_INFO.en)[tone];
  const P = (key) => PRAYERS[key]?.[lang] || PRAYERS[key]?.en || '';

  return (
    <ScreenWrapper>
      <AppHeader dayData={dayData} lang={lang} />
      <LanguageBar lang={lang} setLang={setLang} />
      <SaintCard dayData={dayData} lang={lang} />

      <View style={{ paddingHorizontal: 16 }}>
        <InfoBox text={L.orthros_info || 'Orthros (Ὄρθρος) — the morning office, prayed at dawn.'} lang={lang} />
        <ToneNote tone={tone} lang={lang} toneInfo={toneInfo} />

        {/* Opening */}
        <Section label={L.opening_label} title={L.opening_title}>
          <Rubric text={L.rubric_begin} lang={lang} />
          <PrayerText text={P('opening_blessing')} lang={lang} />
          <PrayerText text={P('heavenly_king')} lang={lang} />
          <PrayerText text={P('trisagion')} lang={lang} />
          <PrayerText text={P('our_father')} lang={lang} />
        </Section>

        {/* Hexapsalmos */}
        <Section label={L.hexapsalmos_label} title={L.hexapsalmos_title} defaultOpen={false}>
          <Rubric text={L.rubric_hexapsalmos} lang={lang} />
          <PrayerText text={PSALM_3[lang] || PSALM_3.en} lang={lang} />
          <View style={{ height: 12 }} />
          <PrayerText text={P('doxology_short')} lang={lang} />
          <PrayerText text={PSALM_62[lang] || PSALM_62.en} lang={lang} />
          <View style={{ height: 12 }} />
          <PrayerText text={P('doxology_short')} lang={lang} />
          <PrayerText text={PSALM_142[lang] || PSALM_142.en} lang={lang} />
          <View style={{ height: 12 }} />
          <PrayerText text={P('doxology_short')} lang={lang} />
        </Section>

        {/* Litany of Peace */}
        <Section label={L.litany_label} title={L.litany_title} defaultOpen={false}>
          <Rubric text={L.rubric_great_litany} lang={lang} />
          <PrayerText text={P('great_litany')} lang={lang} />
        </Section>

        {/* Troparion */}
        <Section label={L.troparion_label} title={L.troparion_title(tone)} defaultOpen={false}>
          <Rubric text={L.rubric_tone} lang={lang} />
          <TroparionBox text={troparion} lang={lang} />
          <View style={{ marginTop: 8 }} />
          <PrayerText text={P('doxology_short').split('\n')[0]} lang={lang} />
          <View style={{ marginTop: 8 }} />
          <Rubric text={L.theotokion_label} lang={lang} />
          <TroparionBox text={P('theotokion')} lang={lang} />
        </Section>

        {/* Great Doxology */}
        <Section label={L.doxology_label} title={L.doxology_title} defaultOpen={false}>
          <PrayerText text={GREAT_DOXOLOGY[lang] || GREAT_DOXOLOGY.en} lang={lang} />
          <Rubric text={L.rubric_dismissal} lang={lang} />
          <PrayerText text={P('dismissal')} lang={lang} />
        </Section>
      </View>
    </ScreenWrapper>
  );
}
