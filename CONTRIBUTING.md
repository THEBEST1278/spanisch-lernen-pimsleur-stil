# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** beginners who speak German. Keep explanations short and concrete.
- **Mexican Spanish:** what people say today, in everyday situations (*¿qué onda?*, *ahorita*, *camión*,
  *¿mande?*).
- **Lowercase:** write the Spanish in lowercase except names (México, Dios, Oaxaca), so a tapped word
  always finds its meaning in `app/lexicon.js`. Keep the ¿ and ¡.
- **Pronunciation guide:** one guide word for each Spanish word, syllables split by hyphens, the
  stressed syllable in capitals: *GRA-ßjas*. Write the Mexican sounds in German spelling, as in the phrases
  already there.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener, in the Spanish and in the guide (see `app/course.js`).
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
