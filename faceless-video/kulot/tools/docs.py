B='/mnt/project-files/balitang-kulot/'
HD='## Fact-check (search summaries, 24 Dec 2026; full articles could not be opened from the cloud)\n| Claim | Source | Note |\n|---|---|---|\n'
def ep(n,slug,title,date,intro,facts,law,re,hooks,t,tk,fb,yt,pin,pc,bc):
    open(f'{B}script_ep{n}_{slug}.md','w').write(f'# Balitang Kulot #{n} "{title}" (for {date}, 6 PM)\n\n{intro} Lines: `ep{n}_lines.py`.\n\n{HD}'+''.join('| '+' | '.join(f)+' |\n' for f in facts)+f'\n**Alam mo ba?** {law}\n{re}\n')
    H=''.join(f'| {"**A (pick, in the video)**" if i==0 else "ABCD"[i]} | {a} | {b} |\n' for i,(a,b) in enumerate(hooks)); tg='#BalitangKulot #juanpasensya'
    open(f'{B}hooks/PUBLISH_KIT_EP{n}.md','w').write(f'''# Publish kit: Balitang Kulot #{n} "{title}" ({date}, 6 PM)

AI label ON. Schedule on the date above, then show JOash (their rule, 24 Dec). {re}

| Hook | On screen | Spoken |
|---|---|---|
{H}
- **Title:** {t} | Balitang Kulot #{n}
- **TikTok:** {tk} {tg}
- **Facebook / IG Reels:**
  {fb}
  SATIRE. {tg}
- **YT Shorts:** {yt} | Balitang Kulot #{n}
- **Hashtags:** only {tg}
- **Pinned comment:** {pin}
- **Punchline cut caption:** {pc} {tg}
- **Batas 101 cut caption:** {bc} {tg}
''')
S='⚠️ Satire, kathang-isip ang mga tauhan. Sa totoong balita: '
if __name__=='__main__':
    ep(30,'pondong_nakaabang','Pondong Nakaabang','4 Jan 2027','Standby ("unprogrammed") funds, explained with a promise from a kumpare. Cast: Kapitan Kulot, Juan (fictional). The joke is on the process only.',
     [('Unprogrammed funds are standby and not released automatically','BusinessWorld (Oct 2026), Rappler','Extra income or new loans as the trigger is the general budget rule'),('P92.5B of the 2026 standby funds vetoed','GMA, Philstar (5 to 6 Jan 2026)','From the story list; the second search did not repeat it'),('2027 budget: about P111B, against P150.9B in 2026','Rappler, GMA, Tribune, Inquirer','P111.77B or P111.98B by version, so the video says "mahigit"'),('Congress ratified the 2027 budget on 23 Dec','Inquirer, ONE News','Agreed')],
     'Constitution Art. VI Sec. 29(1) and Sec. 27(2) (item veto).','**Recheck on 4 Jan:** whether the 2027 budget was signed or standby funds vetoed. The spoken line says "na inaprubahan ng Kongreso", so it stays true either way.',
     [('MAY PONDO TAYO! **PERA? WALA PA!**','Kap: "May pondo tayo, iho! Pero hindi pa sigurado kung may pera!"'),('PANGAKO NG **KUMPARE**','Juan: "Parang pangako po ng kumpare ko!"'),('**KUNG MAY SOBRA!**','Kap: "Babayaran kita... kung may sobra!"'),('ULAM: **HINDI NAKAPROGRAMA**','Juan: "Hindi nakaprograma ang ulam ko!"')],
     'May pondo tayo! Pera? Wala pa! 💰','May pondo, pero may pera ba? 💰 Dapat bang may nakaabang na pondo? Oo o hindi?','MAY PONDO TAYO! PERA? WALA PA! 💰\n  Ano ang pondong nakaabang lang? Parang pangako ng kumpare, pero may lagda.\n  Alam mo ba? Walang perang lalabas sa kaban ng bayan kung walang batas.\n  Dapat bang may nakaabang na pondo? Oo o hindi?','Hindi nakaprograma ang ulam ko! 😂',
     'Dapat bang may nakaabang na pondo? Oo o hindi? 💰 '+S+'P92.5B na unprogrammed funds sa budget ng 2026 ang vineto; mga P111B ang nasa budget ng 2027 na pinagtibay ng Kongreso noong 23 Dis 2026. Batas: Saligang Batas, Art. VI, Sek. 27(2) at 29(1). Mga source: GMA, Philstar, Rappler, Tribune, Inquirer.','Hindi nakaprograma ang ulam! 🍽️😂','Walang pera kung walang batas. 📜')
    ep(31,'kumpleto_pati_multo','Kumpleto Pati Multo','5 Jan 2027','Names on the voucher list that auditors could not trace, told as a ghost with perfect attendance. Cast: Guro, Juan, a cartoon ghost (fictional). No school is named and real pupils are never the joke.',
     [('State auditors flagged "ghost students" in the senior high voucher program','Philstar (27 Dec 2025), NewsWatch Plus (7 Jan 2026)','Agreed'),('DepEd asked 54 private schools for refunds, school years 2021 to 2023','GMA, Manila Standard','Amount recovered not found, so not said'),('Lists are now checked before payment','PNA (Jan 2026)','Agreed')],
     'Constitution Art. IX-D Sec. 2(1): COA can audit private bodies that receive government subsidy. Shown as a summary.','**Recheck on 5 Jan:** any new COA or DepEd figure.',
     [('KUMPLETO ANG KLASE! **PATI MULTO!**','Guro: "Kumpleto ang klase! Pati ang multo!"'),('**HUWAG UPUAN!**','Guro: "Diyan, iho! Huwag mong upuan!"'),('HULI: 0, LIBAN: 0, **NAKITA: 0 RIN**','Guro: "Hindi nahuhuli, hindi rin nakikita!"'),('AMBAG: WALA. **GAYA NG IBA!**','Guro: "Wala siyang ambag, iho! Gaya ng iba!"')],
     'Kumpleto ang klase, pati multo! 👻','Kumpleto ang klase, pati multo! 👻 May multo ba sa klase mo? Oo o hindi?','KUMPLETO ANG KLASE! PATI MULTO! 👻\n  Hindi nahuhuli, hindi lumiliban, hindi rin nakikita.\n  Alam mo ba? Puwedeng suriin ng Commission on Audit pati ang pribadong tumatanggap ng tulong ng gobyerno.\n  May multo ba sa klase mo? Oo o hindi?','Walang ambag ang multo... gaya ng iba! 😂',
     'May multo ba sa klase mo? Oo o hindi? 👻 '+S+'nakakita ang COA ng "ghost students" sa SHS voucher program; 54 pribadong paaralan ang hiningan ng DepEd ng pagsasauli ng pera (2021-2023). Batas: Saligang Batas, Art. IX-D, Sek. 2(1). Mga source: Philstar, GMA, Manila Standard, PNA.','Walang ambag sa pangkatang gawain! 👻😂','Sino ang puwedeng suriin ng COA? 📜')
    ep(32,'sulat_ni_kap','Sulat ni Kap','6 Jan 2027','Hospital guarantee letters from politicians, now at their own expense. Cast: Kapitan Kulot, Juan (fictional). The joke is on the letter, never on patients.',
     [('DOH: no politician letter needed for medical aid (MAIFIP)','Malaya, NewsWatch Plus, Philstar (7 to 9 Jan 2026)','Agreed'),('Politicians may still issue letters but pay for them','Philstar (8 Jan 2026)','Agreed'),('"Request" letters still entertained','Philstar (9 Jan 2026)','Shown on the end card to be fair'),('Zero balance billing in basic rooms of DOH hospitals','Philstar','Covered services; the video says "karaniwang silid"')],
     'RA 11223 (Universal Health Care Act) Sec. 5: every Filipino is automatically in the national health insurance program. Shown as a summary.','**Not confirmed:** blogs mention a newer DOH order replacing the January rules. Check on 6 Jan.',
     [('SAGOT KO, IHO! **HETO ANG SULAT**','Kap: "Sagot ko ang ospital mo, iho! Heto ang sulat!"'),('**NASAAN ANG PERA?**','Juan: "Nasaan po ang pera?"'),('**NASAAN ANG PAMBURA?**','Kap: "Sariling pera ko? Sandali... nasaan ang pambura!"'),('PAMAYPAY **NI KAP**','Kap: "Pamaypay, iho! May mukha ko pa rin!"')],
     'Sagot ko, iho! Heto ang sulat! ✉️','Sagot daw ni Kap ang ospital. Nasaan ang pera? ✉️ Dapat bang may mukha ng pulitiko ang tulong? Oo o hindi?','SAGOT KO, IHO! HETO ANG SULAT! ✉️\n  Hindi na raw kailangan ang sulat ng pulitiko para makahingi ng tulong medikal.\n  Ang tulong, karapatan mo. Hindi utang na loob.\n  Dapat bang may mukha ng pulitiko ang tulong? Oo o hindi?','Nasaan ang pambura? 😂',
     'Dapat bang may mukha ng pulitiko ang tulong? Oo o hindi? ✉️ '+S+'ayon sa DOH (Ene 2026), hindi na kailangan ang guarantee letter ng pulitiko sa MAIFIP; kung maglalabas pa rin, sila ang magbabayad. Batas: RA 11223, Sek. 5. Mga source: Philstar, Malaya, NewsWatch Plus.','Sariling pera? Nasaan ang pambura! ✏️😂','Kasama ka na sa programa, walang sulat! 📜')
    ep(33,'regalo_ang_hagdan','Regalo ang Hagdan','7 Jan 2027','The escalator sign that called every step a gift. Cast: Bantay ng Istasyon, Juan (fictional). Staff are never the joke, and nothing is said about the supervisor.',
     [('Sign at a stopped escalator said each step is a gift to your heart, lungs and muscles','Philstar Life, Manila Standard, Abante (9 to 10 Feb 2026)','Agreed'),('MRT-3 apologized, removed it, and said it was not authorized','Manila Standard, Philstar Life','Agreed'),('MRT-3 also said the escalators were working','One statement','Reports describe a stopped escalator, so the video says "nakahintong escalator" and does not say why')],
     'Batas Pambansa 344 Sec. 1: public buildings should be easy to use for persons with disability ("sidewalks, ramps, railings and the like").','**Not used:** the later February incident with staff holding signs.',
     [('HINDI ITO SIRA! **REGALO ITO!**','Bantay: "Hindi sira iyan, iho! Regalo iyan!"'),('**IKAW** ANG GAGALAW!','Bantay: "Ikaw ang gagalaw! Libreng ehersisyo!"'),('PUSO: **RESIBO PO?**','Juan: "Ang puso ko po... humihingi ng resibo!"'),('BUKAS... **ANG HAGDAN!**','Bantay: "Bukas... ang hagdan!"')],
     'Hindi ito sira, regalo ito! 🎁','Hindi raw sira ang escalator. Regalo raw! 🎁 Hagdan o escalator?','HINDI ITO SIRA! REGALO ITO! 🎁\n  Bawat hakbang, regalo raw sa puso, baga, at kalamnan mo.\n  Alam mo ba? Ayon sa BP 344, dapat madaling magamit ng may kapansanan ang mga pampublikong gusali.\n  Hagdan o escalator?','Aayusin namin bukas... ang hagdan! 😂',
     'Hagdan o escalator? 🎁 '+S+'nag-viral noong Pebrero 2026 ang karatula sa escalator ng isang istasyon ng MRT-3. Humingi ng paumanhin ang MRT-3, tinanggal ito, at sinabing wala itong pahintulot. Batas: BP 344. Mga source: Manila Standard, Philstar Life, Abante.','Bukas... ang hagdan! 😂','Para kanino ang rampa? 📜')
