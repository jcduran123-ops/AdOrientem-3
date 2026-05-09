// src/screens/ScriptureScreen.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { ScreenWrapper, AppHeader, Section, InfoBox } from '../components/SharedComponents';
import { T } from '../data/translations';
import { Colors } from '../theme';
import { DR_SCRIPTURE } from '../data/scripture_en';
import { DR_SCRIPTURE_ES } from '../data/scripture_es';

const SOURCES = { en: DR_SCRIPTURE, es: DR_SCRIPTURE_ES };

const TRANS_LABEL = {
  en: 'Douay-Rheims Bible',
  es: 'Torres Amat',
};

const ONLINE_URL = {
  en: 'https://www.drbo.org',
  es: 'https://www.bibliacatolica.com.br/biblia-de-torres-amat',
};

export default function ScriptureScreen({ lang, dayData }) {
  const L = T[lang] || T.en;
  const sDay = dayData?.scriptureDay || 1;
  const data = (SOURCES[lang] || DR_SCRIPTURE)[sDay];

  const label = TRANS_LABEL[lang] || 'Douay-Rheims';
  const url = ONLINE_URL[lang] || 'https://www.drbo.org';

  return (
    <ScreenWrapper>
      <AppHeader dayData={dayData} lang={lang} />

      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        {/* Day header */}
        <View style={ss.dayHeader}>
          <Text style={ss.dayNum}>
            {lang === 'es' ? `Día ${sDay}` : `Day ${sDay}`}
          </Text>
          <Text style={ss.dayRef}>{data?.ref || '…'}</Text>
        </View>

        <InfoBox
          text={lang === 'es'
            ? `Lectura de las Sagradas Escrituras de la Biblia Torres Amat (traducción católica española). Leída en 365 partes del Génesis al Apocalipsis cada año, excluyendo los Salmos que se rezan en el Oficio Divino.`
            : `Daily Scripture reading from the Douay-Rheims Bible (Challoner revision, 1750). Read through in 365 parts from Genesis to Apocalypse each year, excluding the Psalms which are prayed in the Divine Office. Day 1 is January 1; Day 365 is December 31.`}
          lang={lang}
        />

        {data?.chapters?.map((ch, ci) => (
          <Section
            key={`ch-${ci}`}
            label={label}
            title={`${ch.book} ${ch.ch}`}
            defaultOpen={ci === 0}
          >
            <View>
              {ch.verses.map((v, vi) => (
                <Text key={`v-${vi}`} style={ss.verse}>
                  <Text style={ss.verseNum}>{v.v}  </Text>
                  {v.t}
                </Text>
              ))}
            </View>
          </Section>
        ))}

        <TouchableOpacity
          style={ss.linkBtn}
          onPress={() => Linking.openURL(url)}
        >
          <Text style={ss.linkText}>
            {lang === 'es' ? 'Leer en línea →' : 'Read complete Bible online →'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const ss = StyleSheet.create({
  dayHeader: { alignItems: 'center', marginBottom: 16 },
  dayNum: {
    fontSize: 30, color: Colors.red, fontWeight: '200',
    letterSpacing: 3, fontFamily: 'Cinzel_400Regular',
  },
  dayRef: {
    fontSize: 11, color: Colors.smoke, letterSpacing: 2,
    textTransform: 'uppercase', marginTop: 4, textAlign: 'center',
    fontFamily: 'Cinzel_400Regular',
  },
  verse: {
    fontSize: 17, color: Colors.white, lineHeight: 28,
    marginBottom: 6, fontFamily: 'IMFellEnglish_400Regular',
  },
  verseNum: {
    fontSize: 10, color: Colors.redDim, fontFamily: 'Cinzel_400Regular',
  },
  linkBtn: {
    marginTop: 16, marginBottom: 8,
    backgroundColor: 'rgba(192,0,26,0.1)',
    borderWidth: 1, borderColor: 'rgba(192,0,26,0.3)',
    borderRadius: 3, paddingVertical: 11, paddingHorizontal: 16,
    alignItems: 'center',
  },
  linkText: {
    color: Colors.redBright, fontSize: 13, letterSpacing: 1,
    fontFamily: 'Cinzel_400Regular',
  },
});
