// src/screens/LiturgyScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  ScreenWrapper, AppHeader, Section, PrayerText,
  Rubric, TroparionBox, InfoBox,
} from '../components/SharedComponents';
import { T } from '../data/translations';
import { TROPARIA } from '../data/troparia';
import { PRAYERS } from '../data/prayers';
import { Colors } from '../theme';
import { MENOLOGION } from '../data/menologion';

// Weekday lectionary cycle (Sunday through Saturday)
const WEEKDAY_EPISTLES = [
  { ref: "Romans 5:1–5", text: "Brethren: being justified by faith, let us have peace with God, through our Lord Jesus Christ: by whom also we have access through faith into this grace, wherein we stand, and glory in the hope of the glory of the sons of God. And not only so; but we glory also in tribulations, knowing that tribulation worketh patience; and patience trial; and trial hope; and hope confoundeth not: because the charity of God is poured forth in our hearts, by the Holy Ghost, who is given to us." },
  { ref: "Romans 6:3–11", text: "Brethren: Know you not that all we, who are baptized in Christ Jesus, are baptized in his death? For we are buried together with him by baptism into death; that as Christ is risen from the dead by the glory of the Father, so we also may walk in newness of life. For if we have been planted together in the likeness of his death, we shall be also in the likeness of his resurrection." },
  { ref: "Romans 8:14–21", text: "Brethren: Whosoever are led by the Spirit of God, they are the sons of God. For you have not received the spirit of bondage again in fear; but you have received the spirit of adoption of sons, whereby we cry: Abba (Father). For the Spirit himself giveth testimony to our spirit, that we are the sons of God. And if sons, heirs also; heirs indeed of God, and joint heirs with Christ." },
  { ref: "Romans 12:6–14", text: "Brethren: Having different gifts, according to the grace that is given us, either prophecy, to be used according to the rule of faith; or ministry, in ministering; or he that teacheth, in doctrine; he that exhorteth, in exhorting; he that giveth, with simplicity; he that ruleth, with carefulness; he that sheweth mercy, with cheerfulness. Let love be without dissimulation." },
  { ref: "1 Corinthians 1:10–17", text: "Brethren: I beseech you, brethren, by the name of our Lord Jesus Christ, that you all speak the same thing, and that there be no schisms among you; but that you be perfect in the same mind, and in the same judgment." },
  { ref: "2 Corinthians 6:1–10", text: "Brethren: We exhort you that you receive not the grace of God in vain. For he saith: In an accepted time have I heard thee; and in the day of salvation have I helped thee. Behold, now is the acceptable time; behold, now is the day of salvation." },
  { ref: "Galatians 5:22–26", text: "Brethren: The fruit of the Spirit is, charity, joy, peace, patience, benignity, goodness, longanimity, mildness, faith, modesty, continency, chastity. Against such there is no law. And they that are Christ's, have crucified their flesh, with the vices and concupiscences." },
];

const WEEKDAY_GOSPELS = [
  { ref: "Matthew 5:14–19", text: "The Lord said: You are the light of the world. A city seated on a mountain cannot be hid. Neither do men light a candle and put it under a bushel, but upon a candlestick, that it may shine to all that are in the house. So let your light shine before men, that they may see your good works, and glorify your Father who is in heaven." },
  { ref: "Mark 1:35–44", text: "At that time: rising very early, going out, Jesus went into a desert place: and there he prayed. And Simon, and they that were with him, followed after him. And when they had found him, they said to him: All seek for thee. And he saith to them: Let us go into the neighboring towns and cities, that I may preach there also; for to this purpose am I come." },
  { ref: "Luke 5:1–11", text: "At that time: the multitude pressed upon Jesus to hear the word of God. And he stood by the lake of Genesareth. And he saw two ships standing by the lake. And going into one of the ships that was Simon's, he desired him to draw back a little from the land. And sitting he taught the multitudes out of the ship." },
  { ref: "John 3:16–21", text: "At that time: God so loved the world, as to give his only begotten Son; that whosoever believeth in him, may not perish, but may have life everlasting. For God sent not his Son into the world, to judge the world, but that the world may be saved by him." },
  { ref: "Matthew 10:37–42", text: "The Lord said: He that loveth father or mother more than me, is not worthy of me; and he that loveth son or daughter more than me, is not worthy of me. And he that taketh not up his cross, and followeth me, is not worthy of me. He that findeth his life, shall lose it: and he that shall lose his life for me, shall find it." },
  { ref: "Luke 10:38–42", text: "At that time: Jesus entered into a certain town: and a certain woman named Martha, received him into her house. And she had a sister called Mary, who sitting also at the Lord's feet, heard his word. But Martha was busy about much serving. The Lord answering, said to her: Martha, Martha, thou art careful, and art troubled about many things: but one thing is necessary." },
  { ref: "Matthew 6:14–21", text: "The Lord said: If you will forgive men their offences, your heavenly Father will forgive you also your offences. But if you will not forgive men, neither will your Father forgive you your offences. And when you fast, be not as the hypocrites, sad. For they disfigure their faces, that they may appear unto men to fast." },
];

export default function LiturgyScreen({ lang, dayData }) {
  const L = T[lang] || T.en;
  const tone = dayData?.tone || 1;
  const dow = dayData?.date?.getDay() ?? new Date().getDay();
  const weekday = dayData?.weekday || 'Sunday';
  const troparion = TROPARIA['en'][tone]; // Liturgy always in English for now
  const P = (key) => PRAYERS[key]?.en || '';

  const epistle = WEEKDAY_EPISTLES[dow];
  const gospel = WEEKDAY_GOSPELS[dow];

  // Get today's saint name for dismissal
  const saintKey = `${dayData?.month || 1}-${dayData?.day || 1}`;
  const saint = MENOLOGION[saintKey];
  const saintName = saint ? saint.name.split(';')[0].trim() : 'the saint of the day';

  return (
    <ScreenWrapper>
      <AppHeader dayData={dayData} lang={lang} />

      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <InfoBox
          text="The Divine Liturgy of St. John Chrysostom — the central eucharistic celebration of the Byzantine Rite, offered daily in parishes and monasteries."
          lang={lang}
        />

        {/* Entrance Prayers */}
        <Section label="Preparation" title="Entrance Prayers">
          <PrayerText lang={lang} text={`I will come into Thy house, I will worship towards Thy holy temple in Thy fear. O Lord, guide me in Thy righteousness because of mine enemies; make straight Thy way before me.\n\nLord, I have loved the beauty of Thy house, and the place of the tabernacle of Thy glory.`} />
        </Section>

        {/* Liturgy of the Catechumens */}
        <Section label="Catechumens" title="Great Litany & Antiphons" defaultOpen={false}>
          <Rubric text="The deacon begins at the ambo:" lang={lang} />
          <PrayerText lang={lang} text={P('great_litany')} />
          <View style={{ height: 12 }} />
          <Rubric text="First Antiphon (Psalm 102):" lang={lang} />
          <PrayerText lang={lang} text={`Bless the Lord, O my soul, and all that is within me bless His holy name.\n     Through the intercessions of the Theotokos, O Saviour, save us.`} />
          <View style={{ height: 12 }} />
          <Rubric text="Monogenes — Only-Begotten Son:" lang={lang} />
          <TroparionBox lang={lang} text="O Only-begotten Son and Word of God, who art immortal yet didst deign for our salvation to be incarnate of the holy Theotokos and Ever-Virgin Mary; who didst immutably become man and wast crucified, O Christ our God, trampling down death by death; who art one of the Holy Trinity, glorified together with the Father and the Holy Spirit — save us." />
        </Section>

        {/* Small Entrance */}
        <Section label="Entrance" title="Small Entrance & Troparia" defaultOpen={false}>
          <Rubric text="The deacon elevates the holy Gospel:" lang={lang} />
          <PrayerText lang={lang} text={`Wisdom! Stand aright!\n\nO come, let us worship and fall down before Christ. Save us, O Son of God, who art risen from the dead, save us who sing to Thee: Alleluia.`} />
          <View style={{ height: 12 }} />
          <Rubric text={`Resurrectional Apolytikion — Tone ${tone}:`} lang={lang} />
          <TroparionBox lang={lang} text={troparion} />
        </Section>

        {/* Liturgy of the Word */}
        <Section label="Liturgy of the Word" title={`${weekday} · ${epistle.ref} & ${gospel.ref}`} defaultOpen={false}>
          <Rubric text="Trisagion Hymn:" lang={lang} />
          <TroparionBox lang={lang} text="Holy God, Holy Mighty, Holy Immortal, have mercy on us. (×3)\n\nGlory to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages. Amen.\n\nHoly Immortal, have mercy on us.\n\nHoly God, Holy Mighty, Holy Immortal, have mercy on us." />

          <View style={ls.readingBox}>
            <Text style={ls.readingRef}>📖 Epistle · {epistle.ref}</Text>
            <Rubric text="The reader proclaims:" lang={lang} />
            <PrayerText lang={lang} text={epistle.text} />
          </View>

          <PrayerText lang={lang} text={`Alleluia, Alleluia, Alleluia.\n     Alleluia.`} />

          <View style={ls.readingBox}>
            <Text style={ls.readingRef}>✠ Holy Gospel · {gospel.ref}</Text>
            <Rubric text="The deacon or priest proclaims:" lang={lang} />
            <PrayerText lang={lang} text={gospel.text} />
          </View>
        </Section>

        {/* Liturgy of the Faithful */}
        <Section label="Faithful" title="Cherubic Hymn & Great Entrance" defaultOpen={false}>
          <Rubric text="Cherubic Hymn:" lang={lang} />
          <TroparionBox lang={lang} text="We who mystically represent the Cherubim, and chant the thrice-holy hymn to the life-giving Trinity, let us now lay aside all earthly cares, that we may receive the King of all, invisibly escorted by the angelic hosts. Alleluia, Alleluia, Alleluia." />
          <Rubric text="Great Entrance:" lang={lang} />
          <PrayerText lang={lang} text={`May the Lord God remember in His kingdom all of you, always, now and ever, and unto ages of ages.\n     Amen.`} />
        </Section>

        {/* Anaphora */}
        <Section label="Anaphora" title="Eucharistic Prayer" defaultOpen={false}>
          <PrayerText lang={lang} text={`The grace of our Lord Jesus Christ, and the love of God the Father, and the communion of the Holy Spirit, be with you all.\n     And with thy spirit.\n\nLet us lift up our hearts.\n     We lift them up unto the Lord.\n\nLet us give thanks unto the Lord.\n     It is meet and right to worship Father, Son, and Holy Spirit, the Trinity one in essence and undivided.`} />
          <View style={{ height: 12 }} />
          <Rubric text="The Sanctus:" lang={lang} />
          <PrayerText lang={lang} text={`Singing the triumphal hymn, shouting, crying aloud and saying:\n     Holy, Holy, Holy, Lord of Sabaoth; heaven and earth are full of Thy glory. Hosanna in the highest. Blessed is He that cometh in the name of the Lord. Hosanna in the highest.`} />
          <View style={{ height: 12 }} />
          <Rubric text="Words of Institution:" lang={lang} />
          <TroparionBox lang={lang} text="Take, eat, this is My Body, which is broken for you for the remission of sins.\n\nDrink of it all of you; this is My Blood of the new covenant, which is shed for you and for many for the remission of sins." />
          <Rubric text="Epiclesis:" lang={lang} />
          <PrayerText lang={lang} text={`Thine own of Thine own, we offer unto Thee, in behalf of all and for all.\n     We praise Thee, we bless Thee, we give thanks unto Thee, O Lord, and we pray unto Thee, O our God.`} />
        </Section>

        {/* Communion */}
        <Section label="Communion" title="Our Father & Holy Communion" defaultOpen={false}>
          <PrayerText lang={lang} text={P('our_father')} />
          <View style={{ height: 12 }} />
          <Rubric text="Elevation of the Holy Gifts:" lang={lang} />
          <PrayerText lang={lang} text={`Holy things are for the holy!\n     One is Holy, One is Lord, Jesus Christ, to the glory of God the Father. Amen.`} />
          <View style={{ height: 12 }} />
          <Rubric text="Communion Hymn (Koinonikon):" lang={lang} />
          <TroparionBox lang={lang} text="Praise the Lord from the heavens: praise Him in the highest. Alleluia, Alleluia, Alleluia." />
          <PrayerText lang={lang} text="We have seen the true light; we have received the heavenly Spirit; we have found the true faith, worshipping the undivided Trinity, for the Trinity hath saved us." />
        </Section>

        {/* Dismissal */}
        <Section label="Dismissal" title="Final Blessing" defaultOpen={false}>
          <PrayerText lang={lang} text={`Let us depart in peace.\n     In the name of the Lord.\n\nLet us pray to the Lord.\n     Lord, have mercy.`} />
          <View style={{ height: 12 }} />
          <Rubric text="The priest gives the blessing:" lang={lang} />
          <TroparionBox lang={lang} text={`May Christ our true God, through the intercessions of His most pure Mother; of our holy and God-bearing fathers; of ${saintName}, whose memory we celebrate; and of all the saints: have mercy on us and save us, forasmuch as He is good and the Lover of mankind.\n     Amen.\n\nGlory to Thee, O Christ God, our hope, glory to Thee.\n     Glory to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages. Amen. Lord have mercy. Lord have mercy. Lord have mercy. Father bless.`} />
          <TroparionBox lang={lang} text="May Christ our true God save us and have mercy upon us." />
        </Section>
      </View>
    </ScreenWrapper>
  );
}

const ls = StyleSheet.create({
  readingBox: {
    backgroundColor: 'rgba(192,0,26,0.05)',
    borderWidth: 1, borderColor: 'rgba(192,0,26,0.18)',
    borderRadius: 3, padding: 14, marginBottom: 14,
  },
  readingRef: {
    fontSize: 11, letterSpacing: 1.5, color: Colors.red,
    textTransform: 'uppercase', marginBottom: 8,
  },
});
