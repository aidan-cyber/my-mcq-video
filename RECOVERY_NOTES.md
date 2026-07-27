Notes on this branch

This branch (`recovered-pipeline`) reconstructs pipeline work that was done
locally on top of this repo's `main` (checkpoint `16b04c2c`) but was never
committed or pushed here. The working copy it was built in was later deleted
from disk, so this branch was rebuilt from Claude Code session logs (file
write/edit history) rather than from a live checkout.

## What's included

- `Scripts/generate_audio.py` -- turns per-question narration text into
  timed audio via ElevenLabs (skips regeneration if the narration text is
  unchanged, to protect the shared credit pool).
- `Scripts/compute_trigger_frames.py` -- computes the on-screen animation
  timings (banner move-up, option reveals, exemplar reveal, etc.) from the
  generated audio/timing data.
- `add_narration.py` -- generates a teacher-style narration script per
  question.
- `docs/script-writing-instructions.md` -- the narration writing rules used
  by `add_narration.py`.
- `docs/video-rendering-rules.md` -- visual/rendering rules for the
  templates.
- `src/types.ts`, `src/ShortAnswer/types.ts` -- the full `QuestionData`
  contract (this is the shape of the JSON the two repos communicate
  through -- see `src/data/questions.json` below).
- `src/Root.tsx` -- rewritten to batch-render one composition per entry in
  `src/data/questions.json`, instead of one hardcoded single-question demo.
- `src/MultipleChoiceVideo.tsx`, `src/ShortAnswer/ShortAnswerVideo.tsx` --
  rewritten to consume the new data contract and drive timing off
  `triggerFrames` instead of hardcoded seconds.
- `src/components/*` -- new visual components used by the templates
  (animated banner, keyword circle/highlight, wipe transitions, etc.).

## What's NOT included (couldn't be recovered)

- The "one command runs the whole pipeline" orchestration script
  (`npm run pipeline` mentioned in the design doc) -- there's no trace of
  it in the session logs, so it likely wasn't built yet. Right now the
  stages have to be run manually in order.
- Real narration audio files (`public/audio/*.mp3`) and any previously
  rendered demo `.mp4`s -- these were binary files that only ever existed
  on a local disk that has since been cleaned up. They are not
  reconstructable from text-based session logs.

## `src/data/questions.json`

This file didn't exist in this repo before -- `src/Root.tsx` statically
imports it, so the project won't type-check or bundle without one. The
copy on this branch is a **placeholder with fake/example data only**,
just so the schema is obvious and `npm i && npm run dev` works out of the
box.

Real data comes from a Django management command in the (private) Edrolo
repo: `export_lesson_quiz_videos`. That command's output is exactly this
JSON shape (see `src/types.ts`); nothing else about the Edrolo repo needs
to be shared to use this pipeline -- only that one file's shape matters.

## Verified on this branch

`npm i`, `npx tsc --noEmit`, `npx eslint src`, and `npx remotion
compositions src/index.ts` (bundles and lists both example compositions)
all pass clean.
