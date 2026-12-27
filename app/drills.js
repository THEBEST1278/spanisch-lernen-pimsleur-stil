// New sentences for the listening drill: things the learner has never heard, built only from words they
// already know. One set per unit, unlocked when that unit's words have been learned. The sentences in a
// set are close to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Spanish, pronunciation, meaning in German]   gender marks as in course.js
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buenos días, ¿cómo estás?', 'BUE-nos DI-as, ¿KO-mo es-TAS?', 'Guten Morgen, wie geht\'s dir?'],
    ['buenas noches, ¿cómo estás?', 'BUE-nas NO-tsches, ¿KO-mo es-TAS?', 'Guten Abend, wie geht\'s dir?'],
    ['bien, ¿y tú?', 'bjen, ¿i tu?', 'Gut, und dir?'],
    ['no, gracias', 'no, GRA-ßjas', 'Nein, danke.'],
    ['sí, por favor', 'ßi, por fa-BOR', 'Ja, bitte.'],
  ] },
  { unit: 'getting-by', items: [
    ['no hablo inglés', 'no A-blo in-GLES', 'Ich spreche kein Englisch.'],
    ['¿hablas español?', '¿A-blas es-pa-NJOL?', 'Sprichst du Spanisch?'],
    ['entiendo un poco', 'en-TJEN-do un PO-ko', 'Ich verstehe ein bisschen.'],
    ['no sé español', 'no ße es-pa-NJOL', 'Ich kann kein Spanisch.'],
  ] },
  { unit: 'numbers', items: [
    ['uno, dos, tres', 'U-no, dos, tres', 'eins, zwei, drei'],
    ['cuatro, cinco, seis', 'KUA-tro, ßIN-ko, ßejs', 'vier, fünf, sechs'],
    ['siete, ocho, nueve', 'ßJE-te, O-tscho, NUE-be', 'sieben, acht, neun'],
    ['diez, nueve, ocho', 'djes, NUE-be, O-tscho', 'zehn, neun, acht'],
  ] },
  { unit: 'money', items: [
    ['cuesta veinte pesos', 'KUES-ta BEJN-te PE-ßos', 'Es kostet zwanzig Pesos.'],
    ['cuesta cincuenta pesos', 'KUES-ta ßin-KUEN-ta PE-ßos', 'Es kostet fünfzig Pesos.'],
    ['no está caro', 'no es-TA KA-ro', 'Es ist nicht teuer.'],
    ['está muy barato', 'es-TA muj ba-RA-to', 'Es ist sehr billig.'],
  ] },
  { unit: 'want-have-can', items: [
    ['quiero café', 'KJE-ro ka-FE', 'Ich will Kaffee.'],
    ['no quiero agua', 'no KJE-ro A-gua', 'Ich will kein Wasser.'],
    ['¿tienes wifi?', '¿TJE-nes UAI-fai?', 'Hast du WLAN?'],
    ['no tengo café', 'no TEN-go ka-FE', 'Ich habe keinen Kaffee.'],
  ] },
  { unit: 'question-words', items: [
    ['¿dónde está?', '¿DON-de es-TA?', 'Wo ist es?'],
    ['¿quién es?', '¿kjen es?', 'Wer ist es?'],
    ['¿cuándo abre?', '¿KUAN-do A-bre?', 'Wann macht es auf?'],
    ['¿qué es?', '¿ke es?', 'Was ist es?'],
  ] },
  { unit: 'cafe', items: [
    ['dos cafés, por favor', 'dos ka-FES, por fa-BOR', 'Zwei Kaffee, bitte.'],
    ['un café sin leche', 'un ka-FE ßin LE-tsche', 'Ein Kaffee ohne Milch.'],
    ['un jugo para llevar', 'un CHU-go PA-ra je-BAR', 'Ein Saft zum Mitnehmen.'],
    ['café con azúcar', 'ka-FE kon a-ßU-kar', 'Kaffee mit Zucker.'],
  ] },
  { unit: 'food', items: [
    ['tengo mucha hambre', 'TEN-go MU-tscha AM-bre', 'Ich habe großen Hunger.'],
    ['dos tacos sin carne', 'dos TA-kos ßin KAR-ne', 'Zwei Tacos ohne Fleisch.'],
    ['¿qué me recomiendas?', '¿ke me rre-ko-MJEN-das?', 'Was empfiehlst du mir?'],
    ['no pica mucho', 'no PI-ka MU-tscho', 'Es ist nicht sehr scharf.'],
  ] },
  { unit: 'shopping', items: [
    ['¿me lo llevo?', '¿me lo JE-bo?', 'Soll ich es nehmen?'],
    ['está abierto', 'es-TA a-BJER-to', 'Es ist geöffnet.'],
    ['no está cerrado', 'no es-TA ße-RRA-do', 'Es ist nicht geschlossen.'],
    ['¿tiene una bolsa?', '¿TJE-ne U-na BOL-ßa?', 'Haben Sie eine Tüte?'],
  ] },
  { unit: 'directions', items: [
    ['está a la izquierda', 'es-TA a la is-KJER-da', 'Es ist links.'],
    ['está a la derecha', 'es-TA a la de-RE-tscha', 'Es ist rechts.'],
    ['no está lejos', 'no es-TA LE-chos', 'Es ist nicht weit.'],
    ['¿está cerca?', '¿es-TA ßER-ka?', 'Ist es in der Nähe?'],
  ] },
  { unit: 'transport', items: [
    ['dos boletos, por favor', 'dos bo-LE-tos, por fa-BOR', 'Zwei Fahrkarten, bitte.'],
    ['al centro, por favor', 'al ßEN-tro, por fa-BOR', 'Ins Zentrum, bitte.'],
    ['¿qué camión va al aeropuerto?', '¿ke ka-MJON ba al a-e-ro-PUER-to?', 'Welcher Bus fährt zum Flughafen?'],
    ['me bajo en el centro', 'me BA-cho en el ßEN-tro', 'Ich steige im Zentrum aus.'],
  ] },
  { unit: 'about-you', items: [
    ['vivo en México', 'BI-bo en ME-chi-ko', 'Ich wohne in Mexiko.'],
    ['¿dónde trabajas?', '¿DON-de tra-BA-chas?', 'Wo arbeitest du?'],
    ['tengo veinte años', 'TEN-go BEJN-te A-njos', 'Ich bin zwanzig.'],
    ['no estoy {casado|casada}', 'no es-TOJ {ka-ßA-do|ka-ßA-da}', 'Ich bin nicht verheiratet.'],
  ] },
  { unit: 'family', items: [
    ['tengo un hijo', 'TEN-go un I-cho', 'Ich habe einen Sohn.'],
    ['tengo una hija', 'TEN-go U-na I-cha', 'Ich habe eine Tochter.'],
    ['no tengo hijos', 'no TEN-go I-chos', 'Ich habe keine Kinder.'],
    ['ella es mi mamá', 'E-ja es mi ma-MA', 'Sie ist meine Mama.'],
  ] },
  { unit: 'free-time', items: [
    ['me gusta la música', 'me GUS-ta la MU-ßi-ka', 'Ich mag Musik.'],
    ['no me gusta el futbol', 'no me GUS-ta el FUT-bol', 'Ich mag Fußball nicht.'],
    ['¿te gusta leer?', '¿te GUS-ta le-ER?', 'Liest du gern?'],
    ['me encanta la playa', 'me en-KAN-ta la PLA-ja', 'Ich liebe den Strand.'],
  ] },
  { unit: 'days', items: [
    ['hoy es lunes', 'oj es LU-nes', 'Heute ist Montag.'],
    ['mañana es sábado', 'ma-NJA-na es ßA-ba-do', 'Morgen ist Samstag.'],
    ['ayer fue domingo', 'a-JER fue do-MIN-go', 'Gestern war Sonntag.'],
    ['nos vemos el viernes', 'nos BE-mos el BJER-nes', 'Wir sehen uns am Freitag.'],
  ] },
  { unit: 'telling-time', items: [
    ['son las dos', 'ßon las dos', 'Es ist zwei Uhr.'],
    ['son las dos y media', 'ßon las dos i ME-dja', 'Es ist halb drei.'],
    ['a las nueve de la noche', 'a las NUE-be de la NO-tsche', 'Um neun Uhr abends.'],
    ['en diez minutos', 'en djes mi-NU-tos', 'In zehn Minuten.'],
  ] },
  { unit: 'weather', items: [
    ['hoy hace frío', 'oj A-ße FRI-o', 'Heute ist es kalt.'],
    ['mañana hace calor', 'ma-NJA-na A-ße ka-LOR', 'Morgen ist es heiß.'],
    ['no está lloviendo', 'no es-TA jo-BJEN-do', 'Es regnet nicht.'],
    ['hoy hace sol', 'oj A-ße ßol', 'Heute scheint die Sonne.'],
  ] },
  { unit: 'feelings', items: [
    ['estoy muy {cansado|cansada}', 'es-TOJ muj {kan-ßA-do|kan-ßA-da}', 'Ich bin sehr müde.'],
    ['no estoy triste', 'no es-TOJ TRIS-te', 'Ich bin nicht traurig.'],
    ['¿estás {>contento|contenta}?', '¿es-TAS {>kon-TEN-to|kon-TEN-ta}?', 'Bist du froh?'],
    ['estoy muy bien', 'es-TOJ muj bjen', 'Mir geht es sehr gut.'],
  ] },
  { unit: 'health', items: [
    ['me duele mucho la cabeza', 'me DUE-le MU-tscho la ka-BE-ßa', 'Mir tut der Kopf sehr weh.'],
    ['no me siento bien', 'no me ßJEN-to bjen', 'Ich fühle mich nicht gut.'],
    ['¿dónde está el doctor?', '¿DON-de es-TA el dok-TOR?', 'Wo ist der Arzt?'],
    ['necesito una farmacia', 'ne-ße-ßI-to U-na far-MA-ßja', 'Ich brauche eine Apotheke.'],
  ] },
  { unit: 'past-1', items: [
    ['ayer comí tacos', 'a-JER ko-MI TA-kos', 'Gestern habe ich Tacos gegessen.'],
    ['fui al centro', 'fui al ßEN-tro', 'Ich bin ins Zentrum gegangen.'],
    ['compré un café', 'kom-PRE un ka-FE', 'Ich habe einen Kaffee gekauft.'],
    ['no dormí bien', 'no dor-MI bjen', 'Ich habe nicht gut geschlafen.'],
  ] },
  { unit: 'future-1', items: [
    ['voy a comer tacos', 'boj a ko-MER TA-kos', 'Ich werde Tacos essen.'],
    ['mañana voy al centro', 'ma-NJA-na boj al ßEN-tro', 'Morgen gehe ich ins Zentrum.'],
    ['vamos a ir a la playa', 'BA-mos a ir a la PLA-ja', 'Wir werden an den Strand gehen.'],
    ['el lunes voy a trabajar', 'el LU-nes boj a tra-ba-CHAR', 'Am Montag werde ich arbeiten.'],
  ] },
];
