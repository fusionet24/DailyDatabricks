# Daily Databricks publishing

## Publish a tip

Write the QMD in `site/tips` or `site/Tutorials`. Set a title, description, categories and an ISO date. Put optional short titles, search terms or topic overrides in `scripts/library.yml`. The key is the filename without the extension, or the containing directory for an index. Use unique keys.

Quarto's pre-render step runs `scripts/build_library.py`. It filters drafts and templates, preserves the published paths and updates the static search catalogue. The original listing still supplies the feed and the no-JavaScript fallback. No new runtime service is required.

```sh
python3 -m pip install pyyaml pillow pygments
python3 scripts/build_library.py
quarto preview site
```

## Make a carousel from any article

For an indexed article with a storyboard the default command exports the same five Code Review slides as the site. Install Node, Inkscape, Poppler and the fonts listed below. To pick your own examples, use `--code-index`. Articles without a matching storyboard also use the article renderer.

List the visible code blocks first. Pick one or two short examples that explain the change. Long examples are split over pages. Hidden notebook setup is excluded. The PDF includes the source domain and a numbered recap.

```sh
python3 scripts/generate_carousel.py site/tips/Performance/NOOP.qmd
python3 scripts/generate_carousel.py site/tips/Performance/NOOP.qmd --list-code
python3 scripts/generate_carousel.py site/tips/Performance/NOOP.qmd --code-index 1 2
```

The existing landscape sets still use Remotion with one frame per slide. From `video`, run `npm ci` followed by `npm run studio`. For a single still use `npx remotion still WindowFunctionsCarousel out/sql.png --frame=1`. Existing export commands still work with the original IDs. Older checked-in PDFs and MP4s are historical exports.

## Make a matching short and swipe deck

Edit `site/assets/stories.js`. Each entry links to an existing article ID. Give it a unique key, headline, summary, diagram and a source URL. A scene sets the timing, two short title lines, on-screen note and spoken script. Choose a table or code and a pair of labels for the animated connection. Keep code below 34 characters per line where possible. Use the final slide for a verifiable result or a check.

The same `frames.js` renderer drives the website, 1080 × 1350 slide artwork and the 1080 × 1920 film. The website renders the SVGs on demand and downloads no MP4s. Review the words, code and examples in both aspect ratios.

```sh
node scripts/test_guides.cjs
node scripts/render_guides.cjs output/guides
```

Node 22 or newer can export editable SVGs, plain narration, a recording sheet, timed JSON and draft SRT captions without packages. To export PDF and H.264, install Inkscape, Poppler (`pdfunite`), FFmpeg with libx264 and the Inter, DM Mono, Fraunces Bold and Caveat Bold fonts on the rendering machine. The web fonts in this repository are for the browser. Install Sharp locally for video rendering.

```sh
npm install --no-save --package-lock=false --prefix scripts sharp@0.35.6
node scripts/render_guides.cjs output/guides --pdf --video
node scripts/render_guides.cjs output/guides --pdf --video --only=window
```

## Add your voice

For one continuous take, read the timecoded `Voiceover.md` over the silent video. For speech synthesis, supply the text of each entry from `Cues.json` separately, with the clip length as the target duration. Keep the voice consistent. Save the clips as `01.wav`, `02.wav` and so on. Review pronunciation of API names and adjust the SRT timings to the actual recording before publication.

```sh
python3 scripts/add_narration.py output/guides/window my-take.wav
python3 scripts/add_narration.py output/guides/rename ./my-takes
```

The script reads the matching MP4 and cue sheet, pads pauses, places each take at its scene boundary and copies the video stream without re-encoding. It rejects overlong takes and existing outputs. Use `--output path.mp4` for a different output name. No external speech provider is contacted.

## Check before publishing

```sh
python3 scripts/build_library.py --check
python3 -m unittest discover -s scripts -p 'test_carousel.py'
node scripts/test_guides.cjs
quarto render site
```

Check light and dark mode, mobile navigation, keyboard focus, the slide viewer and the animated result. Test any workspace-dependent examples against an appropriate development workspace before changing frozen execution results.

## Write a Code Review guide

Use `"style": "review"` for each published story. Keep a single JSON array in the assignment in `site/assets/stories.js` so the Python carousel exporter can read it too. The reader uses the opener for the gallery and featured art. Each five-page deck uses the settled frame of each scene. Paper, ink, marker strokes, type sizing and the playback clock are in `site/assets/review.js`.

- Put a small, concrete example in the opener’s `hook` array. Give every scene a short handwritten `pen` note.
- In a code scene set `focus` to a zero-based line index and an exact substring on that line. In a table use a row and column index. Row zero is the header.
- Use a rewind only when undoing a specific mistake explains the change. Give the scene a short `rewind` label and a `before` array with the previous code or output. Keep the corrected version in the normal code or rows. See `timeout` for an example.
- The named window, time bucket and notebook tests have bespoke 24-second animations. Other current guides run for 36 seconds. Derive playback and narration timing from the scenes.
- Run the coverage test for missing articles, mismatched highlights and seek behaviour. Inspect the slide and video outputs for line wrapping, contrast and legibility.

The local WOFF fonts include OFL notices for Fraunces Bold and Caveat Bold. Check the corresponding desktop fonts are visible to the export tools. Use the private studio for captions, account settings and delivery receipts. Keep those records out of the public site.
