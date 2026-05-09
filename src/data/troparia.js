// src/data/troparia.js — Resurrectional Troparia, all 8 tones × 5 languages

export const TROPARIA = {
  en: {
    1: "Though the stone was sealed by the Judeans, and soldiers guarded Your most pure body, You arose, O Savior, on the third day, giving life to the world. Therefore the heavenly powers cried out to You, O Giver of Life: Glory to Your Resurrection, O Christ! Glory to Your Kingdom! Glory to Your dispensation, O Lover of mankind.",
    2: "When You descended unto death, O Life Immortal, then did You slay Hades with the lightning of Your Divinity. And when You raised the dead from the netherworld, all the powers of heaven cried aloud: O Christ, our God and Giver of Life, glory to You!",
    3: "Let the heavens rejoice; let things on earth be glad; for the Lord has shown strength with His arm. He has trampled down death by death. He has become the Firstborn of the dead. He has delivered us from the depths of hell and has granted the world great mercy.",
    4: "Having learned the joyful proclamation of the Resurrection from the angel, the women disciples of the Lord cast off the ancestral curse and boastfully told the apostles: Death has been despoiled; Christ God is risen, granting the world great mercy.",
    5: "Let us believers praise and worship the Word, coeternal with the Father and the Spirit, born of the Virgin for our salvation; for He was pleased to be lifted up in the flesh upon the Cross and to endure death, and to raise the dead by His glorious Resurrection.",
    6: "The angelic powers were at Your tomb; the guards became as dead; and Mary stood at the sepulcher, seeking Your most pure body. You plundered Hades and were not tempted thereby. You came to the Virgin, granting life. O Lord, who rose from the dead, glory to You!",
    7: "You destroyed death by Your Cross, You opened paradise to the thief; You transformed the lamentation of the myrrh-bearers, and You commanded Your apostles to proclaim that You have risen, O Christ our God, granting the world great mercy.",
    8: "From the heights You came down, O Merciful One; You submitted to the three-day burial to deliver us from our passions. O Lord, our Life and Resurrection, glory to You!",
  },
  es: {
    1: "Aunque la piedra fue sellada por los judíos, y los soldados custodiasen tu purísimo cuerpo, resucitaste al tercer día, oh Salvador, dando vida al mundo. Por eso las potencias celestiales te aclamaban, oh Dador de vida: ¡Gloria a tu Resurrección, oh Cristo! ¡Gloria a tu Reino! ¡Gloria a tu providencia, oh único Amante de los hombres!",
    2: "Cuando descendiste a la muerte, oh Vida inmortal, entonces aniquilaste el Hades con el relámpago de tu Divinidad. Y cuando resucitaste a los muertos del mundo inferior, todas las potencias celestiales exclamaron: ¡Gloria a ti, oh Cristo Dios nuestro, Dador de vida!",
    3: "Alégrense los cielos y regocíjese la tierra, porque el Señor ha manifestado su poder. Pisoteó la muerte con la muerte, se hizo el Primogénito de entre los muertos, nos liberó de las profundidades del infierno y concedió al mundo su gran misericordia.",
    4: "Habiendo conocido del ángel el gozoso anuncio de la Resurrección, las discípulas del Señor se libraron de la maldición ancestral y dijeron llenas de gozo a los apóstoles: La muerte ha sido vencida; Cristo Dios ha resucitado, concediendo al mundo su gran misericordia.",
    5: "Alabemos y adoremos, fieles, al Verbo, coeterno con el Padre y el Espíritu, nacido de la Virgen para nuestra salvación; pues se dignó ser elevado en carne sobre la Cruz, sufrir la muerte y resucitar a los muertos por su gloriosa Resurrección.",
    6: "Las potencias angélicas estaban ante tu sepulcro; los guardias quedaron como muertos; y María estaba junto al sepulcro buscando tu purísimo cuerpo. Saqueaste el Hades sin ser vencido por él. Te apareciste a la Virgen otorgando la vida. ¡Oh Señor, que resucitaste de entre los muertos, gloria a ti!",
    7: "Con tu Cruz destruiste la muerte, al ladrón le abriste el paraíso, transformaste el llanto de las mujeres portadoras de mirra, y mandaste a tus apóstoles que proclamasen que has resucitado, oh Cristo Dios nuestro, concediendo al mundo tu gran misericordia.",
    8: "Desde lo alto descendiste, oh Misericordioso; aceptaste la sepultura de tres días para liberarnos de nuestras pasiones. ¡Oh Señor, vida y resurrección nuestra, gloria a ti!",
  },
};

// Tone character descriptions (for About screen)
export const TONE_INFO = {
  en: {
    1: { character: "Solemn and majestic. Tone 1 is the foundation of Byzantine chant — grave, dignified, and deeply penitential. Its melodies move in broad arcs, evoking the weight of the Resurrection.", mode: "Diatonic · First mode · Similar to Dorian" },
    2: { character: "Tender and plaintive. Tone 2 carries a quality of sweet sorrow, well-suited to the mysteries of Christ's descent into Hades and His victory over death.", mode: "Soft diatonic · Second mode · Similar to Hypodorian" },
    3: { character: "Vigorous and triumphant. Tone 3 is bold and festive, expressing the joy of the Resurrection with energy and confidence. Its melodies leap upward, full of life and praise.", mode: "Diatonic · Third mode · Similar to Phrygian" },
    4: { character: "Serene and luminous. Tone 4 is one of the most beloved tones — gentle, flowing, and radiant. It speaks of the quiet joy of the women at the empty tomb.", mode: "Soft diatonic · Fourth mode · Similar to Hypophrygian" },
    5: { character: "Devout and contemplative. Tone 5 (Plagal 1) turns inward, calling the faithful to praise the Word with quiet reverence. It is meditative and well-suited to fasting seasons.", mode: "Plagal first · Similar to Lydian" },
    6: { character: "Sorrowful and deeply penitential. Tone 6 (Plagal 2) is perhaps the most mournful of all tones — its descending phrases evoke mourning, supplication, and hope beyond grief.", mode: "Plagal second · Similar to Hypolydian" },
    7: { character: "Noble and solemn. Tone 7 (Grave) is stately and austere, carrying the gravity of the Cross and the paradox of life through death.", mode: "Grave tone · Similar to Mixolydian" },
    8: { character: "Grand and majestic. Tone 8 (Plagal 4) is the most expansive of tones — broad, flowing, and magnificent. It speaks of Christ descending from on high.", mode: "Plagal fourth · Similar to Hypomixolydian" },
  },
  es: {
    1: { character: "Solemne y majestuoso. El Tono 1 es el fundamento del canto bizantino — grave, digno y profundamente penitencial.", mode: "Diatónico · Primer modo · Similar al Dórico" },
    2: { character: "Tierno y lastimero. El Tono 2 tiene una calidad de dulce tristeza, adecuada para los misterios del descenso de Cristo al Hades.", mode: "Diatónico suave · Segundo modo · Similar al Hipodórico" },
    3: { character: "Vigoroso y triunfante. El Tono 3 es audaz y festivo, expresando la alegría de la Resurrección con energía y confianza.", mode: "Diatónico · Tercer modo · Similar al Frigio" },
    4: { character: "Sereno y luminoso. El Tono 4 es uno de los más queridos — suave, fluido y radiante. Habla de la quieta alegría de las mujeres ante el sepulcro vacío.", mode: "Diatónico suave · Cuarto modo · Similar al Hipofrigio" },
    5: { character: "Devoto y contemplativo. El Tono 5 (Plagal 1) se vuelve hacia adentro, llamando a los fieles a alabar al Verbo con silenciosa reverencia.", mode: "Plagal primero · Similar al Lidio" },
    6: { character: "Doloroso y profundamente penitencial. El Tono 6 (Plagal 2) es quizás el más lúgubre de todos — sus frases descendentes evocan lamento, súplica y esperanza.", mode: "Plagal segundo · Similar al Hipolidio" },
    7: { character: "Noble y solemne. El Tono 7 (Grave) es severo y austero, portando la gravedad de la Cruz.", mode: "Tono Grave · Similar al Mixolidio" },
    8: { character: "Grandioso y majestuoso. El Tono 8 (Plagal 4) es el más expansivo — amplio, fluido y magnífico.", mode: "Plagal cuarto · Similar al Hipomixolidio" },
  },
};
