#!/bin/bash
# Ep 9 (90 s) voices: edge-tts fil-PH-AngeloNeural (plain, eps 1-4 settings) -> OpenVoice clone (clone.sh).
set -e; cd /home/user/ep9_90; mkdir -p tts voice
export PYTHONPATH=/home/user/pylib
say() { python3 -m edge_tts --voice fil-PH-AngeloNeural --rate="$3" --pitch="$4" --text "$2" --write-media tts/$1.mp3; ffmpeg -v error -y -i tts/$1.mp3 -ar 22050 -ac 1 tts/$1.wav; }
[ -f tts/e1.wav ] || say e1 "Ito ang Balitang Kulot! Noche Buena sa apat na raan at dalawampu't pitong piso... kaya kaya?" +8% +0Hz
[ -f tts/e2.wav ] || say e2 "Spaghetti, pandesal, de-lata at tubig. Kasya! Hindi sapilitan... pero magaling dumiskarte ang Pilipino!" +3% -6Hz
[ -f tts/n1.wav ] || say n1 "Ayon sa balita, halimbawa lang ito ng Palasyo, batay sa price guide ng di-ti-ay. Hindi raw ito ang itinakdang budget ng bawat pamilya." +8% +0Hz
[ -f tts/e3.wav ] || say e3 "Sir, magaling po kami dumiskarte. Pero ang sahod po, kasya ba?" +0% +0Hz
[ -f tts/t2.wav ] || say t2 "Iho, diskarte lang! Bawasan ang spaghetti... dagdagan ang tubig!" +3% -6Hz
[ -f tts/r1.wav ] || say r1 "Pero teka... magkano nga ba ang sahod?" +8% +0Hz
[ -f tts/n2.wav ] || say n2 "Sa Metro Manila, pitong daan at limampu't limang piso ang minimum na sahod kada araw. Kaya ang apat na raan at dalawampu't pito... mahigit kalahati na ng isang araw na trabaho." +8% +0Hz
[ -f tts/e4.wav ] || say e4 "Sagot ng isang grupo ng manggagawa: sahod na makabuhay, hindi payo. At ang bilyon-bilyon sa a-si-yan? Sagot ng Palasyo: pang-buong taon iyon, at may audit." +8% +0Hz
[ -f tts/e5.wav ] || say e5 "Sir, sa listahan po, kasya. Pero may upa, kuryente at pamasahe pa po." +0% +0Hz
[ -f tts/e6.wav ] || say e6 "Edi... diskarte ulit!" +3% -6Hz
[ -f tts/e7.wav ] || say e7 "Pero alam mo ba? Sa Saligang Batas, may karapatan ang manggagawa sa sahod na makabuhay." +8% +0Hz
[ -f tts/l2.wav ] || say l2 "Ang minimum na sahod ay itinatakda ng Regional Wage Board ng bawat rehiyon." +8% +0Hz
[ -f tts/l3.wav ] || say l3 "At kung kulang ang ibinabayad sa iyo, puwede kang tumawag sa DOLE Hotline isa, tatlo, apat, siyam." +8% +0Hz
[ -f tts/j9.wav ] || say j9 "Kaya ngayong Pasko, sige po, diskarte kami. Pero sana, sahod na makabuhay din po." +0% +0Hz
[ -f tts/t9.wav ] || say t9 "Sige, iho... isusulat ko sa listahan!" +3% -6Hz
[ -f tts/q9.wav ] || say q9 "Magkano ang Noche Buena ninyo? Isulat sa komento!" +8% +0Hz
echo tts done
