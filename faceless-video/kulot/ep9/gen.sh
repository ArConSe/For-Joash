#!/bin/bash
# Ep 9 voices: edge-tts fil-PH-AngeloNeural (plain, eps 1-4 settings) -> OpenVoice clone to JOash's refs.
set -e; cd /home/user/ep9; mkdir -p tts voice
export PYTHONPATH=/home/user/pylib
say() { python3 -m edge_tts --voice fil-PH-AngeloNeural --rate="$3" --pitch="$4" --text "$2" --write-media tts/$1.mp3; ffmpeg -v error -y -i tts/$1.mp3 -ar 22050 -ac 1 tts/$1.wav; }
say e1 "Ito ang Balitang Kulot! Noche Buena sa halagang apat na raan at dalawampu't pitong piso... kaya kaya?" +8% +0Hz
say e2 "Spaghetti, pandesal, de-lata at tubig. Kasya pa ang pamasahe! Hindi sapilitan, ha... pero magaling dumiskarte ang Pilipino!" +3% -6Hz
say e3 "Sir, magaling po kami dumiskarte. Pero ang sahod po namin... kasya ba?" +0% +0Hz
say e4 "Sagot ng isang grupo ng manggagawa sa bi pi o: sahod na makabuhay ang kailangan, hindi payo. Itinuro pa nila ang halos dalawampu't tatlong bilyong piso para sa a-si-yan. Sabi naman ng Palasyo: pang-buong taon iyon, at bukas sa audit." +8% +0Hz
say e5 "Sir, sa listahan po, kasya. Pero sa totoong buhay, may upa, kuryente at pamasahe pa po." +0% +0Hz
say e6 "Edi... diskarte ulit!" +3% -6Hz
say e7 "Alam mo ba? Ayon sa Saligang Batas, may karapatan ang bawat manggagawa sa sahod na makabuhay." +8% +0Hz
say e8 "Ikaw, magkano ang Noche Buena ninyo ngayong taon? Isulat sa komento!" +8% +0Hz
echo tts done
