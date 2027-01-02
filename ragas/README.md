# Raga Lab

Open `index.html` in a modern browser. The guide, swara exercises, synthesised drone and harmonium run locally. Source and performance links need an internet connection. For consistent storage of bookmarks and preferences across pages, serve this folder on a single web origin. No installation or build is needed.

For a portfolio, keep the four HTML files alongside the `css` and `js` folders. The relative link back to the portfolio expects a parent `index.html` when the library is served in a subdirectory. The original route format still works, for example `raga.html?r=yaman`. Compare any local edits before updating an existing installation.

## Practice

The synthesised bansuri holds each svara at the selected Sa frequency multiplied by the tuning ratio and octave factor. Linked phrases use the time between notes for a short meend, reaching the next pitch by the beat. Taps and isolated notes have no glide. Air, articulation and changing harmonics give the flute its expression. The optional tanpura has a separate volume control.

Use **Thaats & scales** for the ten thaats and 22 additional practice scales. In a raga or scale, select **What comes next?** to jump to the exercise. Choose a direction and tempo and press **Play alankaar**. The final group stops one note early. The choices appear after playback. Answer to see and hear the complete pattern. The dot over Sa marks the upper octave.

Filter by channel, search for an artist or choose an instrument to find listening examples. Each recording opens on YouTube, with a start time for individual tracks in a compilation. The optional web fonts and recording thumbnails load over the internet. The [channel index](Raga-Lab-Performances.md) covers 79 ragas and includes searches for the gaps. The [original index](LISTENING.md) includes other channels.

## Editing

- `js/bansuri.js` synthesises flute audio and room reflections locally. Run `node tests/flute.cjs` from this directory to check exact pitch targets, slides, rests and rendered audio at three sample rates.

- `js/catalog.js` extends the raga list and generates the parent scales. `js/alankaar.js` defines the eight exercise patterns.

- `js/raga-data.js` defines pitches, ratios, raga inventories and short teaching outlines. A leading dot lowers the octave and a trailing apostrophe raises it.
- `js/guide-data.js` holds classifications, the main source and a comparison source for each entry, plus the English and Hindi listening cues.
- `js/collection.js` contains 473 listening entries with artist, instrument and source details. A recording entry may use a YouTube ID or URL.
- `FACT-CHECK.md` documents the musical choices and evidence for each raga. The automated consistency test runs from this directory with `node tests/verify.cjs` in Node.js 20 or later. When revising an inventory, review the reference values in `tests/reviewed.json`.
