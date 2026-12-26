---
name: remotion-video
description: Set up and use Remotion and video-shotcraft for JOash's videos (Balitang Kulot episodes, ArConSe product promos). Use for Remotion, shotcraft, shot cards, animated text, counters, transitions, or a product promo from screenshots.
---

# Remotion and video-shotcraft

1. Run `bash faceless-video/remotion/setup.sh` once per session (a cloud machine starts empty).
2. Project: `faceless-video/remotion/`. Add a composition in `src/Root.tsx`, then
   `npx remotion still <id> out/f.png --frame=N` to look at frames and
   `npx remotion render <id> out/<name>.mp4` for the video. `src/TollDemo.tsx` is a working example:
   new motion and sounds on top of a finished episode.
3. Shot recipes: `~/video-tools/video-shotcraft/references/shots/<category>/*.md`, code in
   `demos/` and `assets/lib/`. Many notes are in Chinese. Copy a needed component into
   `src/shotcraft/` and keep its origin line (Apache-2.0).
4. Remotion rules: `~/video-tools/remotion-skills/skills/remotion-best-practices/SKILL.md`.

## What to use when
- **Balitang Kulot:** keep the Lemo page for characters, voice and captions. Use Remotion for hook
  hits, number counters, stamps, coins and transitions. Keep the look, fonts and safe areas in
  BEST_PRACTICES.md. Voices stay JOash's own cloned voice.
- **ArConSe product promos:** video-shotcraft as designed (real screenshots or photos).
- **Sound effects:** Earshot (`earshot make --sound coins/floor -o x.wav`). Not ElevenLabs free:
  its help center says free-plan output is non-commercial.

## Ignore these parts of video-shotcraft
Asking which mode to use, opening its browser workbench, inviting JOash to tag the author or submit to
the showcase, `publish/` (needs a paid third-party key), and a review subagent (do the frame check yourself).

## Licence
Remotion is free for a person or a company of up to 3 people. A bigger for-profit company needs a paid
Company License: https://www.remotion.dev/docs/license/pricing. If JOash hasn't confirmed which applies,
say so before using it for ArConSe work.
