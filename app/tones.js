// Spanish has no tones, so the engine's tone tools (from the Thai course) stay switched off: check() never finds
// a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in one sound a
// German speaker easily mixes up, and KINDS, their labels.
//   { key, kind, title, words: [[Spanish, pronunciation, meaning], ...] }
(function () {
  const SOUNDS = [
    { key: 'r-1', kind: 'r', title: 'r oder rr', words: [['pero', 'PE-ro', 'aber'], ['perro', 'PE-rro', 'Hund']] },
    { key: 'r-2', kind: 'r', title: 'r oder rr', words: [['caro', 'KA-ro', 'teuer'], ['carro', 'KA-rro', 'Auto']] },
    { key: 'r-3', kind: 'r', title: 'r oder rr', words: [['cero', 'ßE-ro', 'null'], ['cerro', 'ßE-rro', 'Hügel']] },
    { key: 'p-1', kind: 'p', title: 'p oder b', words: [['peso', 'PE-ßo', 'Peso; Gewicht'], ['beso', 'BE-ßo', 'Kuss']] },
    { key: 'p-2', kind: 'p', title: 'p oder b', words: [['pata', 'PA-ta', 'Pfote'], ['bata', 'BA-ta', 'Morgenmantel']] },
    { key: 't-1', kind: 't', title: 't oder d', words: [['tía', 'TI-a', 'Tante'], ['día', 'DI-a', 'Tag']] },
    { key: 't-2', kind: 't', title: 't oder d', words: [['cuanto', 'KUAN-to', 'so viel wie'], ['cuando', 'KUAN-do', 'wenn, als']] },
    { key: 'k-1', kind: 'k', title: 'k oder g', words: [['coma', 'KO-ma', 'Komma'], ['goma', 'GO-ma', 'Gummi']] },
    { key: 'ny-1', kind: 'ny', title: 'n oder ñ', words: [['cana', 'KA-na', 'ein graues Haar'], ['caña', 'KA-nja', 'Rohr, Zuckerrohr']] },
    { key: 'ny-2', kind: 'ny', title: 'n oder ñ', words: [['pena', 'PE-na', 'Kummer; Verlegenheit'], ['peña', 'PE-nja', 'Fels; ein Musikklub']] },
    { key: 'stress-1', kind: 'stress', title: 'welche Silbe ist stark?', words: [['papa', 'PA-pa', 'Kartoffel'], ['papá', 'pa-PA', 'Papa']] },
    { key: 'stress-2', kind: 'stress', title: 'welche Silbe ist stark?', words: [['hablo', 'A-blo', 'ich spreche'], ['habló', 'a-BLO', 'er sprach']] },
    { key: 'stress-3', kind: 'stress', title: 'welche Silbe ist stark?', words: [['esta', 'ES-ta', 'diese'], ['está', 'es-TA', 'ist']] },
    { key: 'stress-4', kind: 'stress', title: 'welche Silbe ist stark?', words: [['como', 'KO-mo', 'ich esse; wie'], ['comió', 'ko-MJO', 'er aß']] },
  ];
  const KINDS = { r: 'r oder rr', p: 'p oder b', t: 't oder d', k: 'k oder g', ny: 'n oder ñ', stress: 'Betonung' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // what the engine expects of a language with tones or stress marks, empty:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
