# extra lines: ep -> [(after, key, who, text[, tail])], merged by mkl.build
X={
34:[('j1','x1','kulot','Hindi, iho! Nag-iisip lang kung saan liliko!'),('n3','x2','juan','Alin po ang uusog, Kapitan? Ang tulay o ang bundok?'),('x2','x3','kulot','Kung sino ang mauna, iho!',.35),('n4','x4','juan','Limampung milyon po! Puwede na bang bumili ng mas maliit na bundok?',.35)],
35:[('n1','x1','juan','Isang taon na po, dala-dala ko pa ang resibo ng kumpiska!',.3)],
36:[('n3','x1','juan','Sarado pa po ang opisinang para sa mga saradong opisina?',.35)],
37:[('n2','x1','juan','Sa laro po, nakakaipon ba siya ng barya?'),('x1','x2','biro','Hindi, iho! Dahilan ang naiipon!',.4)],
38:[('n1','x1','juan','Dalawang pangulo, dalawang linggo! Pang-Araw ng mga Puso na po iyan!',.35),('n2','x2','ambag','Paano hahatiin? Ako sa sandalan!'),('x2','x3','biro','Ako sa kutson!',.35)],
39:[('n2','x1','juan','Ang inaanak po ninyo, Tatay, hinahanap kayo mula pa Disyembre!'),('x1','x2','tatay','Sabihin mo, may palugit din ang aginaldo!',.35),('n3','x3','juan','Sana po ang utang natin, mahaba rin ang palugit at maikli ang pila!',.35)],
40:[],
41:[('n1','x1','juan','Tatlumpu\'t dalawa po! Mas marami pa ang komite kaysa sa dumadalo!',.35),('n2','x2','biro','Hindi ako ang dahilan! Nasa kabilang komite ang dahilan!',.35),('l1','x3','juan','Tatlong pagbasa po? Hindi pa nga ako natatapos sa una!',.35)],
42:[('n2','x1','juan','Tatay, matulog na po tayo! May pasok pa bukas!')],
43:[('n1','x1','juan','Ako po, pitong araw ang trabaho! Kailan po ako kasama sa pagtitipid?'),('x1','x2','tipid','Sa susunod na linggo, iho! Sa ikawalong araw!',.4),('n3','x3','juan','Kaya po pala dumami ulit ang trapik!',.3)],
44:[('n2','x1','tipid','Apatnapu\'t limang araw! Mas mahaba pa sa pag-ibig ko noon!',.4)],
45:[('n2','x1','juan','Paano po kung tatlumpu\'t isang litro?'),('x1','x2','usok','Iyong isa, iho, ipagdasal mo na lang!',.4)],
46:[('n1','x1','juan','Naghanda na po ako! May bago na akong pitaka!'),('x1','x2','tipid','Itago mo muna iyan, iho! Baka manlamig!',.35),('n2','x3','juan','Nakakulong po ang dalawampu\'t lima? May piyansa po ba?',.35)],
47:[('n1','x1','juan','Piso lang po? E bakit parang sampu ang nawala sa akin?'),('x1','x2','usok','Dalawang sakay ka, iho! Pauwi pa lang iyan!',.35),('n2','x3','juan','Nagbayad na po ako! Saan ko isasakay ang katorse ko?'),('x3','x4','usok','Itabi mo! Baka kinse na bukas!',.35)],
48:[('n1','x1','juan','Isang dolyar, animnapu\'t apat? Ang piso ko po, isang kendi!'),('x1','x2','tipid','Kalahati, iho! Tumaas din ang kendi!',.4),('n3','x3','juan','Sabay-sabay pala silang humina! Kaibigan po ba iyan?',.3)],
49:[('n4','x1','juan','Tumaas na nga, wala pang masakyan! Dalawa sa isa!',.35)],
53:[('j3','x1','antok','Bumili ka! Pero tatlong pirma rin ang resibo!',.35)],
54:[('n3','x1','juan','Parang ako po, kapag tinawag sa pisara!',.35)],
56:[('k3','x1','juan','May unan na po ang upuan ninyo!'),('x1','x2','kulot','Regalo iyan, iho! Mula sa akin, para sa akin!',.4)],
59:[('n1','x1','juan','Kaya po pala ayaw akong papasukin! Mali ang kulay ko!',.35)],
66:[('a1','x1','juan','May pisara po ba roon?'),('x1','x2','antok','Ang katawan ng puno, iho! Huwag mong burahin ang puso!',.45)],
68:[('n2','x1','itay','Dalawang libo? Mas mahal pa sa damit ko!',.35),('t1','x2','usok','Sa balikat? Doon ba ang tiyan mo?',.35)],
69:[('n1','x1','juan','Tatlong taon pa po! Panis na ang pulutan!',.4),('d2','x2','juan','Pati po kape? Ano pa ang libre?')],
}
def merge(n,L):
    for a,*l in X.get(n,[]): L.insert([x[0] for x in L].index(a)+1,l)
    return L
