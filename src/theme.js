// src/theme.js — Ad Orientem design tokens

export const Colors = {
  red:        '#C0001A',
  redBright:  '#E8001F',
  redDim:     '#8A0012',
  white:      '#F2F2F2',
  whiteDim:   '#B8B8B8',
  black:      '#000000',
  blackMid:   '#0E0E0E',
  blackCard:  '#181818',
  blackBorder:'#2A2A2A',
  smoke:      '#6A6A6A',
  gold:       '#C8962A',
  goldDim:    '#8A6418',
};

// IM Fell English — closest freely available font to Byzantine liturgical books.
// Captures the thick-thin contrast and calligraphic quality of Greek Orthodox
// manuscript letterforms. Used in liturgical books and Byzantine iconographic texts.
export const Fonts = {
  serif:        'IMFellEnglish_400Regular',
  serifItalic:  'IMFellEnglish_400Regular_Italic',
  display:      'Cinzel_400Regular',
  displayBold:  'Cinzel_700Bold',
};

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32,
};

export const SeasonColors = {
  'great-fast':    { bg: 'rgba(192,0,26,0.18)', text: '#E8001F', border: 'rgba(192,0,26,0.4)' },
  'holy-week':     { bg: 'rgba(192,0,26,0.35)', text: '#FF3355', border: 'rgba(192,0,26,0.6)' },
  'pascha':        { bg: 'rgba(200,150,42,0.15)', text: '#C8962A', border: 'rgba(200,150,42,0.35)' },
  'pentecost':     { bg: 'rgba(192,0,26,0.1)', text: '#C0001A', border: 'rgba(192,0,26,0.25)' },
  'nativity-fast': { bg: 'rgba(192,0,26,0.08)', text: '#8A0012', border: 'rgba(192,0,26,0.2)' },
  'ordinary':      { bg: 'rgba(30,30,30,0.9)', text: '#6A6A6A', border: '#2A2A2A' },
};
