SLUG='ep17_bise_sa_pasko'; TITLE='Bise sa Pasko'
# n2 depends on the 23 Dec vote: N2_TARGET before the result, N2_DONE if confirmed
N2_TARGET="Ika-dalawampu't tatlo ang target na botohan sa Kongreso, kasabay ng ratipikasyon ng budget."
N2_DONE="Noong ika-dalawampu't tatlo, kinumpirma siya ng Kongreso, kasabay ng ratipikasyon ng budget."
LINES = [
('o1','juan',0.1,0.2,'Kongresista, sino po ang bagong Bise?',2.0),
('o2','antok',0.1,0.4,'Pamaskong bundle, iho! Isang budget, isang Bise!',2.5),
('n1','narr',0.15,0.3,"Noong ika-dalawampu't isa ng Disyembre, nagnomina ang Pangulo ng isang beteranong senador bilang bagong Bise.",4),
('n2','narr',0.1,0.3,N2_TARGET,3.5),
('j1','juan',0.1,0.3,'Teka po, isang araw lang? Sabay na?',2),
('b1','biro',0.1,0.4,'Magandang tanghali, bayan! Ay... umaga pa pala!',3),
('r1','narr',0.15,0.3,'Mabilis ba o tama lang? Isulat sa komento. Pero teka... paano ba pinipili ang bagong Bise?',3.5),
('n3','narr',0.1,0.3,'Hindi ito halalan ng taumbayan. Ang Pangulo ang pipili mula sa Senado o Kamara.',3.5),
('j2','juan',0.1,0.3,'Eh kami po, saan po kami boboto?',2),
('a2','antok',0.1,1.0,'Ikaw? Sa komento, iho!',2.5),
('l1','narr',0.3,0.2,'Alam mo ba? Sa Saligang Batas, Artikulo Pito, Seksyon Siyam, ang Pangulo ang magnonomina ng bagong Bise mula sa Kongreso.',4),
('l2','narr',0.1,0.2,'Kailangan ng boto ng mayorya ng lahat ng kasapi ng bawat kapulungan, na magkahiwalay na boboto.',3),
('l3','narr',0.1,0.4,"At tatapusin lang niya ang termino, hanggang Hunyo, dalawang libo't dalawampu't walo.",3),
('j3','juan',0.15,0.3,'Ah, Kongreso pala ang botante ngayon.',2.5),
('q9','narr',0.3,2.4,'Mabilis ba o tama lang? Isulat sa komento!',5)]
