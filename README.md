# Tenten SFX

A small Japanese-to-English dictionary of onomatope (オノマトペ): the sound and feeling words
of anime, manga, fiction and everyday Japanese, from ドキドキ to ギリギリ.

**Live site:** [tenten.mtravisano.io](https://tenten.mtravisano.io)

## Features

- **Browse by katakana** on a 五十音 chart. Hiragana, voiced (ガ, パ) and small-kana spellings are
  filed under their plain letter, so ガーン is under カ and うとうと is under ウ.
- **Search in Japanese or English**: katakana, hiragana, half-width kana, romaji or meaning.
- **Drawn dakuten** for sounds fonts can't show properly, like ォ゛ェ and ア゛ア゛ア゛.
- **Moods, SFX of the Day, Random and Similar SFX** for exploring.
- **Accessible and responsive**: keyboard friendly, screen-reader labels, a phone drawer menu,
  and Reduce Motion support.

## Built With

Plain HTML, CSS and JavaScript: no frameworks and no build step. The pages are drawn by a small
hash router in `js/app.js`, and the dictionary itself lives in `js/sfx-data.js`.

## Running It

Open `index.html` in a browser, or serve the folder with any local server
(for example, VS Code's Live Server).

## Credits

Concept, design direction and features by Micah Travisano, built with an AI coding assistant
(Claude).

---

© 2026 Micah Travisano. All rights reserved.
