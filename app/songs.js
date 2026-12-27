// Songs whose words are free to use: traditional Mexican and Latin American songs, and a Bible verse from the
// Reina-Valera of 1909.
//   sections: lines of th (Spanish), rom (pronunciation guide), en (meaning in German), gloss: [meaning, Spanish]
//             pairs in the order of the meaning, so it lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pollitos', title: 'los pollitos dicen', titleEn: 'Die kleinen Küken',
    artist: 'Traditionell · ein Kinderlied',
    source: yt('Los pollitos dicen canción'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'Die kleinen Küken sagen piep, piep, piep: das erste Lied vieler mexikanischer Kinder. Am leichtesten fängst du hier an.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'los pollitos dicen pío, pío, pío', rom: 'los po-JI-tos DI-ßen PI-o, PI-o, PI-o', en: 'Die kleinen Küken sagen piep, piep, piep', gloss: [['Die', 'los'], ['kleinen Küken', 'pollitos'], ['sagen', 'dicen'], ['piep', 'pío']] },
        { th: 'cuando tienen hambre, cuando tienen frío', rom: 'KUAN-do TJE-nen AM-bre, KUAN-do TJE-nen FRI-o', en: 'wenn sie Hunger haben, wenn sie frieren', gloss: [['wenn', 'cuando'], ['Hunger', 'hambre'], ['haben', 'tienen'], ['frieren', 'frío']] },
        { th: 'la gallina busca el maíz y el trigo', rom: 'la ga-JI-na BUS-ka el ma-IS i el TRI-go', en: 'Die Henne sucht den Mais und den Weizen', gloss: [['Die', 'la'], ['Henne', 'gallina'], ['sucht', 'busca'], ['den Mais', 'maíz'], ['und', 'y'], ['den Weizen', 'trigo']] },
        { th: 'les da la comida y les presta abrigo', rom: 'les da la ko-MI-da i les PRES-ta a-BRI-go', en: 'sie gibt ihnen Futter und hält sie warm', gloss: [['gibt', 'da'], ['ihnen', 'les'], ['Futter', 'comida'], ['und', 'y'], ['hält sie warm', ['presta', 'abrigo']]] },
      ] },
    ],
    words: [
      { id: 'song-pollitos', en: 'kleine Küken', th: 'pollitos', rom: 'po-JI-tos' },
      { id: 'song-dicen', en: 'sie sagen', th: 'dicen', rom: 'DI-ßen' },
      { id: 'song-gallina', en: 'Henne', th: 'gallina', rom: 'ga-JI-na' },
      { id: 'song-busca', en: 'sucht', th: 'busca', rom: 'BUS-ka' },
      { id: 'song-maiz', en: 'Mais', th: 'maíz', rom: 'ma-IS' },
      { id: 'song-comida', en: 'Essen; die Hauptmahlzeit am Nachmittag', th: 'comida', rom: 'ko-MI-da' },
      { id: 'song-abrigo', en: 'Schutz, Wärme; ein Mantel', th: 'abrigo', rom: 'a-BRI-go' },
    ],
  },
  {
    id: 'naranja-dulce', title: 'naranja dulce', titleEn: 'Süße Orange',
    artist: 'Traditionell · ein Kreisspiel',
    source: yt('Naranja dulce limón partido canción'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'Süße Orange, halbierte Zitrone: Kinder singen es im Kreis, und das Kind in der Mitte sucht sich jemanden zum Umarmen aus.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'naranja dulce, limón partido', rom: 'na-RAN-cha DUL-ße, li-MON par-TI-do', en: 'Süße Orange, halbierte Limette', gloss: [['Süße', 'dulce'], ['Orange', 'naranja'], ['halbierte', 'partido'], ['Limette', 'limón']] },
        { th: 'dame un abrazo que yo te pido', rom: 'DA-me un a-BRA-ßo ke jo te PI-do', en: 'gib mir eine Umarmung, ich bitte dich darum', gloss: [['gib mir', 'dame'], ['eine Umarmung', 'abrazo'], ['ich', 'yo'], ['bitte', 'pido'], ['dich', 'te']] },
        { th: 'si fueran falsos mis juramentos', rom: 'ßi FUE-ran FAL-ßos mis chu-ra-MEN-tos', en: 'wenn meine Schwüre falsch wären', gloss: [['wenn', 'si'], ['meine', 'mis'], ['Schwüre', 'juramentos'], ['falsch', 'falsos'], ['wären', 'fueran']] },
        { th: 'en poco tiempo se olvidarán', rom: 'en PO-ko TJEM-po ße ol-bi-da-RAN', en: 'in kurzer Zeit wären sie vergessen', gloss: [['in', 'en'], ['kurzer', 'poco'], ['Zeit', 'tiempo'], ['wären sie vergessen', ['se', 'olvidarán']]] },
      ] },
    ],
    words: [
      { id: 'song-naranja', en: 'Orange, Apfelsine', th: 'naranja', rom: 'na-RAN-cha' },
      { id: 'song-dulce', en: 'süß; eine Süßigkeit', th: 'dulce', rom: 'DUL-ße' },
      { id: 'song-limon', en: 'Limette, Zitrone', th: 'limón', rom: 'li-MON', note: [{ en: 'In Mexiko ist limón die kleine grüne Limette.' }] },
      { id: 'song-dame', en: 'gib mir', th: 'dame', rom: 'DA-me' },
      { id: 'song-abrazo', en: 'eine Umarmung', th: 'abrazo', rom: 'a-BRA-ßo' },
      { id: 'song-pido', en: 'ich bitte um', th: 'pido', rom: 'PI-do' },
    ],
  },
  {
    id: 'arroz-con-leche', title: 'arroz con leche', titleEn: 'Milchreis',
    artist: 'Traditionell · ein Kreisspiel',
    source: yt('Arroz con leche me quiero casar canción'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'Milchreis, ich will heiraten: ein altes Lied aus Spanien, das man in ganz Mexiko im Kreis singt.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'arroz con leche, me quiero casar', rom: 'a-RROS kon LE-tsche, me KJE-ro ka-ßAR', en: 'Milchreis, ich will heiraten', gloss: [['Milchreis', ['arroz', 'leche']], ['ich will', 'quiero'], ['heiraten', ['me', 'casar']]] },
        { th: 'con una mexicana de la capital', rom: 'kon U-na me-chi-KA-na de la ka-pi-TAL', en: 'ein Mädchen aus Mexiko, aus der Hauptstadt', gloss: [['ein', 'una'], ['Mädchen aus Mexiko', 'mexicana'], ['aus', 'de'], ['der Hauptstadt', 'capital']] },
        { th: 'que sepa coser, que sepa bordar', rom: 'ke ßE-pa ko-ßER, ke ßE-pa bor-DAR', en: 'das nähen kann, das sticken kann', gloss: [['das', 'que'], ['nähen', 'coser'], ['kann', 'sepa'], ['sticken', 'bordar']] },
        { th: 'que ponga la mesa en su santo lugar', rom: 'ke PON-ga la ME-ßa en ßu ßAN-to lu-GAR', en: 'das den Tisch deckt, an seinem rechten Platz', gloss: [['das', 'que'], ['den Tisch', 'mesa'], ['deckt', 'ponga'], ['an', 'en'], ['seinem', 'su'], ['rechten', 'santo'], ['Platz', 'lugar']] },
      ] },
    ],
    words: [
      { id: 'song-arroz', en: 'Reis', th: 'arroz', rom: 'a-RROS' },
      { id: 'song-leche', en: 'Milch', th: 'leche', rom: 'LE-tsche' },
      { id: 'song-casar', en: 'verheiraten (casarse: heiraten)', th: 'casar', rom: 'ka-ßAR' },
      { id: 'song-sepa', en: 'kann, weiß (in einem Wunsch)', th: 'sepa', rom: 'ßE-pa' },
      { id: 'song-coser', en: 'nähen', th: 'coser', rom: 'ko-ßER' },
      { id: 'song-lugar', en: 'Ort, Platz', th: 'lugar', rom: 'lu-GAR' },
    ],
  },
  {
    id: 'mananitas', title: 'las mañanitas', titleEn: 'Die Morgenlieder',
    artist: 'Traditionell · das mexikanische Geburtstagslied',
    source: yt('Las mañanitas tradicional'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'Man singt es frühmorgens an Geburtstagen und Namenstagen, oft mit einer Mariachi-Gruppe unter dem Fenster. Jeder in Mexiko kennt es.',
    sections: [
      { name: 'Strophe 1', lines: [
        { th: 'estas son las mañanitas', rom: 'ES-tas ßon las ma-nja-NI-tas', en: 'Das sind die Morgenlieder', gloss: [['Das', 'estas'], ['sind', 'son'], ['die', 'las'], ['Morgenlieder', 'mañanitas']] },
        { th: 'que cantaba el rey David', rom: 'ke kan-TA-ba el rrej da-BID', en: 'die König David sang', gloss: [['die', 'que'], ['König', 'rey'], ['David', 'David'], ['sang', 'cantaba']] },
        { th: 'hoy por ser día de tu santo', rom: 'oj por ßer DI-a de tu ßAN-to', en: 'heute, weil dein Namenstag ist', gloss: [['heute', 'hoy'], ['weil', 'por'], ['dein', 'tu'], ['Namenstag', ['santo', 'día']], ['ist', 'ser']] },
        { th: 'te las cantamos a ti', rom: 'te las kan-TA-mos a ti', en: 'singen wir sie dir', gloss: [['singen wir', 'cantamos'], ['sie', 'las'], ['dir', ['a', 'ti']]] },
      ] },
      { name: 'Strophe 2', lines: [
        { th: 'despierta, mi bien, despierta', rom: 'des-PJER-ta, mi bjen, des-PJER-ta', en: 'Wach auf, mein Schatz, wach auf', gloss: [['Wach auf', 'despierta'], ['mein', 'mi'], ['Schatz', 'bien']] },
        { th: 'mira que ya amaneció', rom: 'MI-ra ke ja a-ma-ne-ßJO', en: 'schau, es ist schon Tag geworden', gloss: [['schau', 'mira'], ['es ist schon', 'ya'], ['Tag geworden', 'amaneció']] },
        { th: 'ya los pajarillos cantan', rom: 'ja los pa-cha-RI-jos KAN-tan', en: 'schon singen die kleinen Vögel', gloss: [['schon', 'ya'], ['singen', 'cantan'], ['die', 'los'], ['kleinen Vögel', 'pajarillos']] },
        { th: 'la luna ya se metió', rom: 'la LU-na ja ße me-TJO', en: 'der Mond ist schon untergegangen', gloss: [['der', 'la'], ['Mond', 'luna'], ['ist schon', 'ya'], ['untergegangen', ['se', 'metió']]] },
      ] },
    ],
    words: [
      { id: 'song-mananitas', en: 'Morgenlieder (zum Geburtstag)', th: 'mañanitas', rom: 'ma-nja-NI-tas' },
      { id: 'song-cantaba', en: 'sang (früher)', th: 'cantaba', rom: 'kan-TA-ba' },
      { id: 'song-rey', en: 'König', th: 'rey', rom: 'rrej' },
      { id: 'song-santo', en: 'Heiliger; Namenstag', th: 'santo', rom: 'ßAN-to' },
      { id: 'song-despierta', en: 'wach auf!', th: 'despierta', rom: 'des-PJER-ta' },
      { id: 'song-amanecio', en: 'es wurde Tag', th: 'amaneció', rom: 'a-ma-ne-ßJO' },
      { id: 'song-pajarillos', en: 'kleine Vögel, Vöglein', th: 'pajarillos', rom: 'pa-cha-RI-jos' },
      { id: 'song-luna', en: 'Mond', th: 'luna', rom: 'LU-na' },
    ],
  },
  {
    id: 'de-colores', title: 'de colores', titleEn: 'In Farben',
    artist: 'Traditionell',
    source: yt('De colores canción tradicional'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'In Farben: die Felder, die Vögel und der Regenbogen, und die große Liebe in vielen Farben. Man singt es bei Freizeiten, in Schulen und auf Familienfesten.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'de colores, de colores se visten los campos en la primavera', rom: 'de ko-LO-res, de ko-LO-res ße BIS-ten los KAM-pos en la pri-ma-BE-ra', en: 'In Farben, in Farben kleiden sich die Felder im Frühling', gloss: [['In', 'de'], ['Farben', 'colores'], ['kleiden sich', ['se', 'visten']], ['die Felder', 'campos'], ['im', 'en'], ['Frühling', 'primavera']] },
        { th: 'de colores, de colores son los pajaritos que vienen de afuera', rom: 'de ko-LO-res, de ko-LO-res ßon los pa-cha-RI-tos ke BJE-nen de a-FUE-ra', en: 'in Farben, in Farben sind die Vöglein, die von fern kommen', gloss: [['in', 'de'], ['Farben', 'colores'], ['sind', 'son'], ['die Vöglein', 'pajaritos'], ['die', 'que'], ['von fern', 'afuera'], ['kommen', 'vienen']] },
        { th: 'de colores, de colores es el arco iris que vemos lucir', rom: 'de ko-LO-res, de ko-LO-res es el AR-ko I-ris ke BE-mos lu-ßIR', en: 'in Farben, in Farben ist der Regenbogen, den wir leuchten sehen', gloss: [['in', 'de'], ['Farben', 'colores'], ['ist', 'es'], ['der Regenbogen', ['arco', 'iris']], ['leuchten', 'lucir'], ['sehen', 'vemos']] },
        { th: 'y por eso los grandes amores de muchos colores me gustan a mí', rom: 'i por E-ßo los GRAN-des a-MO-res de MU-tschos ko-LO-res me GUS-tan a mi', en: 'und darum gefallen mir die großen Lieben in vielen Farben', gloss: [['und', 'y'], ['darum', ['por', 'eso']], ['gefallen mir', ['gustan', 'mí']], ['die großen', 'grandes'], ['Lieben', 'amores'], ['in vielen', 'muchos'], ['Farben', 'colores']] },
      ] },
    ],
    words: [
      { id: 'song-colores', en: 'Farben', th: 'colores', rom: 'ko-LO-res' },
      { id: 'song-visten', en: 'sie kleiden', th: 'visten', rom: 'BIS-ten' },
      { id: 'song-campos', en: 'Felder, das Land', th: 'campos', rom: 'KAM-pos' },
      { id: 'song-primavera', en: 'Frühling', th: 'primavera', rom: 'pri-ma-BE-ra' },
      { id: 'song-pajaritos', en: 'kleine Vögel, Vöglein', th: 'pajaritos', rom: 'pa-cha-RI-tos' },
      { id: 'song-arco-iris', en: 'Regenbogen', th: 'arco iris', rom: 'AR-ko I-ris' },
      { id: 'song-amores', en: 'Lieben (Mehrzahl von Liebe)', th: 'amores', rom: 'a-MO-res' },
    ],
  },
  {
    id: 'mi-pastor', title: 'Jehová es mi pastor', titleEn: 'Der Herr ist mein Hirte',
    artist: 'Psalm 23,1 · viele Melodien',
    source: yt('Jehová es mi pastor nada me faltará alabanza'), sourceLabel: 'Auf YouTube anhören', video: '',
    about: 'Psalm 23,1: Der Herr ist mein Hirte, mir wird nichts mangeln, in den Worten der Reina-Valera-Bibel. Man singt ihn in Kirchen in ganz Mexiko.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'Jehová es mi pastor', rom: 'che-o-BA es mi pas-TOR', en: 'Der Herr ist mein Hirte', gloss: [['Der Herr', 'Jehová'], ['ist', 'es'], ['mein', 'mi'], ['Hirte', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da me fal-ta-RA', en: 'mir wird nichts mangeln', gloss: [['mir', 'me'], ['wird', 'faltará'], ['nichts', 'nada']] },
      ] },
    ],
    words: [
      { id: 'song-jehova', en: 'der Herr (Jehova, der Name Gottes in der Reina-Valera-Bibel)', th: 'Jehová', rom: 'che-o-BA' },
      { id: 'song-pastor', en: 'Hirte; Pastor', th: 'pastor', rom: 'pas-TOR' },
      { id: 'song-faltara', en: 'wird fehlen', th: 'faltará', rom: 'fal-ta-RA' },
    ],
  },
];

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Lied · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
