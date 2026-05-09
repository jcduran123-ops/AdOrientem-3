// src/screens/VespersScreen.js
import React from 'react';
import { View } from 'react-native';
import {
  ScreenWrapper, AppHeader, Section, PrayerText,
  Rubric, TroparionBox, InfoBox, ToneNote,
} from '../components/SharedComponents';
import { T } from '../data/translations';
import { PRAYERS, PSALM_103, PSALM_140 } from '../data/prayers';
import { TROPARIA, TONE_INFO } from '../data/troparia';

export default function VespersScreen({ lang, dayData }) {
  const L = T[lang] || T.en;
  const tone = dayData?.tone || 1;
  const troparion = TROPARIA[lang]?.[tone] || TROPARIA.en[tone];
  const toneInfo = (TONE_INFO[lang] || TONE_INFO.en)[tone];
  const P = (key) => PRAYERS[key]?.[lang] || PRAYERS[key]?.en || '';

  return (
    <ScreenWrapper>
      <AppHeader dayData={dayData} lang={lang} />

      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <InfoBox text={L.vespers_info || 'Vespers (Ἑσπερινός) — the evening office.'} lang={lang} />
        <ToneNote tone={tone} lang={lang} toneInfo={toneInfo} />

        {/* Opening Blessing */}
        <Section label={L.opening_label} title={L.opening_title}>
          <PrayerText text={P('opening_blessing')} lang={lang} />
        </Section>

        {/* Prooimion Psalm */}
        <Section label={L.prooimion_label} title={L.prooimion_title} defaultOpen={false}>
          <Rubric text={L.rubric_prooimion} lang={lang} />
          <PrayerText text={PSALM_103[lang] || PSALM_103.en} lang={lang} />
        </Section>

        {/* Lord I Have Cried */}
        <Section label={L.lord_cried_label} title={L.lord_cried_title} defaultOpen={false}>
          <Rubric text={L.rubric_stichera} lang={lang} />
          <PrayerText text={PSALM_140[lang] || PSALM_140.en} lang={lang} />
        </Section>

        {/* O Gladsome Light */}
        <Section label={L.gladsome_label} title={L.gladsome_title} defaultOpen={false}>
          <Rubric text={L.rubric_gladsome} lang={lang} />
          <TroparionBox text={P('gladsome_light')} lang={lang} />
        </Section>

        {/* Prokeimenon */}
        <Section label={L.prokeimenon_label} title={L.prokeimenon_title} defaultOpen={false}>
          <Rubric text={L.rubric_prokeimenon} lang={lang} />
          <PrayerText text={P('prokeimenon')} lang={lang} />
        </Section>

        {/* Troparion */}
        <Section label={L.troparion_label} title={L.troparion_title(tone)} defaultOpen={false}>
          <TroparionBox text={troparion} lang={lang} />
        </Section>

        {/* Nunc Dimittis */}
        <Section label={L.nunc_label} title={L.nunc_title} defaultOpen={false}>
          <Rubric text={L.rubric_nunc} lang={lang} />
          <PrayerText text={P('nunc_dimittis')} lang={lang} />
          <View style={{ height: 12 }} />
          <PrayerText text={P('doxology_short').split('\n')[0]} lang={lang} />
          <View style={{ height: 12 }} />
          <PrayerText text={P('trisagion')} lang={lang} />
          <PrayerText text={P('our_father')} lang={lang} />
          <View style={{ height: 12 }} />
          <Rubric text={L.rubric_dismissal} lang={lang} />
          <PrayerText text={P('dismissal')} lang={lang} />
        </Section>
      </View>
    </ScreenWrapper>
  );
}
