# lines spec -> eps/epNN_lines.py + epNN/lines.json. (key, who, text[, tail])
import json,os,re
E={
30:('pondong_nakaabang','Pondong Nakaabang',[
('o1','kulot','May pondo tayo, iho! Pero hindi pa sigurado kung may pera!'),
('o2','juan','Paano po naging pondo kung walang pera?'),
('o3','kulot','Nakasulat, iho! Nakasulat!',.3),
('n1','narr','Iyan ang tinatawag na hindi nakaprogramang pondo. Nakaabang lang, at lalabas kung may dagdag na kita o bagong pautang.'),
('j1','juan','Parang pangako po ng kumpare ko!'),
('k1','kulot','Mas mabigat ito, iho! May lagda!',.3),
('n2','narr','Sa budget ng 2026, mahigit siyamnapu\'t dalawang bilyong piso nito ang hindi pinayagan ng Pangulo.'),
('n3','narr','Sa budget ng 2027 na inaprubahan ng Kongreso, mahigit isandaan at labing-isang bilyong piso ang nakaabang.'),
('j2','juan','Nakaabang din po ako... sa sahod!',.4),
('j3','juan','Puwede po bang umutang sa tindahan sa ganiyang paraan?'),
('k3','kulot','Oo! Sabihin mo: babayaran kita... kung may sobra!',.3),
('j4','juan','Sinubukan ko po kahapon... hindi nakaprograma ang ulam ko!',.5),
('l1','narr','Alam mo ba? Ayon sa Saligang Batas, walang perang lalabas sa kaban ng bayan kung walang batas.'),
('l3','narr','At puwedeng tanggihan ng Pangulo ang ilang bahagi lang ng budget.'),
('k4','kulot','Kaya maghintay ka, iho! Nakaabang ang lahat!'),
('j5','juan','Ang gutom po... laging nakaprograma!',.5),
('q9','narr','Dapat bang may nakaabang na pondo? Oo o hindi? Isulat sa komento!')]),
31:('kumpleto_pati_multo','Kumpleto Pati Multo',[
('o1','antok','Kumpleto ang klase! Pati ang multo!'),
('o2','juan','Nasaan po ang katabi ko?'),
('o3','antok','Diyan, iho! Huwag mong upuan!',.35),
('n1','narr','Sa ulat ng mga tagasuri ng gobyerno, may mga estudyanteng hindi matunton sa programa ng voucher sa senior high school.'),
('j1','juan','Kaya pala hindi siya nanghihiram ng bolpen!'),
('a1','antok','Huwaran siya, iho! Hindi nahuhuli, hindi rin nakikita!',.35),
('n2','narr','Ang voucher ay tulong ng gobyerno sa matrikula, karamihan sa mga pribadong paaralan.'),
('j2','juan','Ano po ang baon niya?'),
('a2','antok','Wala! Pero may matrikula!',.4),
('n3','narr','Limampu\'t apat na pribadong paaralan ang hiningan ng Kagawaran ng Edukasyon ng pagsasauli ng pera.'),
('j3','juan','Kapag may pangkatang gawain po?'),
('a3','antok','Wala siyang ambag, iho! Gaya ng iba!',.45),
('n4','narr','Ngayon, sinusuri muna ang listahan bago magbayad.'),
('a4','antok','Kaya itaas mo ang kamay, iho! Patunay na buhay ka!'),
('j4','juan','Buhay pa po... bago ang pagsusulit!',.35),
('l1','narr','Alam mo ba? Puwedeng suriin ng Commission on Audit pati ang pribadong tumatanggap ng tulong ng gobyerno.'),
('a5','antok','Sino ang magtatapos na may karangalan?'),
('j5','juan','Ang multo po! Walang liban!',.5),
('q9','narr','May multo ba sa klase mo? Oo o hindi? Isulat sa komento!')]),
32:('sulat_ni_kap','Sulat ni Kap',[
('o1','kulot','Sagot ko ang ospital mo, iho! Heto ang sulat!'),
('o2','juan','Nasaan po ang pera?'),
('o3','kulot','Sulat lang, iho! Ang mukha ko, libre!',.35),
('n1','narr','Sabi ng Kagawaran ng Kalusugan, hindi na kailangan ang sulat ng pulitiko para makahingi ng tulong medikal.'),
('n2','narr','Kung magbibigay pa rin ng sulat, ang pulitiko na ang magbabayad.'),
('k1','kulot','Sariling pera ko? Sandali... nasaan ang pambura!',.35),
('j1','juan','Kapitan, mawawala po ang lagda ninyo!'),
('k2','kulot','Lagda lang iyan, iho! Ang larawan, iwan mo!',.35),
('n3','narr','Sa mga ospital ng kagawaran, may patakarang walang babayaran ang pasyente sa karaniwang silid.'),
('j2','juan','Wala na pong pila para sa sulat?'),
('k3','kulot','Wala na! May pila na lang para sa pila!',.35),
('j3','juan','Ano na po ang gagawin ninyo sa isang libong sulat?'),
('k4','kulot','Pamaypay, iho! May mukha ko pa rin!',.4),
('l1','narr','Alam mo ba? Ayon sa batas, awtomatikong kasama ang bawat Pilipino sa pambansang segurong pangkalusugan.'),
('l3','narr','Kaya ang tulong, karapatan mo. Hindi utang na loob.',.3),
('j4','juan','Salamat po, Kapitan... kahit hindi kayo ang nagbayad!'),
('k5','kulot','Hinaan mo, iho! May kamera!',.45),
('q9','narr','Dapat bang may mukha ng pulitiko ang tulong? Oo o hindi? Isulat sa komento!')]),
33:('regalo_ang_hagdan','Regalo ang Hagdan',[
('o1','tipid','Hindi sira iyan, iho! Regalo iyan!'),
('o2','juan','Hindi po gumagalaw ang regalo!'),
('o3','tipid','Ikaw ang gagalaw! Libreng ehersisyo!',.35),
('n1','narr','Pebrero ng 2026. Sa isang istasyon ng tren, may karatula sa nakahintong escalator.'),
('n2','narr','Ang sabi: bawat hakbang ay regalo sa puso, baga, at kalamnan mo.',.3),
('j1','juan','Ang puso ko po... humihingi ng resibo!',.35),
('t1','tipid','Huminga ka, iho! Kasama iyan sa pamasahe!',.35),
('j2','juan','Ilang palapag pa po?'),
('t2','tipid','Ilang regalo ba ang gusto mo?',.35),
('n3','narr','Humingi ng paumanhin ang pamunuan ng tren. Wala raw pahintulot ang karatula, at tinanggal na ito.'),
('j3','juan','Kung tumirik po ang tren... regalo rin ba sa paa?'),
('t3','tipid','Oo, iho! Buong katawan na iyon!',.4),
('j4','juan','Paano po ang matatanda at may kapansanan?',.4),
('l1','narr','Alam mo ba? Ayon sa Batas Pambansa tatlong daan apatnapu\'t apat, dapat madaling magamit ng may kapansanan ang mga pampublikong gusali.'),
('l3','narr','Halimbawa: mga rampa at hawakan.'),
('t5','tipid','Kaya aayusin namin, iho! Bukas!'),
('j5','juan','Bukas po ng umaga?'),
('t6','tipid','Hindi, iho! Bukas... ang hagdan!',.6),
('q9','narr','Ikaw, alin ang pipiliin mo? Hagdan o escalator? Isulat sa komento!')]),
}
for n,(slug,title,L) in E.items():
    out=[]
    for i,l in enumerate(L):
        k,w,t=l[:3]; tail=l[3] if len(l)>3 else (.2 if w=='narr' else .15)
        lead=.05 if i==0 else .2 if k in('l1','q9') else .1 if w=='narr' else .08
        if k=='q9': tail=2.2
        v=len(re.findall('[aeiou]',t.lower())); out.append((k,w,lead,tail,t,round(max(1.4,v/7.5),1)))
    open(f'/root/eps/ep{n}_lines.py','w').write(f"SLUG='ep{n}_{slug}'; TITLE={title!r}\nLINES = [\n"+',\n'.join(map(repr,out))+']\n')
    for d in('voice','page','py','prev'): os.makedirs(f'/root/ep{n}/{d}',exist_ok=True)
    json.dump({l[0]:[{'narr':'narrator','juan':'juan'}.get(l[1],'antok'),l[2]] for l in L},open(f'/root/ep{n}/lines.json','w'),ensure_ascii=False)
    open(f'/root/ep{n}/check_voice.py','w').write(open('/root/ep26/check_voice.py').read().replace('ep26',f'ep{n}'))
    print(n,len(L),sum(len(re.findall('[aeiou]',l[2].lower())) for l in L))
