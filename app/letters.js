// Spelling and sounds, for the Sounds tab: how Mexicans say what is written, in the order it is learned.
//   th – the spelling, shown big; name – a key word with that sound, said by the voice; rom – its guide;
//   kind – 'vowel', 'consonant' (a spelling) or 'stress' (a written accent); sound – the sound, short;
//   say – what the German narrator says about it; example – another word; same – a spelling that sounds
//   the same; note – optional
window.LETTERS = {
  groups: [
    {
      key: 'vowels', title: 'Laute 1 · Die fünf Vokale',
      items: [
        { id: 'L:a', th: 'a', name: 'casa', rom: 'KA-ßa', kind: 'vowel', sound: 'a', say: 'a wie in Mann. Immer gleich, kurz und klar', example: { th: 'agua', rom: 'A-gua', en: 'Wasser' } },
        { id: 'L:e', th: 'e', name: 'mesa', rom: 'ME-ßa', kind: 'vowel', sound: 'e', say: 'e wie in Bett. Immer kurz und offen, auch am Wortende: nie das schwache e von bitte', example: { th: 'leche', rom: 'LE-tsche', en: 'Milch' } },
        { id: 'L:i', th: 'i', name: 'sí', rom: 'ßi', kind: 'vowel', sound: 'i', say: 'i wie in Ski, aber kurz', example: { th: 'vino', rom: 'BI-no', en: 'Wein' } },
        { id: 'L:o', th: 'o', name: 'todo', rom: 'TO-do', kind: 'vowel', sound: 'o', say: 'o wie in Post, immer gleich. Auch am Ende voll sprechen', example: { th: 'ojo', rom: 'O-cho', en: 'Auge' } },
        { id: 'L:u', th: 'u', name: 'uno', rom: 'U-no', kind: 'vowel', sound: 'u', say: 'u wie in Mut, aber kurz', example: { th: 'luna', rom: 'LU-na', en: 'Mond' } },
      ],
    },
    {
      key: 'consonants-1', title: 'Laute 2 · h, j, ge, ll, y, ñ',
      items: [
        { id: 'L:h', th: 'h', name: 'hola', rom: 'O-la', kind: 'consonant', sound: 'stumm', say: 'h ist immer stumm', example: { th: 'hora', rom: 'O-ra', en: 'Stunde' } },
        { id: 'L:j', th: 'j', name: 'jugo', rom: 'CHU-go', kind: 'consonant', sound: 'ch', say: 'j klingt wie das ch in Bach, in Mexiko etwas weicher', example: { th: 'gente', rom: 'CHEN-te', en: 'Leute' }, same: 'ge' },
        { id: 'L:ge', th: 'ge', name: 'general', rom: 'che-ne-RAL', kind: 'consonant', sound: 'che', say: 'g vor e oder i klingt wie das spanische j: wie ch in Bach', example: { th: 'página', rom: 'PA-chi-na', en: 'Seite' }, same: 'j' },
        { id: 'L:ll', th: 'll', name: 'calle', rom: 'KA-je', kind: 'consonant', sound: 'j', say: 'll klingt wie das deutsche j in ja', example: { th: 'pollo', rom: 'PO-jo', en: 'Huhn, Hähnchen' }, same: 'y' },
        { id: 'L:y', th: 'y', name: 'yo', rom: 'jo', kind: 'consonant', sound: 'j', say: 'y klingt wie das deutsche j in ja. Allein heißt y und und klingt wie i', example: { th: 'mayo', rom: 'MA-jo', en: 'Mai' }, same: 'll' },
        { id: 'L:ñ', th: 'ñ', name: 'niño', rom: 'NI-njo', kind: 'consonant', sound: 'nj', say: 'ñ klingt wie nj in Anja, in einem Laut', example: { th: 'mañana', rom: 'ma-NJA-na', en: 'morgen' } },
      ],
    },
    {
      key: 'consonants-2', title: 'Laute 3 · ci, z, qu, gu, v',
      items: [
        { id: 'L:ci', th: 'ci', name: 'cine', rom: 'ßI-ne', kind: 'consonant', sound: 'ß', say: 'c vor e oder i ist in Mexiko ein scharfes s, wie ß', example: { th: 'gracias', rom: 'GRA-ßjas', en: 'danke' }, same: 'z' },
        { id: 'L:z', th: 'z', name: 'zapato', rom: 'ßa-PA-to', kind: 'consonant', sound: 'ß', say: 'z ist in Mexiko ein scharfes s, wie ß: nie das deutsche z', example: { th: 'azul', rom: 'a-ßUL', en: 'blau' }, same: 'ci' },
        { id: 'L:qu', th: 'qu', name: 'queso', rom: 'KE-ßo', kind: 'consonant', sound: 'k', say: 'qu klingt wie k: Das u ist stumm', example: { th: 'aquí', rom: 'a-KI', en: 'hier' } },
        { id: 'L:gu', th: 'gu', name: 'guitarra', rom: 'gi-TA-rra', kind: 'consonant', sound: 'g', say: 'gu vor e oder i ist ein hartes g wie in gut: Das u ist stumm', example: { th: 'guerra', rom: 'GE-rra', en: 'Krieg' }, note: 'mit zwei Punkten, ü, spricht man das u: pingüino' },
        { id: 'L:v', th: 'v', name: 'vaca', rom: 'BA-ka', kind: 'consonant', sound: 'b', say: 'v klingt genau wie b: nie wie das deutsche w oder f', example: { th: 'vamos', rom: 'BA-mos', en: 'gehen wir' }, same: 'b' },
      ],
    },
    {
      key: 'consonants-3', title: 'Laute 4 · r, rr, ch, x',
      items: [
        { id: 'L:r', th: 'r', name: 'pero', rom: 'PE-ro', kind: 'consonant', sound: 'r', say: 'das einfache r ist ein einziger kurzer Schlag der Zungenspitze, nicht das deutsche r aus der Kehle', example: { th: 'caro', rom: 'KA-ro', en: 'teuer' } },
        { id: 'L:rr', th: 'rr', name: 'perro', rom: 'PE-rro', kind: 'consonant', sound: 'rr', say: 'rr wird mit der Zungenspitze gerollt, wie in Bayern', example: { th: 'rosa', rom: 'RRO-ßa', en: 'Rose' }, note: 'ein r am Wortanfang wird auch gerollt' },
        { id: 'L:ch', th: 'ch', name: 'chile', rom: 'TSCHI-le', kind: 'consonant', sound: 'tsch', say: 'ch klingt wie tsch in tschüss', example: { th: 'mucho', rom: 'MU-tscho', en: 'viel' } },
        { id: 'L:x', th: 'x', name: 'México', rom: 'ME-chi-ko', kind: 'consonant', sound: 'ch', say: 'x in México und Oaxaca klingt wie j: das ch in Bach', example: { th: 'Oaxaca', rom: 'ua-CHA-ka', en: 'Oaxaca' }, note: 'in den meisten anderen Wörtern ist es ks, wie in Taxi; in Wörtern aus dem Nahuatl manchmal sch' },
      ],
    },
    {
      key: 'accents', title: 'Laute 5 · Der Akzent',
      items: [
        { id: 'L:á', th: 'á', name: 'papá', rom: 'pa-PA', kind: 'stress', sound: 'Betonung', say: 'ein Akzent zeigt die betonte Silbe. Papa heißt Kartoffel; papá ist der Papa', example: { th: 'está', rom: 'es-TA', en: 'ist' } },
        { id: 'L:é', th: 'é', name: 'café', rom: 'ka-FE', kind: 'stress', sound: 'Betonung', say: 'der Akzent sagt: Betone diese Silbe', example: { th: 'inglés', rom: 'in-GLES', en: 'Englisch' } },
        { id: 'L:í', th: 'í', name: 'día', rom: 'DI-a', kind: 'stress', sound: 'Betonung', say: 'auf i oder u trennt der Akzent zwei Vokale: dí-a, nicht dja', example: { th: 'aquí', rom: 'a-KI', en: 'hier' } },
        { id: 'L:ó', th: 'ó', name: 'canción', rom: 'kan-ßJON', kind: 'stress', sound: 'Betonung', say: 'Wörter auf -ción haben immer einen Akzent', example: { th: 'corazón', rom: 'ko-ra-ßON', en: 'Herz' } },
        { id: 'L:ú', th: 'ú', name: 'música', rom: 'MU-ßi-ka', kind: 'stress', sound: 'Betonung', say: 'der Akzent kann weit vorn im Wort stehen', example: { th: 'número', rom: 'NU-me-ro', en: 'Nummer, Zahl' } },
      ],
    },
  ],
};
