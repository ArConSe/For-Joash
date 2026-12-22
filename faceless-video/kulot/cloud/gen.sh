cd ~/ep10; export PATH=~/.local/bin:$PATH
say(){ [ -s src/$1.wav ] && return; ~/vc/v/bin/python -m edge_tts --proxy "$HTTPS_PROXY" --voice fil-PH-AngeloNeural --rate="$3" --pitch="$4" --text "$2" --write-media src/$1.mp3 && ffmpeg -v error -y -i src/$1.mp3 -ar 22050 -ac 1 src/$1.wav; }
N="-8% +0Hz"; J="-10% +0Hz"; A="-8% -6Hz"
say e1 "Ito ang Balitang Kulot! Doble ang pondo sa tulong-medikal... pero kanino ka pipila?" $N
say e2 "Pila lang, mga kababayan! At ngumiti sa tarpulin ko!" $A
say n1 "Ayon sa balita, sa bicam ng budget, umakyat sa apatnapung bilyong piso ang Medical Assistance Program. Halos doble ng sa Senado." $N
say e3 "Kongresista, may sakit po ang nanay ko. Pahingi po ng tulong." $J
say a2 "Siyempre, iho! Pero... sa harap ng kamera!" $A
say r1 "Pero teka... bakit kailangan pang pumila?" $N
say n2 "Pumuna ang isang senador: hindi nililimos ang ayuda. Karapatan ang kalusugan, hindi pabor ng pulitiko." $N
say n3 "Sabi naman ng iba, kailangan pa ito habang kulang pa ang Universal Health Care." $N
say e5 "Salamat po. Pero sa susunod na sakit, pipila ulit po ba kami?" $J
say e6 "Oo naman, iho! Para hindi mo ako makalimutan!" $A
say e7 "Pero alam mo ba? Sa Universal Health Care Act, bawat Pilipino ay awtomatikong kasapi ng PhilHealth." $N
say l2 "Sa Saligang Batas, tungkulin ng Estado na protektahan ang karapatan sa kalusugan." $N
say l3 "At sa ospital ng DOH, social worker ang sumusuri, hindi pulitiko." $N
say j9 "Ah, karapatan po pala namin ito... hindi limos." $J
say t9 "Ha? Eh paano na ang tarpulin ko?" $A
say q9 "Tulong ba o karapatan? Isulat sa komento!" $N
for f in src/*.wav; do echo $f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
