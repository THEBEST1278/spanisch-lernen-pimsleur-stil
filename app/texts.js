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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "Als ich ein Mädchen war", kind: "Eine Erinnerung", lines: [
    ["cuando era niña, vivía en un pueblo muy chico.", "KUAN-do E-ra NI-nja, bi-BI-a en un PUE-blo muj TSCHI-ko.", "Als ich ein Mädchen war, lebte ich in einem sehr kleinen Ort."],
    ["no había luz, y en la noche mi papá nos contaba historias.", "no a-BI-a lus, i en la NO-tsche mi pa-PA nos kon-TA-ba is-TO-rjas.", "Es gab keinen Strom, und abends erzählte uns mein Papa Geschichten."],
    ["mis hermanos y yo caminábamos una hora para llegar a la escuela.", "mis er-MA-nos i jo ka-mi-NA-ba-mos U-na O-ra PA-ra je-GAR a la es-KUE-la.", "Meine Geschwister und ich gingen eine Stunde zu Fuß zur Schule."],
    ["un día empezó a llover y el río creció mucho.", "un DI-a em-pe-ßO a jo-BER i el RRI-o kre-ßJO MU-tscho.", "Eines Tages fing es an zu regnen, und der Fluss stieg stark an."],
    ["no podíamos regresar, y un señor nos llevó en su caballo.", "no po-DI-a-mos rre-gre-ßAR, i un ße-NJOR nos je-BO en ßu ka-BA-jo.", "Wir konnten nicht zurück, und ein Mann nahm uns auf seinem Pferd mit."],
    ["hoy hay un puente, pero todavía me acuerdo de ese caballo.", "oj ai un PUEN-te, PE-ro to-da-BI-a me a-KUER-do de E-ße ka-BA-jo.", "Heute gibt es eine Brücke, aber an dieses Pferd erinnere ich mich noch."],
  ], questions: [
    ["Wie kamen die Kinder zur Schule?", "Zu Fuß", "Mit dem Bus", "Zu Pferd"],
    ["Warum konnten sie nicht nach Hause?", "Der Fluss war gestiegen", "Es war dunkel", "Die Brücke war kaputt"],
    ["Was gibt es heute, das es damals nicht gab?", "Eine Brücke", "Eine Schule", "Einen Fluss"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Wohnung zu vermieten", kind: "Eine Anzeige", lines: [
    ["se renta departamento en el centro, cerca del metro.", "ße RREN-ta de-par-ta-MEN-to en el ßEN-tro, ßER-ka del ME-tro.", "Wohnung im Zentrum zu vermieten, nah an der U-Bahn."],
    ["dos recámaras, un baño y cocina con estufa y refri.", "dos rre-KA-ma-ras, un BA-njo i ko-ßI-na kon es-TU-fa i RRE-fri.", "Zwei Schlafzimmer, ein Bad und Küche mit Herd und Kühlschrank."],
    ["renta: ocho mil pesos al mes, más un mes de depósito.", "RREN-ta: O-tscho mil PE-ßos al mes, mas un mes de de-PO-ßi-to.", "Miete: achttausend Pesos im Monat, plus eine Monatsmiete Kaution."],
    ["el agua está incluida; la luz y el internet, no.", "el A-gua es-TA in-KLUI-da; la lus i el in-ter-NET, no.", "Wasser ist inbegriffen, Strom und Internet nicht."],
    ["no se aceptan mascotas.", "no ße a-ßEP-tan mas-KO-tas.", "Keine Haustiere."],
    ["para verlo, llame después de las seis de la tarde.", "PA-ra BER-lo, JA-me des-PUES de las ßejs de la TAR-de.", "Für eine Besichtigung bitte nach sechs Uhr abends anrufen."],
  ], questions: [
    ["Du hast einen Hund. Kannst du sie mieten?", "Nein, Haustiere sind nicht erlaubt", "Ja", "Nur mit mehr Kaution"],
    ["Was zahlst du extra?", "Strom und Internet", "Wasser", "Nichts"],
    ["Wann sollst du anrufen?", "Nach sechs Uhr abends", "Vor sechs", "Am Morgen"],
  ] },
  { key: "complaint-mail", level: "B1", after: "complaints", voice: "female", title: "Eine E-Mail an ein Geschäft", kind: "Eine E-Mail", lines: [
    ["buenos días. hace dos semanas compré una lámpara en su tienda.", "BUE-nos DI-as. A-ße dos ße-MA-nas kom-PRE U-na LAM-pa-ra en ßu TJEN-da.", "Guten Morgen. Vor zwei Wochen habe ich in Ihrem Geschäft eine Lampe gekauft."],
    ["me dijeron que llegaba en tres días, pero llegó ayer.", "me di-CHE-ron ke je-GA-ba en tres DI-as, PE-ro je-GO a-JER.", "Man sagte mir, dass sie in drei Tagen kommt, aber sie kam gestern."],
    ["además, llegó rota y no es del color que pedí.", "a-de-MAS, je-GO RRO-ta i no es del ko-LOR ke pe-DI.", "Außerdem kam sie kaputt an und hat nicht die Farbe, die ich bestellt habe."],
    ["llamé dos veces, pero nadie me ayudó.", "ja-ME dos BE-ßes, PE-ro NA-dje me a-ju-DO.", "Ich habe zweimal angerufen, aber niemand hat mir geholfen."],
    ["quisiera que me la cambiaran o que me devolvieran mi dinero.", "ki-ßJE-ra ke me la kam-BJA-ran o ke me de-bol-BJE-ran mi di-NE-ro.", "Ich möchte, dass Sie sie umtauschen oder mir mein Geld zurückgeben."],
    ["gracias por su ayuda. Ana Torres", "GRA-ßjas por ßu a-JU-da. A-na TO-rres", "Danke für Ihre Hilfe. Ana Torres"],
  ], questions: [
    ["Was hat Ana gekauft?", "Eine Lampe", "Einen Tisch", "Ein Telefon"],
    ["Wie viel stimmt an der Lampe selbst nicht?", "Zwei Dinge: kaputt und die falsche Farbe", "Eins: sie war kaputt", "Nichts: sie kam nur zu spät"],
    ["Was möchte sie?", "Eine neue oder ihr Geld zurück", "Einen Rabatt", "Einen Anruf"],
  ] },
  { key: "lost-wallet", level: "B1", after: "he-said", voice: "male", title: "Die Brieftasche", kind: "Eine Geschichte", lines: [
    ["Mateo iba en el camión cuando vio una cartera en el piso.", "ma-TE-o I-ba en el ka-MJON KUAN-do bjo U-na kar-TE-ra en el PI-ßo.", "Mateo saß im Bus, als er auf dem Boden eine Brieftasche sah."],
    ["adentro había mucho dinero y la foto de una familia.", "a-DEN-tro a-BI-a MU-tscho di-NE-ro i la FO-to de U-na fa-MI-lja.", "Drinnen waren viel Geld und das Foto einer Familie."],
    ["un amigo le dijo: si yo fuera tú, no diría nada.", "un a-MI-go le DI-cho: ßi jo FUE-ra tu, no di-RI-a NA-da.", "Ein Freund sagte ihm: Wenn ich du wäre, würde ich nichts sagen."],
    ["pero Mateo buscó la dirección y fue a la casa esa misma noche.", "PE-ro ma-TE-o bus-KO la di-rek-ßJON i fue a la KA-ßa E-ßa MIS-ma NO-tsche.", "Aber Mateo suchte die Adresse und ging noch am selben Abend zu dem Haus."],
    ["abrió una señora. cuando vio la cartera, empezó a llorar.", "a-BRJO U-na ße-NJO-ra. KUAN-do bjo la kar-TE-ra, em-pe-ßO a jo-RAR.", "Eine Frau machte auf. Als sie die Brieftasche sah, fing sie an zu weinen."],
    ["le contó que era el dinero para la operación de su hijo.", "le kon-TO ke E-ra el di-NE-ro PA-ra la o-pe-ra-ßJON de ßu I-cho.", "Sie erzählte ihm, dass es das Geld für die Operation ihres Sohnes war."],
    ["le preguntó cómo le podía pagar. él dijo: con un café.", "le pre-gun-TO KO-mo le po-DI-a pa-GAR. el DI-cho: kon un ka-FE.", "Sie fragte ihn, wie sie es ihm danken könne. Er sagte: mit einem Kaffee."],
  ], questions: [
    ["Wo hat Mateo die Brieftasche gefunden?", "In einem Bus", "In einem Café", "Im Haus der Frau"],
    ["Was sollte er nach Meinung seines Freundes tun?", "Nichts sagen", "Zur Polizei gehen", "Die Adresse suchen"],
    ["Wofür war das Geld?", "Für die Operation eines Sohnes", "Für eine Reise", "Für die Miete"],
    ["Worum bat Mateo?", "Um einen Kaffee", "Um Geld", "Um nichts"],
  ] },
  { key: "prayer-letter", level: "B1", after: "sharing-faith", voice: "female", title: "Nachrichten von einer Freundin", kind: "Ein Brief", lines: [
    ["querida Sara: espero que tú y tu familia estén bien.", "ke-RI-da ßA-ra: es-PE-ro ke tu i tu fa-MI-lja es-TEN bjen.", "Liebe Sara: Ich hoffe, dir und deiner Familie geht es gut."],
    ["te cuento que mi mamá ya salió del hospital, gracias a Dios.", "te KUEN-to ke mi ma-MA ja ßa-LJO del os-pi-TAL, GRA-ßjas a djos.", "Ich wollte dir erzählen, dass meine Mama jetzt aus dem Krankenhaus ist, Gott sei Dank."],
    ["cuando estaba enferma, yo tenía mucho miedo y no podía dormir.", "KUAN-do es-TA-ba en-FER-ma, jo te-NI-a MU-tscho MJE-do i no po-DI-a dor-MIR.", "Als sie krank war, hatte ich große Angst und konnte nicht schlafen."],
    ["una noche leí un versículo: no tengas miedo, porque yo estoy contigo.", "U-na NO-tsche le-I un ber-ßI-ku-lo: no TEN-gas MJE-do, POR-ke jo es-TOJ kon-TI-go.", "Eines Nachts las ich einen Vers: Fürchte dich nicht, denn ich bin mit dir."],
    ["desde ese día sentí paz. sé que estabas orando por nosotros.", "DES-de E-ße DI-a ßen-TI pas. ße ke es-TA-bas o-RAN-do por no-ßO-tros.", "Seit diesem Tag fühlte ich Frieden. Ich weiß, dass du für uns gebetet hast."],
    ["ojalá pudieras venir en Navidad. ¡te extrañamos!", "o-cha-LA pu-DJE-ras be-NIR en na-bi-DAD. ¡te eks-tra-NJA-mos!", "Ich wünschte, du könntest an Weihnachten kommen. Wir vermissen dich!"],
  ], questions: [
    ["Wie geht es der Mutter jetzt?", "Sie ist aus dem Krankenhaus", "Sie ist noch im Krankenhaus", "Sie besucht Sara"],
    ["Was half der Freundin, Frieden zu finden?", "Ein Vers, den sie las", "Ein Medikament", "Ein Anruf"],
    ["Was wünscht sie sich?", "Dass Sara an Weihnachten kommt", "Dass Sara mehr schreibt", "Dass sie reisen kann"],
  ] },
];
