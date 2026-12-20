# Twin-Paws
Two-cat rhythm game. Catch food to the music.

Hold the tablet upright. Hold and drag with both thumbs to slide each cat along its shelf and catch the falling food.

Play it at https://jun4given.github.io/Twin-Paws/

## Files
- `index.html` is the whole game. It is built from `src/` by `python3 src/build.py` (run from inside `src/`).
- `*-meow.mp3` are the meow vocal tracks, one per song.
- The music tracks load from the Rhythm Cat site on the same GitHub Pages account (`/Rhythm-Cat/songs/<id>-music.mp3`), so that repo must stay live.
- `tools/` holds the scripts that made the charts and meow tracks. Their paths point at the machine they were first run on, so adjust them before reuse.

## Save data
Progress is kept in the browser under the localStorage key `twinpaws.v2`. Never rename it or remove fields, or saved progress is lost.
