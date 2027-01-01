# Raga Lab

Open `index.html` in a modern browser. The guide, swara exercises, synthesised drone and harmonium run locally. Source and performance links need an internet connection. For consistent storage of bookmarks and preferences across pages, serve this folder on a single web origin. No installation or build is needed.

For a portfolio, keep the four HTML files alongside the `css` and `js` folders. The relative link back to the portfolio expects a parent `index.html` when the library is served in a subdirectory. The original route format still works, for example `raga.html?r=yaman`. Compare any local edits before updating an existing installation.

## Practice

Use **Thaats & scales** for the ten thaats and 22 additional practice scales. In a raga or scale, select **What comes next?** to jump to the exercise. Choose a direction and tempo and press **Play alankaar**. The final group stops one note early. The choices appear after playback. Answer to see and hear the complete pattern. The dot over Sa marks the upper octave.

Search for an artist or choose an instrument to find listening examples. Each recording opens on YouTube, with a start time for individual tracks in a compilation. The optional web fonts and recording thumbnails load over the internet. See [LISTENING.md](LISTENING.md) for all links.

## Editing

- `js/catalog.js` extends the raga list and generates the parent scales. `js/alankaar.js` defines the eight exercise patterns.

- `js/raga-data.js` defines pitches, ratios, raga inventories and short teaching outlines. A leading dot lowers the octave and a trailing apostrophe raises it.
- `js/guide-data.js` holds classifications, the main source and a comparison source for each entry, plus the English and Hindi listening cues.
- `js/collection.js` contains 80 listening links with artist, instrument and source details. A recording entry may use a YouTube ID or URL.
- `FACT-CHECK.md` documents the musical choices and evidence for each raga. The automated consistency test runs from this directory with `node tests/verify.cjs` in Node.js 20 or later. When revising an inventory, review the reference values in `tests/reviewed.json`.
