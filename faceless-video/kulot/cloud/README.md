# Render an episode in the Claude cloud container (no HiggsField), tested 22 Dec 2026 on ep 10

Allowed hosts needed (environment network settings): huggingface.co, us.aws.cdn.hf.co, speech.platform.bing.com.

1. ffmpeg: BtbN `ffmpeg-master-latest-linux64-gpl` binaries into `~/.local/bin`, first on PATH.
2. `git clone lemomo-ai/lemo-opuscar ~/lemo-opuscar`, `npm install`, then a `.venv` with requirements.txt + `faster-whisper "av<17"`.
3. OpenVoice: clone myshell-ai/OpenVoice to `~/vc`; uv venv `~/vc/v` (Python 3.12) with `torch==2.8.0 torchaudio==2.8.0`
   librosa soundfile pydub wavmark inflect unidecode eng_to_ipa pypinyin cn2an jieba langid faster-whisper edge-tts "setuptools<81".
   In se_extractor.py wrap the whisper_timestamped import in try/except.
   Converter config.json + checkpoint.pth from HF `myshell-ai/OpenVoiceV2/converter` to `~/vc/checkpoints_v2/converter`.
4. `export HF_HUB_DISABLE_XET=1` for every step (the xet download route is blocked).
5. Copy this folder's toolkit to `~/kulot`, the episode to `~/ep10/{page,py}`, narrator.wav, kapitan.wav and juan.wav refs to `~/vc/ref` (project files `voice_samples/`, private, never commit).
6. `gen.sh` (edge-tts, needs --proxy), `conv.py` (tone, about 30 s), `build.sh <name>` (about 100 s render). HyperFrames 0.10.23 also works: set HYPERFRAMES_BROWSER_PATH to the headless shell and load gsap from npm, not the CDN.
7. Hosting: copy the MP4 to /mnt/project-files and attach it in the thread.

Limits: edge-tts mispronounces some Tagalog, and Microsoft publishes no commercial licence for its Edge voices. Recorded lines can replace any voice/<key>_vc.wav.

## Voices: use JOash's cloned voice (default from 23 Dec 2026), not edge-tts

VoxCPM2 (Apache-2.0 code and weights, "free for commercial use", Tagalog supported). Extra setup:

    mkdir -p ~/vox && cd ~/vox && uv venv --python 3.12 v
    uv pip install --python v/bin/python voxcpm "torch==2.8.0" "torchaudio==2.8.0"
    export HF_HUB_DISABLE_XET=1
    v/bin/python say.py lines.json ~/epN/voice     # writes <key>_vc.wav, skips finished lines

lines.json is {"key": ["narrator|antok|juan", "Tagalog line"]}. Model download is about 5 GB. On 4 CPU cores a 5-6 s line takes
about 45-70 s, so run it in the background. Do not run OpenVoice on top: it blurs the words. `fit.py` fits raw/<key>.wav into exactly 90 s.
Reference clips are private (project files voice_samples/joash_clean/), never commit them. Label every post as AI-generated.
OmniVoice is NOT usable: its weights are CC-BY-NC.
