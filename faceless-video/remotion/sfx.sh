#!/usr/bin/env bash
# Makes the shared sound effects in public/sfx with Earshot (free, from public-domain recordings).
# More sounds: `earshot sounds`. Add a "name:sound" pair below and run again.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p public/sfx
for pair in \
  tick:tick/wood click:tick/metal slam:land/heavy swipe:swipe/hand stamp:gavel/strike \
  coins:coins/floor coin:coin/bright cash:cash_register/open popper:party_popper/pop \
  door:door/open boing:jump/spring blast:explosion/small; do
  earshot make --sound "${pair#*:}" -o "public/sfx/${pair%%:*}.wav" --mono >/dev/null
done
