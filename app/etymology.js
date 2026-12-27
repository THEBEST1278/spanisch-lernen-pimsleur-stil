// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is built from: [Spanish, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'adiós': { en: 'auf Wiedersehen, tschüss', parts: [['a', 'a', 'zu, an'], ['Dios', 'djos', 'Gott']], note: 'Adiós heißt: (Ich befehle dich) Gott an. Genau so ist auch das französische adieu entstanden, und daraus unser tschüss.' },
  'bienvenido': { en: 'willkommen (zu einem Mann)', parts: [['bien', 'bjen', 'gut'], ['venido', 'be-NI-do', 'gekommen']], note: 'Gut gekommen, so gebaut wie das deutsche willkommen. Zu einer Frau: bienvenida.' },
  'bienvenida': { en: 'willkommen (zu einer Frau)', parts: [['bien', 'bjen', 'gut'], ['venida', 'be-NI-da', 'gekommen']] },
  'ojalá': { en: 'hoffentlich', parts: [['ojalá', 'o-cha-LA', 'aus dem Arabischen: so Gott will']], note: 'In Spanien sprach man achthundert Jahre lang auch Arabisch, und Tausende Wörter sind geblieben: almohada, Kissen; azúcar, Zucker; aceite, Öl.' },
  'azúcar': { en: 'Zucker', parts: [['azúcar', 'a-ßU-kar', 'aus dem Arabischen as-sukkar']], note: 'Wörter, die mit a- oder al- anfangen, kommen oft aus dem Arabischen, wo al der Artikel ist. Auch das deutsche Zucker stammt daher.' },
  'cacahuate': { en: 'Erdnuss', parts: [['cacahuate', 'ka-ka-UA-te', 'aus dem Nahuatl tlālcacahuatl, Erdkakao']], note: 'Aus dem Nahuatl, der Sprache der Azteken, kommen auch die deutschen Wörter Schokolade, Tomate, Avocado und Chili.' },
  'jitomate': { en: 'Tomate', parts: [['jitomate', 'chi-to-MA-te', 'aus dem Nahuatl xictomatl, Nabeltomate']], note: 'Tomate allein ist in Mexiko die grüne Tomatillo.' },
  'tianguis': { en: 'Straßenmarkt unter freiem Himmel', parts: [['tianguis', 'TJAN-gis', 'aus dem Nahuatl tianquiztli, Markt']], note: 'Die Märkte der Azteken versetzten die Spanier in Staunen; das Wort ist geblieben.' },
  'zócalo': { en: 'Hauptplatz', parts: [['zócalo', 'ßO-ka-lo', 'Sockel, der Fuß einer Statue']], note: 'Auf dem Hauptplatz von Mexiko-Stadt stand einst nur der Sockel eines geplanten Denkmals. Die Leute nannten ihn el zócalo, den Sockel, und der Name ging auf alle Stadtplätze über.' },
  'cumpleaños': { en: 'Geburtstag', parts: [['cumple', 'KUM-ple', 'vollendet'], ['años', 'A-njos', 'Jahre']], note: 'Der Tag, an dem du deine Jahre vollendest.' },
  'desayuno': { en: 'Frühstück', parts: [['des-', 'des', 'ent-, weg-'], ['ayuno', 'a-JU-no', 'Fasten']], note: 'Das Fasten brechen, wie das englische breakfast.' },
  'contraseña': { en: 'Passwort', parts: [['contra', 'KON-tra', 'gegen'], ['seña', 'ßE-nja', 'Zeichen']], note: 'Ein Gegenzeichen: das Wort, nach dem die Wache fragte.' },
  'aeropuerto': { en: 'Flughafen', parts: [['aero', 'a-E-ro', 'Luft'], ['puerto', 'PUER-to', 'Hafen']] },
  'pasaporte': { en: 'Reisepass', parts: [['pasa', 'PA-ßa', 'geht durch'], ['porte', 'POR-te', 'Hafen, Tor']] },
  'despacio': { en: 'langsam', parts: [['de', 'de', 'mit'], ['espacio', 'es-PA-ßjo', 'Raum, Platz']], note: 'Mit Raum, ohne Eile.' },
  'domingo': { en: 'Sonntag', parts: [['domingo', 'do-MIN-go', 'aus dem Lateinischen dominicus, (Tag) des Herrn']], note: 'Sábado kommt von Sabbat. Montag bis Freitag heißen nach dem Mond (lunes), Mars (martes), Merkur (miércoles), Jupiter (jueves) und Venus (viernes).' },
  'miércoles': { en: 'Mittwoch', parts: [['miércoles', 'MJER-ko-les', '(Tag) des Merkur']] },
  'mañana': { en: 'morgen; der Morgen', parts: [['mañana', 'ma-NJA-na', 'aus dem Lateinischen (hora) maneana, eine frühe Stunde']], note: 'Wie im Deutschen: Dasselbe Wort heißt der Morgen (la mañana) und morgen (mañana).' },
  'ahorita': { en: 'gleich; irgendwann', parts: [['ahora', 'a-O-ra', 'jetzt'], ['-ita', 'I-ta', 'klein, -chen']], note: 'Ein kleines Jetzt. Mexikaner hängen überall -ito und -ita an, wie das deutsche -chen: cafecito, Käffchen; poquito, bisschen.' },
  'vámonos': { en: 'los geht\'s!', parts: [['vamos', 'BA-mos', 'wir gehen, gehen wir'], ['nos', 'nos', 'uns']], note: 'Machen wir uns auf: Das s von vamos fällt vor nos weg.' },
};

// Word patterns: how words change from German to Spanish, and the false friends (Words › Families).
//   { root: the Spanish side, en: the German side, note (optional), words: [[Spanish, pronunciation, meaning], ...] }
window.ROOTS = [
  { root: '-ción', en: 'deutsch -tion', words: [['información', 'in-for-ma-ßJON', 'Information'], ['estación', 'es-ta-ßJON', 'Station, Bahnhof'], ['nación', 'na-ßJON', 'Nation'], ['reservación', 'rre-ßer-ba-ßJON', 'Reservierung'], ['educación', 'e-du-ka-ßJON', 'Erziehung; gutes Benehmen']] },
  { root: '-dad', en: 'deutsch -tät, -heit, -keit', words: [['universidad', 'u-ni-ber-ßi-DAD', 'Universität'], ['calidad', 'ka-li-DAD', 'Qualität'], ['posibilidad', 'po-ßi-bi-li-DAD', 'Möglichkeit'], ['ciudad', 'ßju-DAD', 'Stadt']] },
  { root: '-mente', en: 'deutsch -weise, -lich', note: 'Aus dem Eigenschaftswort wird ein Umstandswort: normal, normalmente.', words: [['normalmente', 'nor-mal-MEN-te', 'normalerweise'], ['finalmente', 'fi-nal-MEN-te', 'schließlich'], ['exactamente', 'ek-ßak-ta-MEN-te', 'genau'], ['rápidamente', 'RRA-pi-da-MEN-te', 'schnell']] },
  { root: '-ble', en: 'deutsch -bel, -bar, -lich', words: [['posible', 'po-ßI-ble', 'möglich'], ['increíble', 'in-kre-I-ble', 'unglaublich'], ['terrible', 'te-RRI-ble', 'schrecklich'], ['amable', 'a-MA-ble', 'freundlich, nett']] },
  { root: '-ante, -ente', en: 'deutsch -ant, -ent', words: [['interesante', 'in-te-re-ßAN-te', 'interessant'], ['inteligente', 'in-te-li-CHEN-te', 'intelligent'], ['restaurante', 'rres-tau-RAN-te', 'Restaurant'], ['importante', 'im-por-TAN-te', 'wichtig'], ['diferente', 'di-fe-REN-te', 'anders, verschieden']] },
  { root: '-ía, -ia', en: 'deutsch -ie', words: [['tecnología', 'tek-no-lo-CHI-a', 'Technologie, Technik'], ['energía', 'e-ner-CHI-a', 'Energie'], ['familia', 'fa-MI-lja', 'Familie'], ['policía', 'po-li-ßI-a', 'Polizei'], ['farmacia', 'far-MA-ßja', 'Apotheke']] },
  { root: '-ario', en: 'deutsch -ar, -är', words: [['vocabulario', 'bo-ka-bu-LA-rjo', 'Wortschatz, Vokabular'], ['diccionario', 'dik-ßjo-NA-rjo', 'Wörterbuch'], ['aniversario', 'a-ni-ber-ßA-rjo', 'Jahrestag'], ['salario', 'ßa-LA-rjo', 'Gehalt']] },
  { root: '-oso', en: 'deutsch -ös', words: [['nervioso', 'ner-BJO-ßo', 'nervös'], ['generoso', 'che-ne-RO-ßo', 'großzügig, generös'], ['famoso', 'fa-MO-ßo', 'berühmt'], ['delicioso', 'de-li-ßJO-ßo', 'köstlich']] },
  { root: '-ista', en: 'deutsch -ist', note: 'Für einen Mann und eine Frau gleich: el turista, la turista.', words: [['turista', 'tu-RIS-ta', 'Tourist, Touristin'], ['artista', 'ar-TIS-ta', 'Künstler, Künstlerin'], ['dentista', 'den-TIS-ta', 'Zahnarzt, Zahnärztin']] },
  { root: '-ema, -ama', en: 'deutsch -em, -amm', note: 'Sie enden auf -a, sind aber männlich: el problema.', words: [['problema', 'pro-BLE-ma', 'Problem'], ['sistema', 'ßis-TE-ma', 'System'], ['programa', 'pro-GRA-ma', 'Programm']] },
  { root: '-ico, -ica', en: 'deutsch -isch, -ik', words: [['fantástico', 'fan-TAS-ti-ko', 'fantastisch'], ['música', 'MU-ßi-ka', 'Musik'], ['médico', 'ME-di-ko', 'Arzt; medizinisch'], ['público', 'PU-bli-ko', 'öffentlich; Publikum']] },
  { root: '-al', en: 'deutsch -al (gleich)', note: 'Viele Wörter sind einfach gleich, nur spanisch ausgesprochen.', words: [['normal', 'nor-MAL', 'normal'], ['final', 'fi-NAL', 'Ende; Finale'], ['hospital', 'os-pi-TAL', 'Krankenhaus, Hospital'], ['capital', 'ka-pi-TAL', 'Hauptstadt; Kapital']] },
  { root: '¡Ojo!', en: 'falsche Freunde', note: 'Sie sehen aus wie deutsche Wörter, bedeuten aber etwas anderes. ¡Ojo!, wörtlich Auge, heißt: pass auf!', words: [['firma', 'FIR-ma', 'Unterschrift (nicht die Firma)'], ['regalo', 'rre-GA-lo', 'Geschenk (nicht das Regal)'], ['gimnasio', 'chim-NA-ßjo', 'Fitnessstudio (nicht das Gymnasium)'], ['mantel', 'man-TEL', 'Tischdecke (nicht der Mantel)'], ['carta', 'KAR-ta', 'Brief (nicht die Karte)'], ['concurso', 'kon-KUR-ßo', 'Wettbewerb (nicht der Konkurs)'], ['bombero', 'bom-BE-ro', 'Feuerwehrmann']] },
];
