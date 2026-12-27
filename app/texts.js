// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Spanisch, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Schilder in der Stadt", kind: "Schilder", lines: [
    ["abierto", "a-BJER-to", "Geöffnet"],
    ["cerrado hoy", "ße-RRA-do oj", "Heute geschlossen"],
    ["salida", "ßa-LI-da", "Ausgang"],
    ["baño", "BA-njo", "Toilette"],
    ["farmacia", "far-MA-ßja", "Apotheke"],
  ], questions: [
    ["Welches Schild zeigt, wo es hinausgeht?", 2, 0, 4],
    ["Du hast Kopfschmerzen. Welches Schild suchst du?", 4, 3, 2],
    ["Welches sagt dir, dass du morgen wiederkommen sollst?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana stellt sich vor", kind: "Eine Vorstellung", lines: [
    ["¡hola! me llamo Ana.", "¡O-la! me JA-mo A-na.", "Hallo! Ich heiße Ana."],
    ["vivo en Guadalajara.", "BI-bo en gua-da-la-CHA-ra.", "Ich wohne in Guadalajara."],
    ["tengo treinta años y soy maestra.", "TEN-go TREJN-ta A-njos i ßoj ma-ES-tra.", "Ich bin dreißig und Lehrerin."],
    ["estoy casada y tengo dos hijos.", "es-TOJ ka-ßA-da i TEN-go dos I-chos.", "Ich bin verheiratet und habe zwei Kinder."],
    ["me gusta la música.", "me GUS-ta la MU-ßi-ka.", "Ich mag Musik."],
  ], questions: [
    ["Wie alt ist Ana?", "Dreißig", "Zwanzig", "Fünfzig"],
    ["Was ist sie von Beruf?", "Lehrerin", "Ärztin", "Studentin"],
    ["Wie viele Kinder hat sie?", "Zwei", "Eins", "Drei"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Ein Freund kommt zu spät", kind: "Eine Nachricht", lines: [
    ["¡hola! perdón, llego tarde.", "¡O-la! per-DON, JE-go TAR-de.", "Hallo! Entschuldige, ich bin spät dran."],
    ["está lloviendo mucho.", "es-TA jo-BJEN-do MU-tscho.", "Es regnet sehr."],
    ["estoy en el camión.", "es-TOJ en el ka-MJON.", "Ich bin im Bus."],
    ["llego al café en diez minutos.", "JE-go al ka-FE en djes mi-NU-tos.", "In zehn Minuten bin ich im Café."],
    ["¡tengo mucha hambre! ¡hasta luego!", "¡TEN-go MU-tscha AM-bre! ¡AS-ta LUE-go!", "Ich habe großen Hunger! Bis gleich!"],
  ], questions: [
    ["Wie ist das Wetter?", "Es regnet", "Die Sonne scheint", "Es schneit"],
    ["Wie kommt dein Freund?", "Mit dem Bus", "Mit dem Zug", "Zu Fuß"],
    ["Wo trefft ihr euch?", "Im Café", "Am Bahnhof", "Im Hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "Die Einkaufsliste", kind: "Ein Zettel", lines: [
    ["por favor, ve al mercado.", "por fa-BOR, be al mer-KA-do.", "Geh bitte zum Markt."],
    ["necesitamos pan, leche y huevos.", "ne-ße-ßi-TA-mos pan, LE-tsche i UE-bos.", "Wir brauchen Brot, Milch und Eier."],
    ["y un kilo de jitomates.", "i un KI-lo de chi-to-MA-tes.", "Und ein Kilo Tomaten."],
    ["no compres pescado: está muy caro.", "no KOM-pres pes-KA-do: es-TA muj KA-ro.", "Kauf keinen Fisch: Er ist zu teuer."],
    ["¡gracias! nos vemos en la noche.", "¡GRA-ßjas! nos BE-mos en la NO-tsche.", "Danke! Bis heute Abend."],
  ], questions: [
    ["Wie viele Tomaten sollst du kaufen?", "Ein Kilo", "Ein halbes Kilo", "Zwei Kilo"],
    ["Was sollst du nicht kaufen?", "Fisch", "Eier", "Brot"],
    ["Wann seht ihr euch?", "Heute Abend", "Morgen", "Am Sonntag"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Eine Nachricht aus Oaxaca", kind: "Eine Nachricht", lines: [
    ["¡hola! ahora estoy en Oaxaca.", "¡O-la! a-O-ra es-TOJ en ua-CHA-ka.", "Hallo! Ich bin jetzt in Oaxaca."],
    ["es mi primera vez aquí, y está muy bonito.", "es mi pri-ME-ra bes a-KI, i es-TA muj bo-NI-to.", "Ich bin zum ersten Mal hier, und es ist sehr schön."],
    ["ayer fui al museo.", "a-JER fui al mu-ßE-o.", "Gestern war ich im Museum."],
    ["la comida está muy buena y es barata.", "la ko-MI-da es-TA muj BUE-na i es ba-RA-ta.", "Das Essen ist sehr gut, und es ist billig."],
    ["mañana va a llover, entonces me quedo en el hotel.", "ma-NJA-na ba a jo-BER, en-TON-ßes me KE-do en el o-TEL.", "Morgen wird es regnen, also bleibe ich im Hotel."],
    ["¡te extraño!", "¡te eks-TRA-njo!", "Ich vermisse dich!"],
  ], questions: [
    ["Was hat deine Freundin gestern gemacht?", "Sie war im Museum", "Sie war auf dem Markt", "Sie war am Strand"],
    ["Wie ist das Essen?", "Gut und billig", "Gut, aber teuer", "Nicht sehr gut"],
    ["Warum bleibt sie morgen im Hotel?", "Es wird regnen", "Es wird zu heiß", "Das Museum ist geschlossen"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Eine Nachricht von Oma", kind: "Eine Nachricht", lines: [
    ["¡hola, mi amor! ¿cómo estás hoy?", "¡O-la, mi a-MOR! ¿KO-mo es-TAS oj?", "Hallo, mein Schatz! Wie geht es dir heute?"],
    ["tu mamá dice que tienes fiebre.", "tu ma-MA DI-ße ke TJE-nes FJE-bre.", "Deine Mama sagt, du hast Fieber."],
    ["toma té y duerme mucho.", "TO-ma te i DUER-me MU-tscho.", "Trink Tee und schlaf viel."],
    ["no vayas al trabajo mañana.", "no BA-jas al tra-BA-cho ma-NJA-na.", "Geh morgen nicht zur Arbeit."],
    ["oro por ti todos los días.", "O-ro por ti TO-dos los DI-as.", "Ich bete jeden Tag für dich."],
    ["¡que te mejores! ¡Dios te bendiga!", "¡ke te me-CHO-res! ¡djos te ben-DI-ga!", "Gute Besserung. Gott segne dich!"],
  ], questions: [
    ["Was sagt Mama?", "Du hast Fieber", "Du hast Kopfschmerzen", "Du kommst zu spät"],
    ["Was sollst du trinken?", "Tee", "Kaffee", "Milch"],
    ["Was sollst du morgen nicht tun?", "Zur Arbeit gehen", "Viel schlafen", "Tee trinken"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "Das verlorene Portemonnaie", kind: "Eine Geschichte", lines: [
    ["un día, Lupita fue al mercado.", "un DI-a, lu-PI-ta fue al mer-KA-do.", "Eines Tages ging Lupita zum Markt."],
    ["de repente dijo: \"¿dónde está mi cartera?\"", "de rre-PEN-te DI-cho: \"¿DON-de es-TA mi kar-TE-ra?\"", "Plötzlich sagte sie: „Wo ist mein Portemonnaie?“"],
    ["estaba muy preocupada.", "es-TA-ba muj pre-o-ku-PA-da.", "Sie war sehr besorgt."],
    ["un señor dijo: \"¿es su cartera?\"", "un ße-NJOR DI-cho: \"¿es ßu kar-TE-ra?\"", "Ein Mann sagte: „Ist das Ihr Portemonnaie?“"],
    ["\"¡sí! ¡gracias!\", dijo Lupita.", "\"¡ßi! ¡GRA-ßjas!\", DI-cho lu-PI-ta.", "„Ja! Danke!“, sagte Lupita."],
    ["al final estaba contenta. \"¡gracias a Dios!\"", "al fi-NAL es-TA-ba kon-TEN-ta. \"¡GRA-ßjas a djos!\"", "Am Ende war sie glücklich. „Gott sei Dank!“"],
  ], questions: [
    ["Wohin ging Lupita?", "Zum Markt", "Zur Bank", "Zum Hotel"],
    ["Was war weg?", "Ihr Portemonnaie", "Ihr Handy", "Ihr Schlüssel"],
    ["Wer hatte es?", "Ein Mann", "Eine Freundin", "Ihr Mann"],
  ] },
];
