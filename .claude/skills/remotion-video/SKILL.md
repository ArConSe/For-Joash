---
name: remotion-video
description: Set up and use Remotion and video-shotcraft for JOash's videos (Balitang Kulot episodes, ArConSe product promos). Use for Remotion, shotcraft, shot cards, animated text, counters, transitions, or a product promo from screenshots.
---

# Remotion and video-shotcraft

1. Run `bash faceless-video/remotion/setup.sh` once per session (a cloud machine starts empty).
2. Project: `faceless-video/remotion/`. Add a composition in `src/Root.tsx`, then
   `npx remotion still <id> out/f.png --frame=N` to look at frames and
   `npx remotion render <id> out/<name>.mp4` for the video. `src/TollDemo.tsx` is a working example:
   new motion and sounds on top of a finished episode (its MP4 goes in `public/`, not in git).
3. Shot recipes: `~/video-tools/video-shotcraft/references/shots/<category>/*.md`, code in
   `demos/` and `assets/lib/`. Many notes are in Chinese. Copy a needed component into
   `src/shotcraft/` and keep its origin line (Apache-2.0).
4. Remotion rules: `~/video-tools/remotion-skills/skills/remotion-best-practices/SKILL.md`.

## What to use when
- **Balitang Kulot:** rules are in `/mnt/project-files/balitang-kulot/BEST_PRACTICES.md`, THE NEW LOOK.
  Episodes with a Lemo drawing page draw their effects there. Use Remotion when only the MP4 exists.
- **ArConSe product promos:** video-shotcraft as designed (real screenshots or photos).
- **Sound effects:** ready ones are in `public/sfx`; add more in `sfx.sh` (Earshot, installed by setup).
  Not ElevenLabs free: its help center says free-plan output is non-commercial.

## Pieces to reuse
- `src/Kit.tsx`: `Episode` (camera punch, flash cuts, slow push), `Pop` (slam-in number or word),
  `Coins`, `NumberSign` (number rolls up, then a stamp).
- `src/Sfx.tsx`: put every `<Sfx at={frame} name="coins" />` inside `<SpeechFromSrt src="episode.srt">`.
  Effects drop to 22% by themselves while a caption is spoken. Put the joke's sound in the pause after its line.

## Ignore these parts of video-shotcraft
Asking which mode to use, opening its browser workbench, inviting JOash to tag the author or submit to
the showcase, `publish/` (needs a paid third-party key), and a review subagent (do the frame check yourself).

## Licence
Remotion is free for a person or a company of up to 3 people, also for commercial videos. JOash confirmed
on 26 Dec 2026 that ArConSe is only them. Check again if it grows past 3:
https://www.remotion.dev/docs/license/pricing
