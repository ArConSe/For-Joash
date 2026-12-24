# first.sh : jump-the-line voices for #83 (moved to 3 Jan), then the normal queue
export HF_HUB_DISABLE_XET=1 PATH=~/.local/bin:$PATH
~/vox/v/bin/python /mnt/project-files/balitang-kulot/voice/voxcpm2/say.py ~/ep83/lines.json ~/ep83/voice 2>&1 | grep -E "made|Error"
~/lemo-opuscar/.venv/bin/python ~/ep83/check_voice.py 2>&1 | grep -v Warn
bash ~/cuts/queue_voices.sh
