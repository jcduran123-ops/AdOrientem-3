// App.js — Ad Orientem: Byzantine Daily Office
import React, { useState, useEffect, useCallback } from 'react';
import { StatusBar, View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { Colors } from './src/theme';
import { T } from './src/data/translations';
import {
  getLiturgicalSeason, getTone, getFastKey, getFastLevel,
  getScriptureDay, WEEKDAY_NAMES_EN
} from './src/data/calendar';
import { getSaint } from './src/data/menologion';

import OrthrosScreen from './src/screens/OrthrosScreen';
import VespersScreen from './src/screens/VespersScreen';
import ScriptureScreen from './src/screens/ScriptureScreen';
import LiturgyScreen from './src/screens/LiturgyScreen';
import AboutScreen from './src/screens/AboutScreen';

const Tab = createBottomTabNavigator();
export const LangContext = React.createContext('en');
export const DayContext = React.createContext(null);
export const FontsReady = React.createContext(false);

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [lang, setLang] = useState('en');
  const [dayData, setDayData] = useState(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await Font.loadAsync({
          'IMFellEnglish_400Regular': require('./assets/fonts/IMFellEnglish-Regular.ttf'),
          'IMFellEnglish_400Regular_Italic': require('./assets/fonts/IMFellEnglish-Italic.ttf'),
          'Cinzel_400Regular': require('./assets/fonts/Cinzel-Regular.ttf'),
          'Cinzel_700Bold': require('./assets/fonts/Cinzel-Bold.ttf'),
        });
      } catch (e) {
        console.warn('Font load:', e.message);
      } finally {
        setFontsLoaded(true);
        await SplashScreen.hideAsync().catch(() => {});
      }
    })();
  }, []);

  const buildDayData = useCallback((date) => {
    const m = date.getMonth() + 1, d = date.getDate();
    return {
      date, month: m, day: d, year: date.getFullYear(),
      weekday: WEEKDAY_NAMES_EN[date.getDay()],
      tone: getTone(date),
      season: getLiturgicalSeason(date),
      fastKey: getFastKey(date),
      fastLevel: getFastLevel(getFastKey(date)),
      saint: getSaint(m, d),
      scriptureDay: getScriptureDay(date),
    };
  }, []);

  useEffect(() => {
    setDayData(buildDayData(new Date()));
    const schedule = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      return setTimeout(() => { setDayData(buildDayData(new Date())); schedule(); }, midnight - now);
    };
    const t = schedule();
    return () => clearTimeout(t);
  }, [buildDayData]);

  if (!dayData || !fontsLoaded) {
    return (
      <View style={s.splash}>
        <Text style={s.cross}>✠</Text>
        <Text style={s.title}>Ad Orientem</Text>
        <ActivityIndicator color={Colors.red} size="large" style={{ marginTop: 24 }} />
      </View>
    );
  }

  const L = T[lang] || T.en;

  return (
    <SafeAreaProvider>
      <FontsReady.Provider value={fontsLoaded}>
        <LangContext.Provider value={{ lang, setLang }}>
          <DayContext.Provider value={dayData}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.black} />
            <NavigationContainer theme={{ dark: true, colors: {
              primary: Colors.red, background: Colors.black,
              card: Colors.blackMid, text: Colors.white,
              border: Colors.blackBorder, notification: Colors.red,
            }}}>
              <Tab.Navigator screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: { backgroundColor: Colors.blackMid, borderTopColor: Colors.blackBorder, borderTopWidth: 1, height: 62, paddingBottom: 8, paddingTop: 4 },
                tabBarActiveTintColor: Colors.red,
                tabBarInactiveTintColor: Colors.smoke,
                tabBarLabelStyle: { fontSize: 10, letterSpacing: 0.5, fontFamily: 'Cinzel_400Regular' },
                tabBarIcon: ({ color }) => {
                  const icons = { Orthros:'sunny-outline', Vespers:'moon-outline', Scripture:'book-outline', Liturgy:'heart-outline', About:'information-circle-outline' };
                  return <Ionicons name={icons[route.name]||'ellipse-outline'} size={20} color={color} />;
                },
              })}>
                <Tab.Screen name="Orthros" options={{ tabBarLabel: L.tab_orthros }}>{() => <OrthrosScreen lang={lang} dayData={dayData} setLang={setLang} />}</Tab.Screen>
                <Tab.Screen name="Vespers" options={{ tabBarLabel: L.tab_vespers }}>{() => <VespersScreen lang={lang} dayData={dayData} />}</Tab.Screen>
                <Tab.Screen name="Scripture" options={{ tabBarLabel: L.tab_scripture }}>{() => <ScriptureScreen lang={lang} dayData={dayData} />}</Tab.Screen>
                <Tab.Screen name="Liturgy" options={{ tabBarLabel: L.tab_liturgy }}>{() => <LiturgyScreen lang={lang} dayData={dayData} />}</Tab.Screen>
                <Tab.Screen name="About" options={{ tabBarLabel: L.tab_about }}>{() => <AboutScreen lang={lang} dayData={dayData} setLang={setLang} />}</Tab.Screen>
              </Tab.Navigator>
            </NavigationContainer>
          </DayContext.Provider>
        </LangContext.Provider>
      </FontsReady.Provider>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  splash: { flex: 1, backgroundColor: Colors.black, alignItems: 'center', justifyContent: 'center' },
  cross: { fontSize: 40, color: Colors.red, marginBottom: 8 },
  title: { fontSize: 28, color: Colors.white, letterSpacing: 4, fontWeight: '300' },
});
