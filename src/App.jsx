import { useState, useEffect, useRef, useCallback } from "react";

// ── WORD DATA (inline for now) ────────────────────────────────────────────────
const WORDS = [
  // ── EGG (1–20) ──────────────────────────────────────────────────────────────
  { rank:1,   en:`the`,       it:`il / la / i / le`,              ipa:`/ðə/ /ðiː/`,      ex_en:`The sun rises every morning.`,                    ex_it:`Il sole sorge ogni mattina.` },
  { rank:2,   en:`be`,        it:`essere`,                        ipa:`/biː/`,            ex_en:`I want to be a doctor one day.`,                   ex_it:`Voglio essere un medico un giorno.` },
  { rank:3,   en:`and`,       it:`e`,                             ipa:`/ænd/`,            ex_en:`She bought apples and oranges.`,                   ex_it:`Ha comprato mele e arance.` },
  { rank:4,   en:`of`,        it:`di`,                            ipa:`/əv/`,             ex_en:`A glass of water, please.`,                        ex_it:`Un bicchiere d'acqua, per favore.` },
  { rank:5,   en:`a`,         it:`un / una`,                      ipa:`/eɪ/ /ə/`,         ex_en:`I have a dog and a cat.`,                          ex_it:`Ho un cane e un gatto.` },
  { rank:6,   en:`in`,        it:`in / a`,                        ipa:`/ɪn/`,             ex_en:`She lives in New York City.`,                      ex_it:`Lei vive a New York.` },
  { rank:7,   en:`to`,        it:`a / per / di`,                  ipa:`/tuː/ /tə/`,       ex_en:`We walked to the store together.`,                 ex_it:`Siamo andati a piedi al negozio insieme.` },
  { rank:8,   en:`have`,      it:`avere`,                         ipa:`/hæv/`,            ex_en:`Do you have a moment to talk?`,                    ex_it:`Hai un momento per parlare?` },
  { rank:9,   en:`it`,        it:`esso / essa / lo / la`,         ipa:`/ɪt/`,             ex_en:`It is raining outside right now.`,                 ex_it:`Sta piovendo fuori in questo momento.` },
  { rank:10,  en:`that`,      it:`che / quello / quella`,         ipa:`/ðæt/`,            ex_en:`I think that she is right.`,                       ex_it:`Penso che lei abbia ragione.` },
  { rank:11,  en:`for`,       it:`per`,                           ipa:`/fɔːr/`,           ex_en:`This gift is for you, Mom.`,                       ex_it:`Questo regalo è per te, mamma.` },
  { rank:12,  en:`on`,        it:`su / sopra`,                    ipa:`/ɒn/`,             ex_en:`The keys are on the table.`,                       ex_it:`Le chiavi sono sul tavolo.` },
  { rank:13,  en:`with`,      it:`con`,                           ipa:`/wɪð/`,            ex_en:`He came to dinner with his sister.`,               ex_it:`È venuto a cena con sua sorella.` },
  { rank:14,  en:`as`,        it:`come / mentre / da`,            ipa:`/æz/`,             ex_en:`She works as a nurse at night.`,                   ex_it:`Lei lavora come infermiera di notte.` },
  { rank:15,  en:`at`,        it:`a / presso`,                    ipa:`/æt/`,             ex_en:`Meet me at the café at noon.`,                     ex_it:`Incontrami al bar a mezzogiorno.` },
  { rank:16,  en:`this`,      it:`questo / questa`,               ipa:`/ðɪs/`,            ex_en:`This movie is really good.`,                       ex_it:`Questo film è davvero bello.` },
  { rank:17,  en:`from`,      it:`da`,                            ipa:`/frɒm/`,           ex_en:`He moved here from Chicago.`,                      ex_it:`Si è trasferito qui da Chicago.` },
  { rank:18,  en:`or`,        it:`o / oppure`,                    ipa:`/ɔːr/`,            ex_en:`Do you want coffee or tea?`,                       ex_it:`Vuoi caffè o tè?` },
  { rank:19,  en:`by`,        it:`da / per / entro`,              ipa:`/baɪ/`,            ex_en:`The book was written by Mark Twain.`,              ex_it:`Il libro è stato scritto da Mark Twain.` },
  { rank:20,  en:`not`,       it:`non`,                           ipa:`/nɒt/`,            ex_en:`Please do not be late today.`,                     ex_it:`Per favore, non fare tardi oggi.` },
  // ── CHICK (21–100) ──────────────────────────────────────────────────────────
  { rank:21,  en:`all`,       it:`tutto / tutti`,                 ipa:`/ɔːl/`,            ex_en:`All the kids are outside.`,                        ex_it:`Tutti i bambini sono fuori.` },
  { rank:22,  en:`they`,      it:`loro`,                          ipa:`/ðeɪ/`,            ex_en:`They live next door.`,                             ex_it:`Loro vivono accanto.` },
  { rank:23,  en:`we`,        it:`noi`,                           ipa:`/wiː/`,            ex_en:`We eat dinner together.`,                          ex_it:`Noi ceniamo insieme.` },
  { rank:24,  en:`her`,       it:`lei / la (oggetto)`,            ipa:`/hɜːr/`,           ex_en:`I called her this morning.`,                       ex_it:`L'ho chiamata stamattina.` },
  { rank:25,  en:`he`,        it:`lui`,                           ipa:`/hiː/`,            ex_en:`He is my best friend.`,                            ex_it:`Lui è il mio migliore amico.` },
  { rank:26,  en:`one`,       it:`uno / una`,                     ipa:`/wʌn/`,            ex_en:`I need just one minute.`,                          ex_it:`Ho bisogno di solo un minuto.` },
  { rank:27,  en:`his`,       it:`suo / sua / suoi`,              ipa:`/hɪz/`,            ex_en:`His car is very fast.`,                            ex_it:`La sua macchina è molto veloce.` },
  { rank:28,  en:`but`,       it:`ma / però`,                     ipa:`/bʌt/`,            ex_en:`I'm tired but happy.`,                            ex_it:`Sono stanco ma felice.` },
  { rank:29,  en:`what`,      it:`cosa / che`,                    ipa:`/wɒt/`,            ex_en:`What is your name?`,                               ex_it:`Come ti chiami?` },
  { rank:30,  en:`do`,        it:`fare (ausiliare)`,              ipa:`/duː/`,            ex_en:`Do your homework now.`,                            ex_it:`Fai i compiti adesso.` },
  { rank:31,  en:`their`,     it:`il loro / la loro`,             ipa:`/ðɛr/`,            ex_en:`Their house is very big.`,                         ex_it:`La loro casa è molto grande.` },
  { rank:32,  en:`if`,        it:`se`,                            ipa:`/ɪf/`,             ex_en:`Call me if you need help.`,                        ex_it:`Chiamami se hai bisogno di aiuto.` },
  { rank:33,  en:`will`,      it:`futuro / volere`,               ipa:`/wɪl/`,            ex_en:`I will call you tonight.`,                         ex_it:`Ti chiamerò stasera.` },
  { rank:34,  en:`up`,        it:`su / in alto`,                  ipa:`/ʌp/`,             ex_en:`She looked up at the sky.`,                        ex_it:`Lei guardò in alto verso il cielo.` },
  { rank:35,  en:`other`,     it:`altro / altra`,                 ipa:`/ˈʌðər/`,          ex_en:`There are other options.`,                         ex_it:`Ci sono altre opzioni.` },
  { rank:36,  en:`about`,     it:`di / circa / riguardo a`,       ipa:`/əˈbaʊt/`,         ex_en:`Tell me about your day.`,                          ex_it:`Raccontami della tua giornata.` },
  { rank:37,  en:`out`,       it:`fuori`,                         ipa:`/aʊt/`,            ex_en:`She went out for a walk.`,                         ex_it:`È uscita a fare una passeggiata.` },
  { rank:38,  en:`who`,       it:`chi`,                           ipa:`/huː/`,            ex_en:`Who is at the door?`,                              ex_it:`Chi è alla porta?` },
  { rank:39,  en:`get`,       it:`ottenere / prendere`,           ipa:`/ɡɛt/`,            ex_en:`Can you get some milk?`,                           ex_it:`Puoi prendere del latte?` },
  { rank:40,  en:`which`,     it:`quale / che (relativo)`,        ipa:`/wɪtʃ/`,           ex_en:`Which color do you like?`,                         ex_it:`Quale colore ti piace?` },
  { rank:41,  en:`go`,        it:`andare`,                        ipa:`/ɡoʊ/`,            ex_en:`Let's go to the beach.`,                          ex_it:`Andiamo alla spiaggia.` },
  { rank:42,  en:`me`,        it:`mi / me`,                       ipa:`/miː/`,            ex_en:`Can you help me, please?`,                         ex_it:`Puoi aiutarmi, per favore?` },
  { rank:43,  en:`when`,      it:`quando`,                        ipa:`/wɛn/`,            ex_en:`When does the train leave?`,                       ex_it:`Quando parte il treno?` },
  { rank:44,  en:`make`,      it:`fare / creare`,                 ipa:`/meɪk/`,           ex_en:`Let's make some pasta tonight.`,                  ex_it:`Facciamo della pasta stasera.` },
  { rank:45,  en:`can`,       it:`potere / sapere`,               ipa:`/kæn/`,            ex_en:`Can you swim?`,                                    ex_it:`Sai nuotare?` },
  { rank:46,  en:`like`,      it:`piacere / come`,                ipa:`/laɪk/`,           ex_en:`I like pizza a lot.`,                              ex_it:`Mi piace molto la pizza.` },
  { rank:47,  en:`no`,        it:`no / nessuno`,                  ipa:`/noʊ/`,            ex_en:`No, thank you.`,                                   ex_it:`No, grazie.` },
  { rank:48,  en:`just`,      it:`solo / appena`,                 ipa:`/dʒʌst/`,          ex_en:`I just need five minutes.`,                        ex_it:`Ho bisogno di solo cinque minuti.` },
  { rank:49,  en:`him`,       it:`lui / lo (oggetto)`,            ipa:`/hɪm/`,            ex_en:`I saw him at the store.`,                          ex_it:`L'ho visto al negozio.` },
  { rank:50,  en:`know`,      it:`sapere / conoscere`,            ipa:`/noʊ/`,            ex_en:`Do you know her?`,                                 ex_it:`La conosci?` },
  { rank:51,  en:`take`,      it:`prendere`,                      ipa:`/teɪk/`,           ex_en:`Take your jacket. It's cold.`,                    ex_it:`Prendi la giacca. Fa freddo.` },
  { rank:52,  en:`think`,     it:`pensare`,                       ipa:`/θɪŋk/`,           ex_en:`I think you are right.`,                           ex_it:`Penso che tu abbia ragione.` },
  { rank:53,  en:`see`,       it:`vedere`,                        ipa:`/siː/`,            ex_en:`Can you see the mountains?`,                       ex_it:`Riesci a vedere le montagne?` },
  { rank:54,  en:`come`,      it:`venire`,                        ipa:`/kʌm/`,            ex_en:`Come sit with me.`,                                ex_it:`Vieni a sederti con me.` },
  { rank:55,  en:`could`,     it:`potrebbe / potevo`,             ipa:`/kʊd/`,            ex_en:`Could you open the window?`,                       ex_it:`Potresti aprire la finestra?` },
  { rank:56,  en:`now`,       it:`adesso / ora`,                  ipa:`/naʊ/`,            ex_en:`I'm busy right now.`,                             ex_it:`Sono occupato adesso.` },
  { rank:57,  en:`look`,      it:`guardare / sembrare`,           ipa:`/lʊk/`,            ex_en:`Look at that beautiful sunset.`,                   ex_it:`Guarda quel bellissimo tramonto.` },
  { rank:58,  en:`only`,      it:`solo / soltanto`,               ipa:`/ˈoʊnli/`,         ex_en:`I only have ten dollars.`,                         ex_it:`Ho solo dieci dollari.` },
  { rank:59,  en:`its`,       it:`suo / sua (neutro)`,            ipa:`/ɪts/`,            ex_en:`The dog wagged its tail.`,                         ex_it:`Il cane agitò la sua coda.` },
  { rank:60,  en:`also`,      it:`anche`,                         ipa:`/ˈɔːlsoʊ/`,        ex_en:`I also want some coffee.`,                         ex_it:`Voglio anche un caffè.` },
  { rank:61,  en:`use`,       it:`usare`,                         ipa:`/juːz/`,           ex_en:`Use a fork, not your hands.`,                      ex_it:`Usa la forchetta, non le mani.` },
  { rank:62,  en:`time`,      it:`tempo / ora / volta`,           ipa:`/taɪm/`,           ex_en:`What time is it?`,                                 ex_it:`Che ora è?` },
  { rank:63,  en:`good`,      it:`buono / bene`,                  ipa:`/ɡʊd/`,            ex_en:`This pizza is really good.`,                       ex_it:`Questa pizza è davvero buona.` },
  { rank:64,  en:`well`,      it:`bene`,                          ipa:`/wɛl/`,            ex_en:`She speaks English very well.`,                    ex_it:`Lei parla inglese molto bene.` },
  { rank:65,  en:`people`,    it:`persone / gente`,               ipa:`/ˈpiːpəl/`,        ex_en:`Many people love this city.`,                      ex_it:`Molte persone amano questa città.` },
  { rank:66,  en:`into`,      it:`dentro / in`,                   ipa:`/ˈɪntuː/`,         ex_en:`She walked into the room.`,                        ex_it:`È entrata nella stanza.` },
  { rank:67,  en:`year`,      it:`anno`,                          ipa:`/jɪr/`,            ex_en:`This year went by so fast.`,                       ex_it:`Quest'anno è passato così in fretta.` },
  { rank:68,  en:`your`,      it:`tuo / tua / tuoi`,              ipa:`/jɔːr/`,           ex_en:`Is this your bag?`,                                ex_it:`È questa la tua borsa?` },
  { rank:69,  en:`some`,      it:`alcuni / un po' di`,            ipa:`/sʌm/`,            ex_en:`Do you want some water?`,                          ex_it:`Vuoi un po' d'acqua?` },
  { rank:70,  en:`say`,       it:`dire`,                          ipa:`/seɪ/`,            ex_en:`What did you say?`,                                ex_it:`Cosa hai detto?` },
  { rank:71,  en:`her`,       it:`suo / sua (di lei)`,            ipa:`/hɜːr/`,           ex_en:`That is her favorite song.`,                       ex_it:`Quella è la sua canzone preferita.` },
  { rank:72,  en:`would`,     it:`vorrebbe / condizionale`,       ipa:`/wʊd/`,            ex_en:`I would love some coffee.`,                        ex_it:`Mi piacerebbe un caffè.` },
  { rank:73,  en:`there`,     it:`lì / c'è / ci sono`,           ipa:`/ðɛr/`,            ex_en:`There is a cat on the roof.`,                      ex_it:`C'è un gatto sul tetto.` },
  { rank:74,  en:`she`,       it:`lei`,                           ipa:`/ʃiː/`,            ex_en:`She is my sister.`,                                ex_it:`Lei è mia sorella.` },
  { rank:75,  en:`so`,        it:`così / quindi`,                 ipa:`/soʊ/`,            ex_en:`I was so tired last night.`,                       ex_it:`Ero così stanco ieri sera.` },
  { rank:76,  en:`how`,       it:`come`,                          ipa:`/haʊ/`,            ex_en:`How are you today?`,                               ex_it:`Come stai oggi?` },
  { rank:77,  en:`than`,      it:`di / che (comparativo)`,        ipa:`/ðæn/`,            ex_en:`She is taller than her brother.`,                  ex_it:`Lei è più alta di suo fratello.` },
  { rank:78,  en:`then`,      it:`poi / allora`,                  ipa:`/ðɛn/`,            ex_en:`Eat first, then rest.`,                            ex_it:`Prima mangia, poi riposati.` },
  { rank:79,  en:`its`,       it:`il suo / la sua (di cosa)`,     ipa:`/ɪts/`,            ex_en:`The city is known for its food.`,                  ex_it:`La città è famosa per il suo cibo.` },
  { rank:80,  en:`those`,     it:`quelli / quelle`,               ipa:`/ðoʊz/`,           ex_en:`Those shoes are really nice.`,                     ex_it:`Quelle scarpe sono davvero belle.` },
  { rank:81,  en:`new`,       it:`nuovo / nuova`,                 ipa:`/njuː/`,           ex_en:`I bought a new phone today.`,                      ex_it:`Ho comprato un nuovo telefono oggi.` },
  { rank:82,  en:`more`,      it:`più`,                           ipa:`/mɔːr/`,           ex_en:`Can I have more water, please?`,                   ex_it:`Posso avere più acqua, per favore?` },
  { rank:83,  en:`my`,        it:`mio / mia / miei`,              ipa:`/maɪ/`,            ex_en:`This is my favorite book.`,                        ex_it:`Questo è il mio libro preferito.` },
  { rank:84,  en:`very`,      it:`molto`,                         ipa:`/ˈvɛri/`,          ex_en:`The food here is very good.`,                      ex_it:`Il cibo qui è molto buono.` },
  { rank:85,  en:`after`,     it:`dopo`,                          ipa:`/ˈæftər/`,         ex_en:`Let's talk after dinner.`,                        ex_it:`Parliamo dopo cena.` },
  { rank:86,  en:`need`,      it:`avere bisogno di`,              ipa:`/niːd/`,           ex_en:`I need a glass of water.`,                         ex_it:`Ho bisogno di un bicchiere d'acqua.` },
  { rank:87,  en:`our`,       it:`nostro / nostra`,               ipa:`/aʊər/`,           ex_en:`Our house has a big garden.`,                      ex_it:`La nostra casa ha un grande giardino.` },
  { rank:88,  en:`two`,       it:`due`,                           ipa:`/tuː/`,            ex_en:`I have two brothers.`,                             ex_it:`Ho due fratelli.` },
  { rank:89,  en:`these`,     it:`questi / queste`,               ipa:`/ðiːz/`,           ex_en:`These cookies are delicious.`,                     ex_it:`Questi biscotti sono deliziosi.` },
  { rank:90,  en:`want`,      it:`volere`,                        ipa:`/wɒnt/`,           ex_en:`I want a cup of coffee.`,                          ex_it:`Voglio una tazza di caffè.` },
  { rank:91,  en:`way`,       it:`modo / strada`,                 ipa:`/weɪ/`,            ex_en:`This is the best way to learn.`,                   ex_it:`Questo è il modo migliore per imparare.` },
  { rank:92,  en:`first`,     it:`primo / prima`,                 ipa:`/fɜːrst/`,         ex_en:`This is my first time in New York.`,               ex_it:`È la mia prima volta a New York.` },
  { rank:93,  en:`been`,      it:`stato / stata (participio)`,    ipa:`/bɪn/`,            ex_en:`Have you been to Italy?`,                          ex_it:`Sei mai stato in Italia?` },
  { rank:94,  en:`any`,       it:`qualsiasi / alcun`,             ipa:`/ˈɛni/`,           ex_en:`Do you have any questions?`,                       ex_it:`Hai qualche domanda?` },
  { rank:95,  en:`give`,      it:`dare`,                          ipa:`/ɡɪv/`,            ex_en:`Give me a minute, please.`,                        ex_it:`Dammi un minuto, per favore.` },
  { rank:96,  en:`day`,       it:`giorno`,                        ipa:`/deɪ/`,            ex_en:`Today is a beautiful day.`,                        ex_it:`Oggi è una bella giornata.` },
  { rank:97,  en:`most`,      it:`la maggior parte / più`,        ipa:`/moʊst/`,          ex_en:`Most people love music.`,                          ex_it:`La maggior parte delle persone ama la musica.` },
  { rank:98,  en:`us`,        it:`noi / ci (oggetto)`,            ipa:`/ʌs/`,             ex_en:`Come with us tonight.`,                            ex_it:`Vieni con noi stasera.` },
  { rank:99,  en:`over`,      it:`sopra / finito / oltre`,        ipa:`/ˈoʊvər/`,         ex_en:`The game is over.`,                                ex_it:`La partita è finita.` },
  { rank:100, en:`right`,     it:`giusto / destra / diritto`,     ipa:`/raɪt/`,           ex_en:`You are absolutely right.`,                        ex_it:`Hai assolutamente ragione.` },
  // ── PUPPY (101–190) ──────────────────────────────────────────────────────────
  { rank:101, en:`because`,   it:`perché`,                        ipa:`/bɪˈkɒz/`,         ex_en:`I stayed home because it was raining.`,            ex_it:`Sono rimasto a casa perché pioveva.` },
  { rank:102, en:`come`,      it:`venire / risultato`,            ipa:`/kʌm/`,            ex_en:`Good things come with patience.`,                  ex_it:`Le cose belle vengono con la pazienza.` },
  { rank:103, en:`here`,      it:`qui / qua`,                     ipa:`/hɪr/`,            ex_en:`Come here, please.`,                               ex_it:`Vieni qui, per favore.` },
  { rank:104, en:`him`,       it:`a lui / per lui`,               ipa:`/hɪm/`,            ex_en:`This letter is for him.`,                          ex_it:`Questa lettera è per lui.` },
  { rank:105, en:`how`,       it:`quanto`,                        ipa:`/haʊ/`,            ex_en:`How much does this cost?`,                         ex_it:`Quanto costa questo?` },
  { rank:106, en:`each`,      it:`ogni / ciascuno`,               ipa:`/iːtʃ/`,           ex_en:`Each student has a desk.`,                         ex_it:`Ogni studente ha un banco.` },
  { rank:107, en:`she`,       it:`lei (soggetto enfatico)`,        ipa:`/ʃiː/`,            ex_en:`She made this cake herself.`,                      ex_it:`Lei ha fatto questa torta da sola.` },
  { rank:108, en:`which`,     it:`il quale / la quale`,           ipa:`/wɪtʃ/`,           ex_en:`The road which leads to town is closed.`,          ex_it:`La strada che porta in città è chiusa.` },
  { rank:109, en:`do`,        it:`fare (ausiliare domanda)`,      ipa:`/duː/`,            ex_en:`Do you like this song?`,                           ex_it:`Ti piace questa canzone?` },
  { rank:110, en:`their`,     it:`il loro (enfatico)`,            ipa:`/ðɛr/`,            ex_en:`The kids forgot their backpacks.`,                 ex_it:`I bambini hanno dimenticato i loro zaini.` },
  { rank:111, en:`has`,       it:`ha / avere (terza persona)`,    ipa:`/hæz/`,            ex_en:`She has two dogs.`,                                ex_it:`Lei ha due cani.` },
  { rank:112, en:`other`,     it:`l'altro / gli altri`,           ipa:`/ˈʌðər/`,          ex_en:`There are other options.`,                         ex_it:`Ci sono altre opzioni.` },
  { rank:113, en:`new`,       it:`nuovo (senso temporale)`,       ipa:`/njuː/`,           ex_en:`We need a new plan.`,                              ex_it:`Abbiamo bisogno di un nuovo piano.` },
  { rank:115, en:`way`,       it:`via / percorso`,                ipa:`/weɪ/`,            ex_en:`Is this the way to the station?`,                  ex_it:`È questa la via per la stazione?` },
  { rank:116, en:`may`,       it:`potere (permesso)`,             ipa:`/meɪ/`,            ex_en:`May I sit here?`,                                  ex_it:`Posso sedermi qui?` },
  { rank:117, en:`down`,      it:`giù / in basso`,                ipa:`/daʊn/`,           ex_en:`Please sit down.`,                                 ex_it:`Per favore siediti.` },
  { rank:118, en:`long`,      it:`lungo / a lungo`,               ipa:`/lɒŋ/`,            ex_en:`It's a long walk to the city.`,                   ex_it:`È una lunga camminata fino in città.` },
  { rank:119, en:`find`,      it:`trovare`,                       ipa:`/faɪnd/`,          ex_en:`I can't find my keys.`,                           ex_it:`Non riesco a trovare le mie chiavi.` },
  { rank:120, en:`even`,      it:`anche / persino`,               ipa:`/ˈiːvən/`,         ex_en:`Even kids can do this.`,                           ex_it:`Anche i bambini possono farlo.` },
  { rank:121, en:`back`,      it:`indietro / schiena`,            ipa:`/bæk/`,            ex_en:`She came back yesterday.`,                         ex_it:`Lei è tornata ieri.` },
  { rank:122, en:`any`,       it:`qualsiasi quantità`,            ipa:`/ˈɛni/`,           ex_en:`Take any seat you like.`,                          ex_it:`Prendi qualsiasi posto ti piaccia.` },
  { rank:123, en:`still`,     it:`ancora / comunque`,             ipa:`/stɪl/`,           ex_en:`Is he still sleeping?`,                            ex_it:`Sta ancora dormendo?` },
  { rank:124, en:`such`,      it:`tale / così`,                   ipa:`/sʌtʃ/`,           ex_en:`It was such a great movie.`,                       ex_it:`È stato un film così bello.` },
  { rank:125, en:`through`,   it:`attraverso`,                    ipa:`/θruː/`,           ex_en:`We drove through the tunnel.`,                     ex_it:`Abbiamo guidato attraverso il tunnel.` },
  { rank:126, en:`should`,    it:`dovrebbe`,                      ipa:`/ʃʊd/`,            ex_en:`You should drink more water.`,                     ex_it:`Dovresti bere più acqua.` },
  { rank:127, en:`same`,      it:`stesso / uguale`,               ipa:`/seɪm/`,           ex_en:`We had the same idea.`,                            ex_it:`Avevamo la stessa idea.` },
  { rank:128, en:`where`,     it:`dove`,                          ipa:`/wɛr/`,            ex_en:`Where do you live?`,                               ex_it:`Dove vivi?` },
  { rank:129, en:`between`,   it:`tra / fra (due elementi)`,      ipa:`/bɪˈtwiːn/`,       ex_en:`The café is between the two banks.`,               ex_it:`Il bar è tra le due banche.` },
  { rank:130, en:`never`,     it:`mai`,                           ipa:`/ˈnɛvər/`,         ex_en:`I never drink coffee at night.`,                   ex_it:`Non bevo mai caffè di notte.` },
  { rank:131, en:`little`,    it:`piccolo / poco`,                ipa:`/ˈlɪtəl/`,         ex_en:`She has a little dog.`,                            ex_it:`Lei ha un cagnolino.` },
  { rank:132, en:`own`,       it:`proprio / possedere`,           ipa:`/oʊn/`,            ex_en:`I have my own room.`,                              ex_it:`Ho la mia stanza.` },
  { rank:133, en:`too`,       it:`troppo / anche`,                ipa:`/tuː/`,            ex_en:`This coffee is too hot.`,                          ex_it:`Questo caffè è troppo caldo.` },
  { rank:134, en:`place`,     it:`posto / luogo`,                 ipa:`/pleɪs/`,          ex_en:`This is a beautiful place.`,                       ex_it:`Questo è un posto bellissimo.` },
  { rank:135, en:`work`,      it:`lavorare / lavoro`,             ipa:`/wɜːrk/`,          ex_en:`She works every day.`,                             ex_it:`Lei lavora ogni giorno.` },
  { rank:136, en:`great`,     it:`grande / ottimo`,               ipa:`/ɡreɪt/`,          ex_en:`You did a great job.`,                             ex_it:`Hai fatto un ottimo lavoro.` },
  { rank:137, en:`life`,      it:`vita`,                          ipa:`/laɪf/`,           ex_en:`Life is full of surprises.`,                       ex_it:`La vita è piena di sorprese.` },
  { rank:138, en:`off`,       it:`via / spento`,                  ipa:`/ɒf/`,             ex_en:`Turn off the light, please.`,                      ex_it:`Spegni la luce, per favore.` },
  { rank:139, en:`much`,      it:`molto / tanto`,                 ipa:`/mʌtʃ/`,           ex_en:`Thank you so much.`,                               ex_it:`Grazie mille.` },
  { rank:140, en:`before`,    it:`prima / davanti`,               ipa:`/bɪˈfɔːr/`,        ex_en:`Wash your hands before eating.`,                   ex_it:`Lavati le mani prima di mangiare.` },
  { rank:141, en:`big`,       it:`grande / grosso`,               ipa:`/bɪɡ/`,            ex_en:`They live in a big house.`,                        ex_it:`Vivono in una grande casa.` },
  { rank:142, en:`real`,      it:`reale / vero`,                  ipa:`/riːl/`,           ex_en:`Is this a real diamond?`,                          ex_it:`È un diamante vero?` },
  { rank:143, en:`world`,     it:`mondo`,                         ipa:`/wɜːrld/`,         ex_en:`She wants to travel the world.`,                   ex_it:`Lei vuole viaggiare per il mondo.` },
  { rank:144, en:`hand`,      it:`mano`,                          ipa:`/hænd/`,           ex_en:`Give me your hand.`,                               ex_it:`Dammi la mano.` },
  { rank:145, en:`high`,      it:`alto / elevato`,                ipa:`/haɪ/`,            ex_en:`The rent is too high here.`,                       ex_it:`L'affitto è troppo alto qui.` },
  { rank:146, en:`ask`,       it:`chiedere / domandare`,          ipa:`/æsk/`,            ex_en:`Don't be afraid to ask.`,                         ex_it:`Non aver paura di chiedere.` },
  { rank:147, en:`seem`,      it:`sembrare`,                      ipa:`/siːm/`,           ex_en:`You seem tired today.`,                            ex_it:`Sembri stanco oggi.` },
  { rank:148, en:`put`,       it:`mettere`,                       ipa:`/pʊt/`,            ex_en:`Put your phone on the table.`,                     ex_it:`Metti il telefono sul tavolo.` },
  { rank:149, en:`play`,      it:`giocare / suonare`,             ipa:`/pleɪ/`,           ex_en:`The kids love to play outside.`,                   ex_it:`I bambini amano giocare fuori.` },
  { rank:150, en:`small`,     it:`piccolo / di piccole dimensioni`, ipa:`/smɔːl/`,        ex_en:`We live in a small apartment.`,                    ex_it:`Viviamo in un piccolo appartamento.` },
  { rank:151, en:`number`,    it:`numero / quantità`,             ipa:`/ˈnʌmbər/`,        ex_en:`A large number of people were there.`,             ex_it:`Un gran numero di persone era lì.` },
  { rank:152, en:`off`,       it:`assente / in sconto / libero`,  ipa:`/ɒf/`,             ex_en:`I have the day off tomorrow.`,                     ex_it:`Domani ho il giorno libero.` },
  { rank:153, en:`always`,    it:`sempre`,                        ipa:`/ˈɔːlweɪz/`,       ex_en:`She always smiles.`,                               ex_it:`Lei sorride sempre.` },
  { rank:154, en:`move`,      it:`muoversi / spostarsi`,          ipa:`/muːv/`,           ex_en:`Let's move to a bigger place.`,                   ex_it:`Trasferiamoci in un posto più grande.` },
  { rank:155, en:`night`,     it:`notte / sera`,                  ipa:`/naɪt/`,           ex_en:`Good night, sleep well.`,                          ex_it:`Buona notte, dormi bene.` },
  { rank:156, en:`live`,      it:`vivere`,                        ipa:`/lɪv/`,            ex_en:`Where do you live?`,                               ex_it:`Dove vivi?` },
  { rank:157, en:`Mr`,        it:`Signor`,                        ipa:`/ˈmɪstər/`,        ex_en:`Mr. Smith is our new teacher.`,                    ex_it:`Il signor Smith è il nostro nuovo insegnante.` },
  { rank:158, en:`point`,     it:`punto / senso`,                 ipa:`/pɔɪnt/`,          ex_en:`What is the point of this?`,                       ex_it:`Qual è il senso di questo?` },
  { rank:159, en:`city`,      it:`città`,                         ipa:`/ˈsɪti/`,          ex_en:`New York is a beautiful city.`,                    ex_it:`New York è una bella città.` },
  { rank:160, en:`play`,      it:`recitare / mettere in scena`,   ipa:`/pleɪ/`,           ex_en:`She wants to play the lead role.`,                 ex_it:`Lei vuole recitare il ruolo principale.` },
  { rank:161, en:`home`,      it:`casa / patria`,                 ipa:`/hoʊm/`,           ex_en:`I want to go home now.`,                           ex_it:`Voglio andare a casa adesso.` },
  { rank:162, en:`around`,    it:`intorno / circa`,               ipa:`/əˈraʊnd/`,        ex_en:`We walked around the lake.`,                       ex_it:`Abbiamo camminato intorno al lago.` },
  { rank:163, en:`try`,       it:`provare / tentare`,             ipa:`/traɪ/`,           ex_en:`Just try it. You'll like it.`,                    ex_it:`Provalo. Ti piacerà.` },
  { rank:164, en:`family`,    it:`famiglia`,                      ipa:`/ˈfæmɪli/`,        ex_en:`Family is everything to me.`,                      ex_it:`La famiglia è tutto per me.` },
  { rank:165, en:`leave`,     it:`partire / lasciare`,            ipa:`/liːv/`,           ex_en:`What time do you leave?`,                          ex_it:`A che ora parti?` },
  { rank:166, en:`again`,     it:`di nuovo / ancora`,             ipa:`/əˈɡɛn/`,          ex_en:`Say that again, please.`,                          ex_it:`Dillo di nuovo, per favore.` },
  { rank:167, en:`change`,    it:`cambiare / cambio`,             ipa:`/tʃeɪndʒ/`,        ex_en:`Things change every day.`,                         ex_it:`Le cose cambiano ogni giorno.` },
  { rank:168, en:`hand`,      it:`passare / dare (verbo)`,        ipa:`/hænd/`,           ex_en:`Hand me that pen, please.`,                        ex_it:`Passami quella penna, per favore.` },
  { rank:169, en:`open`,      it:`aprire / aperto`,               ipa:`/ˈoʊpən/`,         ex_en:`Can you open the door?`,                           ex_it:`Puoi aprire la porta?` },
  { rank:170, en:`example`,   it:`esempio`,                       ipa:`/ɪɡˈzæmpəl/`,      ex_en:`Give me an example.`,                              ex_it:`Dammi un esempio.` },
  { rank:171, en:`both`,      it:`entrambi / tutti e due`,        ipa:`/boʊθ/`,           ex_en:`Both answers are correct.`,                        ex_it:`Entrambe le risposte sono corrette.` },
  { rank:172, en:`small`,     it:`piccolo (importanza)`,          ipa:`/smɔːl/`,          ex_en:`It's a small problem. Don't worry.`,              ex_it:`È un piccolo problema. Non preoccuparti.` },
  { rank:173, en:`last`,      it:`ultimo / scorso`,               ipa:`/læst/`,           ex_en:`I saw her last week.`,                             ex_it:`L'ho vista la settimana scorsa.` },
  { rank:174, en:`start`,     it:`iniziare / cominciare`,         ipa:`/stɑːrt/`,         ex_en:`Let's start from the beginning.`,                 ex_it:`Iniziamo dall'inizio.` },
  { rank:175, en:`school`,    it:`scuola`,                        ipa:`/skuːl/`,          ex_en:`She walks to school every day.`,                   ex_it:`Va a scuola a piedi ogni giorno.` },
  { rank:176, en:`country`,   it:`paese / nazione`,               ipa:`/ˈkʌntri/`,        ex_en:`Italy is a beautiful country.`,                    ex_it:`L'Italia è un bel paese.` },
  { rank:177, en:`father`,    it:`padre / papà`,                  ipa:`/ˈfɑːðər/`,        ex_en:`My father makes great pasta.`,                     ex_it:`Mio padre fa un'ottima pasta.` },
  { rank:178, en:`keep`,      it:`tenere / mantenere`,            ipa:`/kiːp/`,           ex_en:`Keep the change.`,                                 ex_it:`Tieni il resto.` },
  { rank:179, en:`children`,  it:`bambini / figli`,               ipa:`/ˈtʃɪldrən/`,      ex_en:`The children are playing outside.`,                ex_it:`I bambini stanno giocando fuori.` },
  { rank:180, en:`face`,      it:`faccia / viso`,                 ipa:`/feɪs/`,           ex_en:`She has a beautiful face.`,                        ex_it:`Lei ha un bel viso.` },
  { rank:181, en:`far`,       it:`lontano`,                       ipa:`/fɑːr/`,           ex_en:`The station is not far from here.`,                ex_it:`La stazione non è lontana da qui.` },
  { rank:182, en:`stop`,      it:`fermarsi / smettere`,           ipa:`/stɒp/`,           ex_en:`Stop the car here, please.`,                       ex_it:`Ferma la macchina qui, per favore.` },
  { rank:183, en:`once`,      it:`una volta`,                     ipa:`/wʌns/`,           ex_en:`I visited Rome once.`,                             ex_it:`Ho visitato Roma una volta.` },
  { rank:184, en:`book`,      it:`libro`,                         ipa:`/bʊk/`,            ex_en:`I read a book every month.`,                       ex_it:`Leggo un libro ogni mese.` },
  { rank:185, en:`hear`,      it:`sentire / udire`,               ipa:`/hɪr/`,            ex_en:`Can you hear that music?`,                         ex_it:`Riesci a sentire quella musica?` },
  { rank:186, en:`body`,      it:`corpo`,                         ipa:`/ˈbɒdi/`,          ex_en:`Exercise is good for the body.`,                   ex_it:`L'esercizio fa bene al corpo.` },
  { rank:187, en:`music`,     it:`musica`,                        ipa:`/ˈmjuːzɪk/`,       ex_en:`I love listening to music.`,                       ex_it:`Adoro ascoltare la musica.` },
  { rank:188, en:`color`,     it:`colore`,                        ipa:`/ˈkʌlər/`,         ex_en:`What is your favorite color?`,                     ex_it:`Qual è il tuo colore preferito?` },
  { rank:189, en:`story`,     it:`storia / racconto`,             ipa:`/ˈstɔːri/`,        ex_en:`Tell me a story.`,                                 ex_it:`Raccontami una storia.` },
  { rank:190, en:`answer`,    it:`risposta / rispondere`,         ipa:`/ˈænsər/`,         ex_en:`I don't know the answer.`,                        ex_it:`Non conosco la risposta.` },
  { rank:191, en:`enough`,    it:`abbastanza`,                   ipa:`/ɪˈnʌf/`,          ex_en:`That is enough, thank you.`,              ex_it:`Va bene così, grazie.` },
  { rank:192, en:`feel`,      it:`sentirsi / provare`,           ipa:`/fiːl/`,           ex_en:`How do you feel today?`,                  ex_it:`Come ti senti oggi?` },
  { rank:193, en:`help`,      it:`aiutare / aiuto`,              ipa:`/hɛlp/`,           ex_en:`Can you help me?`,                        ex_it:`Puoi aiutarmi?` },
  { rank:194, en:`talk`,      it:`parlare / discorso`,           ipa:`/tɔːk/`,           ex_en:`We need to talk.`,                        ex_it:`Dobbiamo parlare.` },
  { rank:195, en:`turn`,      it:`girare / turno`,               ipa:`/tɜːrn/`,          ex_en:`Turn left here.`,                         ex_it:`Gira a sinistra qui.` },
  { rank:196, en:`bring`,     it:`portare`,                      ipa:`/brɪŋ/`,           ex_en:`Bring a jacket.`,                         ex_it:`Porta una giacca.` },
  { rank:197, en:`show`,      it:`mostrare / spettacolo`,        ipa:`/ʃoʊ/`,            ex_en:`Show me your phone.`,                     ex_it:`Mostrami il tuo telefono.` },
  { rank:198, en:`large`,     it:`grande / ampio`,               ipa:`/lɑːrdʒ/`,         ex_en:`We need a large table.`,                  ex_it:`Abbiamo bisogno di un tavolo grande.` },
  { rank:199, en:`often`,     it:`spesso`,                       ipa:`/ˈɔːfən/`,         ex_en:`How often do you exercise?`,              ex_it:`Quanto spesso fai esercizio?` },
  { rank:200, en:`set`,       it:`impostare / insieme`,          ipa:`/sɛt/`,            ex_en:`Set the alarm for seven.`,                ex_it:`Imposta la sveglia per le sette.` },
  { rank:201, en:`part`,      it:`parte`,                        ipa:`/pɑːrt/`,          ex_en:`This is the best part.`,                  ex_it:`Questa è la parte migliore.` },
  { rank:202, en:`old`,       it:`vecchio / anziano`,            ipa:`/oʊld/`,           ex_en:`This building is very old.`,              ex_it:`Questo edificio è molto vecchio.` },
  { rank:203, en:`follow`,    it:`seguire`,                      ipa:`/ˈfɒloʊ/`,         ex_en:`Follow the signs.`,                       ex_it:`Segui i cartelli.` },
  { rank:204, en:`why`,       it:`perché`,                       ipa:`/waɪ/`,            ex_en:`Why are you late?`,                       ex_it:`Perché sei in ritardo?` },
  { rank:205, en:`thing`,     it:`cosa / oggetto`,               ipa:`/θɪŋ/`,            ex_en:`That is a beautiful thing.`,              ex_it:`Quella è una bella cosa.` },
  { rank:206, en:`let`,       it:`lasciare / permettere`,        ipa:`/lɛt/`,            ex_en:`Let me know when you arrive.`,            ex_it:`Fammi sapere quando arrivi.` },
  { rank:207, en:`under`,     it:`sotto`,                        ipa:`/ˈʌndər/`,         ex_en:`The cat is under the bed.`,               ex_it:`Il gatto è sotto il letto.` },
  { rank:208, en:`read`,      it:`leggere`,                      ipa:`/riːd/`,           ex_en:`I read every night.`,                     ex_it:`Leggo ogni sera.` },
  { rank:209, en:`while`,     it:`mentre`,                       ipa:`/waɪl/`,           ex_en:`I cooked while she rested.`,              ex_it:`Ho cucinato mentre lei riposava.` },
  { rank:210, en:`door`,      it:`porta`,                        ipa:`/dɔːr/`,           ex_en:`Close the door, please.`,                 ex_it:`Chiudi la porta, per favore.` },
  { rank:211, en:`mean`,      it:`significare`,                  ipa:`/miːn/`,           ex_en:`What does this word mean?`,               ex_it:`Cosa significa questa parola?` },
  { rank:212, en:`side`,      it:`lato / fianco`,                ipa:`/saɪd/`,           ex_en:`She sat on the other side.`,              ex_it:`Lei si è seduta dall'altro lato.` },
  { rank:213, en:`something`, it:`qualcosa`,                     ipa:`/ˈsʌmθɪŋ/`,        ex_en:`I need to tell you something.`,           ex_it:`Ho bisogno di dirti qualcosa.` },
  { rank:214, en:`boy`,       it:`ragazzo / bambino`,            ipa:`/bɔɪ/`,            ex_en:`The boy ran across the field.`,           ex_it:`Il ragazzo corse attraverso il campo.` },
  { rank:215, en:`close`,     it:`chiudere / vicino`,            ipa:`/kloʊz/`,          ex_en:`Close the window, please.`,               ex_it:`Chiudi la finestra, per favore.` },
  { rank:216, en:`walk`,      it:`camminare / passeggiata`,      ipa:`/wɔːk/`,           ex_en:`Let's walk to the park.`,                ex_it:`Andiamo a piedi al parco.` },
  { rank:217, en:`hard`,      it:`difficile / duro`,             ipa:`/hɑːrd/`,          ex_en:`This exam is very hard.`,                 ex_it:`Questo esame è molto difficile.` },
  { rank:218, en:`state`,     it:`stato / dichiarare`,           ipa:`/steɪt/`,          ex_en:`He stated his opinion clearly.`,          ex_it:`Ha dichiarato la sua opinione.` },
  { rank:219, en:`begin`,     it:`iniziare`,                     ipa:`/bɪˈɡɪn/`,         ex_en:`Let's begin.`,                           ex_it:`Iniziamo.` },
  { rank:220, en:`got`,       it:`ottenuto / capito`,            ipa:`/ɡɒt/`,            ex_en:`I got your message.`,                     ex_it:`Ho ricevuto il tuo messaggio.` },

  { rank:221, en:`name`, it:`nome`, ipa:`/neɪm/`, ex_en:`What is your name?`, ex_it:`Come ti chiami?` },
  { rank:222, en:`different`, it:`diverso / differente`, ipa:`/ˈdɪfrənt/`, ex_en:`We all have different tastes.`, ex_it:`Abbiamo tutti gusti diversi.` },
  { rank:223, en:`kind`, it:`tipo / gentile`, ipa:`/kaɪnd/`, ex_en:`She is a very kind person.`, ex_it:`Lei è una persona molto gentile.` },
  { rank:224, en:`picture`, it:`immagine / foto`, ipa:`/ˈpɪktʃər/`, ex_en:`Send me a picture of your dog.`, ex_it:`Mandami una foto del tuo cane.` },
  { rank:225, en:`next`, it:`prossimo / vicino`, ipa:`/nɛkst/`, ex_en:`Turn right at the next corner.`, ex_it:`Gira a destra al prossimo angolo.` },
  { rank:226, en:`few`, it:`pochi / alcuni`, ipa:`/fjuː/`, ex_en:`I need a few more minutes.`, ex_it:`Ho bisogno di ancora qualche minuto.` },
  { rank:227, en:`together`, it:`insieme`, ipa:`/təˈɡɛðər/`, ex_en:`Let us work together on this.`, ex_it:`Lavoriamo insieme su questo.` },
  { rank:228, en:`learn`, it:`imparare`, ipa:`/lɜːrn/`, ex_en:`You can learn a lot from books.`, ex_it:`Puoi imparare molto dai libri.` },
  { rank:229, en:`food`, it:`cibo`, ipa:`/fuːd/`, ex_en:`This food is absolutely delicious.`, ex_it:`Questo cibo è assolutamente delizioso.` },
  { rank:230, en:`sun`, it:`sole`, ipa:`/sʌn/`, ex_en:`The sun is very strong today.`, ex_it:`Il sole è molto forte oggi.` },
  { rank:231, en:`four`, it:`quattro`, ipa:`/fɔːr/`, ex_en:`We need four chairs for dinner.`, ex_it:`Abbiamo bisogno di quattro sedie per cena.` },
  { rank:232, en:`eye`, it:`occhio`, ipa:`/aɪ/`, ex_en:`She has beautiful green eyes.`, ex_it:`Lei ha dei begli occhi verdi.` },
  { rank:233, en:`tree`, it:`albero`, ipa:`/triː/`, ex_en:`The tree in our garden is very old.`, ex_it:`L'albero nel nostro giardino è molto vecchio.` },
  { rank:234, en:`room`, it:`stanza / spazio`, ipa:`/ruːm/`, ex_en:`My room is clean and tidy.`, ex_it:`La mia stanza è pulita e ordinata.` },
  { rank:235, en:`white`, it:`bianco`, ipa:`/waɪt/`, ex_en:`She wore a beautiful white dress.`, ex_it:`Lei indossava un bel vestito bianco.` },
  { rank:236, en:`sea`, it:`mare`, ipa:`/siː/`, ex_en:`We spent the day at the sea.`, ex_it:`Abbiamo passato la giornata al mare.` },
  { rank:237, en:`become`, it:`diventare`, ipa:`/bɪˈkʌm/`, ex_en:`She wants to become a doctor.`, ex_it:`Lei vuole diventare una dottoressa.` },
  { rank:238, en:`water`, it:`acqua`, ipa:`/ˈwɔːtər/`, ex_en:`Drink more water every day.`, ex_it:`Bevi più acqua ogni giorno.` },
  { rank:239, en:`young`, it:`giovane`, ipa:`/jʌŋ/`, ex_en:`She looks young for her age.`, ex_it:`Lei sembra giovane per la sua età.` },
  { rank:240, en:`soon`, it:`presto / tra poco`, ipa:`/suːn/`, ex_en:`I will be there soon.`, ex_it:`Sarò lì a breve.` },
  { rank:241, en:`black`, it:`nero`, ipa:`/blæk/`, ex_en:`He drives a black car.`, ex_it:`Lui guida una macchina nera.` },
  { rank:242, en:`car`, it:`macchina / auto`, ipa:`/kɑːr/`, ex_en:`My car needs a repair.`, ex_it:`La mia macchina ha bisogno di una riparazione.` },
  { rank:243, en:`happen`, it:`succedere / accadere`, ipa:`/ˈhæpən/`, ex_en:`What happened to your phone?`, ex_it:`Cosa è successo al tuo telefono?` },
  { rank:244, en:`money`, it:`soldi / denaro`, ipa:`/ˈmʌni/`, ex_en:`I left my money at home.`, ex_it:`Ho lasciato i soldi a casa.` },
  { rank:245, en:`lot`, it:`molto (un sacco)`, ipa:`/lɒt/`, ex_en:`There are a lot of people here.`, ex_it:`Ci sono molte persone qui.` },
  { rank:246, en:`important`, it:`importante`, ipa:`/ɪmˈpɔːrtənt/`, ex_en:`Sleep is very important for health.`, ex_it:`Il sonno è molto importante per la salute.` },
  { rank:247, en:`month`, it:`mese`, ipa:`/mʌnθ/`, ex_en:`I see my family every month.`, ex_it:`Vedo la mia famiglia ogni mese.` },
  { rank:248, en:`maybe`, it:`forse`, ipa:`/ˈmeɪbi/`, ex_en:`Maybe we can meet tomorrow.`, ex_it:`Forse possiamo incontrarci domani.` },
  { rank:249, en:`write`, it:`scrivere`, ipa:`/raɪt/`, ex_en:`Write your name at the top.`, ex_it:`Scrivi il tuo nome in cima.` },
  { rank:250, en:`mother`, it:`madre / mamma`, ipa:`/ˈmʌðər/`, ex_en:`My mother cooks the best pasta.`, ex_it:`Mia madre cucina la pasta migliore.` },
  { rank:251, en:`eat`, it:`mangiare`, ipa:`/iːt/`, ex_en:`We eat dinner at seven.`, ex_it:`Ceniamo alle sette.` },
  { rank:252, en:`hair`, it:`capelli`, ipa:`/hɛr/`, ex_en:`She has very long hair.`, ex_it:`Lei ha i capelli molto lunghi.` },
  { rank:253, en:`watch`, it:`guardare / orologio`, ipa:`/wɒtʃ/`, ex_en:`I love to watch old movies.`, ex_it:`Adoro guardare i vecchi film.` },
  { rank:254, en:`cut`, it:`tagliare / taglio`, ipa:`/kʌt/`, ex_en:`Cut the bread into slices.`, ex_it:`Taglia il pane a fette.` },
  { rank:255, en:`cover`, it:`coprire / copertina`, ipa:`/ˈkʌvər/`, ex_en:`Cover the pot while it cooks.`, ex_it:`Copri la pentola mentre cuoce.` },
  { rank:256, en:`air`, it:`aria`, ipa:`/ɛr/`, ex_en:`The mountain air is so fresh.`, ex_it:`L'aria di montagna è così fresca.` },
  { rank:257, en:`carry`, it:`portare / trasportare`, ipa:`/ˈkæri/`, ex_en:`Can you carry this bag for me?`, ex_it:`Puoi portare questa borsa per me?` },
  { rank:258, en:`early`, it:`presto / in anticipo`, ipa:`/ˈɜːrli/`, ex_en:`She always arrives early.`, ex_it:`Lei arriva sempre in anticipo.` },
  { rank:259, en:`ground`, it:`terra / suolo`, ipa:`/ɡraʊnd/`, ex_en:`The ground is wet after the rain.`, ex_it:`Il suolo è bagnato dopo la pioggia.` },
  { rank:260, en:`plan`, it:`piano / pianificare`, ipa:`/plæn/`, ex_en:`We need a better plan.`, ex_it:`Abbiamo bisogno di un piano migliore.` },
  { rank:261, en:`easy`, it:`facile`, ipa:`/ˈiːzi/`, ex_en:`This exercise is not easy.`, ex_it:`Questo esercizio non è facile.` },
  { rank:262, en:`stand`, it:`stare in piedi / sopportare`, ipa:`/stænd/`, ex_en:`Stand up straight, please.`, ex_it:`Stai dritto, per favore.` },
  { rank:263, en:`behind`, it:`dietro`, ipa:`/bɪˈhaɪnd/`, ex_en:`The car is parked behind the building.`, ex_it:`La macchina è parcheggiata dietro l'edificio.` },
  { rank:264, en:`run`, it:`correre`, ipa:`/rʌn/`, ex_en:`She runs five kilometers every morning.`, ex_it:`Lei corre cinque chilometri ogni mattina.` },
  { rank:265, en:`hot`, it:`caldo / piccante`, ipa:`/hɒt/`, ex_en:`Be careful, the plate is very hot.`, ex_it:`Attenzione, il piatto è molto caldo.` },
  { rank:266, en:`plant`, it:`pianta / piantare`, ipa:`/plɑːnt/`, ex_en:`Water the plant every two days.`, ex_it:`Annaffia la pianta ogni due giorni.` },
  { rank:267, en:`love`, it:`amare / amore`, ipa:`/lʌv/`, ex_en:`I love spending time with my family.`, ex_it:`Adoro passare del tempo con la mia famiglia.` },
  { rank:268, en:`until`, it:`finché / fino a`, ipa:`/ʌnˈtɪl/`, ex_en:`Wait here until I come back.`, ex_it:`Aspetta qui finché non torno.` },
  { rank:269, en:`town`, it:`città / paese`, ipa:`/taʊn/`, ex_en:`This is a small but beautiful town.`, ex_it:`Questa è una città piccola ma bellissima.` },
  { rank:270, en:`line`, it:`linea / riga / fila`, ipa:`/laɪn/`, ex_en:`Wait in line, please.`, ex_it:`Aspetta in fila, per favore.` },

  { rank:271, en:`better`, it:`meglio / migliore`, ipa:`/ˈbɛtər/`, ex_en:`This plan is much better.`, ex_it:`Questo piano è molto meglio.` },
  { rank:272, en:`song`, it:`canzone`, ipa:`/sɒŋ/`, ex_en:`That is my favorite song.`, ex_it:`Quella è la mia canzone preferita.` },
  { rank:273, en:`above`, it:`sopra / al di sopra`, ipa:`/əˈbʌv/`, ex_en:`The answer is above the picture.`, ex_it:`La risposta è sopra la foto.` },
  { rank:274, en:`add`, it:`aggiungere`, ipa:`/æd/`, ex_en:`Add some salt to the pasta.`, ex_it:`Aggiungi un po di sale alla pasta.` },
  { rank:275, en:`type`, it:`tipo / digitare`, ipa:`/taɪp/`, ex_en:`What type of music do you like?`, ex_it:`Che tipo di musica ti piace?` },
  { rank:276, en:`form`, it:`modulo / forma`, ipa:`/fɔːrm/`, ex_en:`Please fill in this form.`, ex_it:`Per favore compila questo modulo.` },
  { rank:277, en:`field`, it:`campo / settore`, ipa:`/fiːld/`, ex_en:`He works in the field of medicine.`, ex_it:`Lui lavora nel campo della medicina.` },
  { rank:278, en:`land`, it:`terra / atterrare`, ipa:`/lænd/`, ex_en:`The plane will land in one hour.`, ex_it:`L'aereo atterrerà tra un'ora.` },
  { rank:279, en:`ago`, it:`fa (nel tempo)`, ipa:`/əˈɡoʊ/`, ex_en:`I met her two years ago.`, ex_it:`L'ho incontrata due anni fa.` },
  { rank:280, en:`miss`, it:`mancare / perdere`, ipa:`/mɪs/`, ex_en:`I miss my family so much.`, ex_it:`La mia famiglia mi manca tanto.` },
  { rank:281, en:`idea`, it:`idea`, ipa:`/aɪˈdɪə/`, ex_en:`That is a great idea.`, ex_it:`Quella è un'ottima idea.` },
  { rank:282, en:`speak`, it:`parlare`, ipa:`/spiːk/`, ex_en:`Do you speak English?`, ex_it:`Parli inglese?` },
  { rank:283, en:`ready`, it:`pronto / pronta`, ipa:`/ˈrɛdi/`, ex_en:`Dinner is ready.`, ex_it:`La cena è pronta.` },
  { rank:284, en:`five`, it:`cinque`, ipa:`/faɪv/`, ex_en:`I wake up at five every morning.`, ex_it:`Mi sveglio alle cinque ogni mattina.` },
  { rank:285, en:`true`, it:`vero`, ipa:`/truː/`, ex_en:`Is that story true?`, ex_it:`Quella storia è vera?` },
  { rank:286, en:`away`, it:`via / lontano`, ipa:`/əˈweɪ/`, ex_en:`She moved away last year.`, ex_it:`Lei si è trasferita l'anno scorso.` },
  { rank:287, en:`either`, it:`o ... o / neanche`, ipa:`/ˈiːðər/`, ex_en:`Take either one. Both are good.`, ex_it:`Prendi uno dei due. Sono entrambi buoni.` },
  { rank:288, en:`problem`, it:`problema`, ipa:`/ˈprɒbləm/`, ex_en:`No problem. I can help.`, ex_it:`Nessun problema. Posso aiutare.` },
  { rank:289, en:`morning`, it:`mattina`, ipa:`/ˈmɔːrnɪŋ/`, ex_en:`Good morning. How are you?`, ex_it:`Buongiorno. Come stai?` },
  { rank:290, en:`third`, it:`terzo`, ipa:`/θɜːrd/`, ex_en:`This is my third coffee today.`, ex_it:`Questo è il mio terzo caffè oggi.` },
  { rank:291, en:`understand`, it:`capire`, ipa:`/ˌʌndərˈstænd/`, ex_en:`I do not understand this word.`, ex_it:`Non capisco questa parola.` },
  { rank:292, en:`though`, it:`sebbene / però`, ipa:`/ðoʊ/`, ex_en:`I like it, though it is expensive.`, ex_it:`Mi piace, però è costoso.` },
  { rank:293, en:`act`, it:`agire / atto`, ipa:`/ækt/`, ex_en:`We need to act fast.`, ex_it:`Dobbiamo agire in fretta.` },
  { rank:294, en:`second`, it:`secondo`, ipa:`/ˈsɛkənd/`, ex_en:`Wait just a second.`, ex_it:`Aspetta solo un secondo.` },
  { rank:295, en:`later`, it:`dopo / più tardi`, ipa:`/ˈleɪtər/`, ex_en:`See you later.`, ex_it:`A più tardi.` },
  { rank:296, en:`during`, it:`durante`, ipa:`/ˈdjʊərɪŋ/`, ex_en:`She slept during the movie.`, ex_it:`Ha dormito durante il film.` },
  { rank:297, en:`without`, it:`senza`, ipa:`/wɪˈðaʊt/`, ex_en:`I cannot sleep without music.`, ex_it:`Non riesco a dormire senza musica.` },
  { rank:298, en:`drive`, it:`guidare`, ipa:`/draɪv/`, ex_en:`I drive to work every day.`, ex_it:`Vado al lavoro in macchina ogni giorno.` },
  { rank:299, en:`short`, it:`corto / basso`, ipa:`/ʃɔːrt/`, ex_en:`The movie was short but good.`, ex_it:`Il film era corto ma bello.` },
  { rank:300, en:`free`, it:`libero / gratuito`, ipa:`/friː/`, ex_en:`Are you free this evening?`, ex_it:`Sei libero stasera?` },
  { rank:301, en:`exercise`, it:`esercizio / fare esercizio`, ipa:`/ˈɛksərsaɪz/`, ex_en:`Exercise is good for the mind too.`, ex_it:`L'esercizio fa bene anche alla mente.` },
  { rank:302, en:`clear`, it:`chiaro / limpido`, ipa:`/klɪr/`, ex_en:`The sky is very clear today.`, ex_it:`Il cielo è molto limpido oggi.` },
  { rank:303, en:`table`, it:`tavolo`, ipa:`/ˈteɪbəl/`, ex_en:`Set the table for dinner.`, ex_it:`Apparecchia la tavola per cena.` },
  { rank:304, en:`strong`, it:`forte`, ipa:`/strɒŋ/`, ex_en:`She has a very strong will.`, ex_it:`Lei ha una volontà molto forte.` },
  { rank:305, en:`cost`, it:`costare / costo`, ipa:`/kɒst/`, ex_en:`How much does this cost?`, ex_it:`Quanto costa questo?` },
  { rank:306, en:`season`, it:`stagione`, ipa:`/ˈsiːzən/`, ex_en:`Autumn is my favorite season.`, ex_it:`L'autunno è la mia stagione preferita.` },
  { rank:307, en:`spring`, it:`primavera / saltare`, ipa:`/sprɪŋ/`, ex_en:`The flowers bloom in spring.`, ex_it:`I fiori sbocciano in primavera.` },
  { rank:308, en:`laugh`, it:`ridere / risata`, ipa:`/læf/`, ex_en:`He always makes me laugh.`, ex_it:`Lui mi fa sempre ridere.` },
  { rank:309, en:`send`, it:`inviare / mandare`, ipa:`/sɛnd/`, ex_en:`Send me the address.`, ex_it:`Mandami l'indirizzo.` },
  { rank:310, en:`yet`, it:`ancora / già`, ipa:`/jɛt/`, ex_en:`Has she arrived yet?`, ex_it:`È già arrivata?` },
  { rank:311, en:`window`, it:`finestra`, ipa:`/ˈwɪndoʊ/`, ex_en:`Open the window, please.`, ex_it:`Apri la finestra, per favore.` },
  { rank:312, en:`blue`, it:`blu / azzurro`, ipa:`/bluː/`, ex_en:`The sky is bright blue today.`, ex_it:`Il cielo è di un bel blu oggi.` },
  { rank:313, en:`offer`, it:`offrire / offerta`, ipa:`/ˈɒfər/`, ex_en:`They offered me a good deal.`, ex_it:`Mi hanno offerto un buon affare.` },
  { rank:314, en:`able`, it:`capace / in grado`, ipa:`/ˈeɪbəl/`, ex_en:`Are you able to come tonight?`, ex_it:`Riesci a venire stasera?` },
  { rank:315, en:`quite`, it:`abbastanza / piuttosto`, ipa:`/kwaɪt/`, ex_en:`The film was quite good.`, ex_it:`Il film era piuttosto buono.` },
  { rank:316, en:`certain`, it:`certo / sicuro`, ipa:`/ˈsɜːrtən/`, ex_en:`Are you certain about that?`, ex_it:`Sei sicuro di quello?` },
  { rank:317, en:`street`, it:`strada / via`, ipa:`/striːt/`, ex_en:`I live on a quiet street.`, ex_it:`Vivo in una strada tranquilla.` },
  { rank:318, en:`less`, it:`meno`, ipa:`/lɛs/`, ex_en:`Try to eat less sugar.`, ex_it:`Cerca di mangiare meno zucchero.` },
  { rank:319, en:`inside`, it:`dentro`, ipa:`/ɪnˈsaɪd/`, ex_en:`Come inside. It is cold.`, ex_it:`Entra dentro. Fa freddo.` },
  { rank:320, en:`red`, it:`rosso`, ipa:`/rɛd/`, ex_en:`She wore a red jacket.`, ex_it:`Lei indossava una giacca rossa.` },
  { rank:321, en:`simple`, it:`semplice`, ipa:`/ˈsɪmpəl/`, ex_en:`Keep it simple.`, ex_it:`Tienilo semplice.` },
  { rank:322, en:`matter`, it:`importare / questione`, ipa:`/ˈmætər/`, ex_en:`It does not matter.`, ex_it:`Non importa.` },
  { rank:323, en:`pay`, it:`pagare`, ipa:`/peɪ/`, ex_en:`Can I pay by card?`, ex_it:`Posso pagare con la carta?` },
  { rank:324, en:`piece`, it:`pezzo / fetta`, ipa:`/piːs/`, ex_en:`Can I have a piece of cake?`, ex_it:`Posso avere un pezzo di torta?` },
  { rank:325, en:`past`, it:`passato / oltre`, ipa:`/pɑːst/`, ex_en:`She ran past me without stopping.`, ex_it:`Mi è corsa accanto senza fermarsi.` },
  { rank:326, en:`age`, it:`età`, ipa:`/eɪdʒ/`, ex_en:`What is your age?`, ex_it:`Quanti anni hai?` },
  { rank:327, en:`least`, it:`almeno / minimo`, ipa:`/liːst/`, ex_en:`At least try it once.`, ex_it:`Almeno provalo una volta.` },
  { rank:328, en:`power`, it:`potere / energia`, ipa:`/ˈpaʊər/`, ex_en:`Knowledge is power.`, ex_it:`La conoscenza è potere.` },
  { rank:329, en:`actually`, it:`in realtà / davvero`, ipa:`/ˈæktʃuəli/`, ex_en:`I actually like this a lot.`, ex_it:`In realtà mi piace molto questo.` },
  { rank:330, en:`interest`, it:`interesse`, ipa:`/ˈɪntrəst/`, ex_en:`She has a great interest in art.`, ex_it:`Lei ha un grande interesse per l'arte.` },
  { rank:331, en:`almost`, it:`quasi`, ipa:`/ˈɔːlmoʊst/`, ex_en:`Dinner is almost ready.`, ex_it:`La cena è quasi pronta.` },
  { rank:332, en:`arm`, it:`braccio`, ipa:`/ɑːrm/`, ex_en:`She broke her arm last winter.`, ex_it:`Si è rotta il braccio l'inverno scorso.` },
  { rank:333, en:`letter`, it:`lettera`, ipa:`/ˈlɛtər/`, ex_en:`I got a letter in the mail today.`, ex_it:`Ho ricevuto una lettera per posta oggi.` },
  { rank:334, en:`finally`, it:`finalmente`, ipa:`/ˈfaɪnəli/`, ex_en:`We finally arrived.`, ex_it:`Siamo finalmente arrivati.` },
  { rank:335, en:`although`, it:`sebbene / anche se`, ipa:`/ɔːlˈðoʊ/`, ex_en:`I went out although it was raining.`, ex_it:`Sono uscito anche se pioveva.` },
  { rank:336, en:`perhaps`, it:`forse`, ipa:`/pərˈhæps/`, ex_en:`Perhaps we should wait.`, ex_it:`Forse dovremmo aspettare.` },
  { rank:337, en:`lose`, it:`perdere`, ipa:`/luːz/`, ex_en:`I hate to lose.`, ex_it:`Odio perdere.` },
  { rank:338, en:`finish`, it:`finire`, ipa:`/ˈfɪnɪʃ/`, ex_en:`Finish your food before dessert.`, ex_it:`Finisci il cibo prima del dolce.` },
  { rank:339, en:`green`, it:`verde`, ipa:`/ɡriːn/`, ex_en:`The park is very green in spring.`, ex_it:`Il parco è molto verde in primavera.` },
  { rank:340, en:`across`, it:`attraverso / di fronte`, ipa:`/əˈkrɒs/`, ex_en:`The shop is across the street.`, ex_it:`Il negozio è dall'altra parte della strada.` },
  { rank:341, en:`complete`, it:`completare / completo`, ipa:`/kəmˈpliːt/`, ex_en:`She completed the course in one year.`, ex_it:`Ha completato il corso in un anno.` },
  { rank:342, en:`himself`, it:`lui stesso / se stesso`, ipa:`/hɪmˈsɛlf/`, ex_en:`He fixed the car himself.`, ex_it:`Ha riparato la macchina da solo.` },
  { rank:343, en:`spend`, it:`spendere / trascorrere`, ipa:`/spɛnd/`, ex_en:`I like to spend time outdoors.`, ex_it:`Mi piace trascorrere del tempo all'aria aperta.` },
  { rank:344, en:`evening`, it:`sera`, ipa:`/ˈiːvnɪŋ/`, ex_en:`Good evening, everyone.`, ex_it:`Buona sera a tutti.` },
  { rank:345, en:`wait`, it:`aspettare`, ipa:`/weɪt/`, ex_en:`Wait here. I will be right back.`, ex_it:`Aspetta qui. Torno subito.` },
  { rank:346, en:`toward`, it:`verso`, ipa:`/tɔːrd/`, ex_en:`She walked toward the exit.`, ex_it:`Lei camminava verso l'uscita.` },
  { rank:347, en:`total`, it:`totale`, ipa:`/ˈtoʊtəl/`, ex_en:`What is the total price?`, ex_it:`Qual è il prezzo totale?` },
  { rank:348, en:`choose`, it:`scegliere`, ipa:`/tʃuːz/`, ex_en:`Choose the option that works for you.`, ex_it:`Scegli l'opzione che funziona per te.` },
  { rank:349, en:`language`, it:`lingua / linguaggio`, ipa:`/ˈlæŋɡwɪdʒ/`, ex_en:`English is a global language.`, ex_it:`L'inglese è una lingua globale.` },
  { rank:350, en:`remember`, it:`ricordare`, ipa:`/rɪˈmɛmbər/`, ex_en:`Do you remember her name?`, ex_it:`Ricordi il suo nome?` },

  { rank:351, en:`light`, it:`luce / leggero`, ipa:`/laɪt/`, ex_en:`Turn on the light.`, ex_it:`Accendi la luce.` },
  { rank:352, en:`voice`, it:`voce`, ipa:`/vɔɪs/`, ex_en:`She has a beautiful voice.`, ex_it:`Lei ha una bella voce.` },
  { rank:353, en:`heart`, it:`cuore`, ipa:`/hɑːrt/`, ex_en:`My heart is racing.`, ex_it:`Il mio cuore sta battendo forte.` },
  { rank:354, en:`happy`, it:`felice`, ipa:`/ˈhæpi/`, ex_en:`I am very happy today.`, ex_it:`Sono molto felice oggi.` },
  { rank:355, en:`child`, it:`bambino / figlio`, ipa:`/tʃaɪld/`, ex_en:`Every child learns differently.`, ex_it:`Ogni bambino impara in modo diverso.` },
  { rank:356, en:`six`, it:`sei`, ipa:`/sɪks/`, ex_en:`I have six cousins.`, ex_it:`Ho sei cugini.` },
  { rank:357, en:`cold`, it:`freddo`, ipa:`/koʊld/`, ex_en:`It is very cold today.`, ex_it:`Fa molto freddo oggi.` },
  { rank:358, en:`floor`, it:`pavimento / piano`, ipa:`/flɔːr/`, ex_en:`The floor is slippery.`, ex_it:`Il pavimento è scivoloso.` },
  { rank:359, en:`glad`, it:`contento / lieto`, ipa:`/ɡlæd/`, ex_en:`I am glad you are here.`, ex_it:`Sono contento che tu sia qui.` },
  { rank:360, en:`phone`, it:`telefono`, ipa:`/foʊn/`, ex_en:`My phone is dead.`, ex_it:`Il mio telefono è scarico.` },
  { rank:361, en:`rain`, it:`pioggia / piovere`, ipa:`/reɪn/`, ex_en:`It will rain tomorrow.`, ex_it:`Domani pioverà.` },
  { rank:362, en:`minute`, it:`minuto`, ipa:`/ˈmɪnɪt/`, ex_en:`Wait one minute.`, ex_it:`Aspetta un minuto.` },
  { rank:363, en:`hour`, it:`ora`, ipa:`/aʊər/`, ex_en:`I will be there in one hour.`, ex_it:`Sarò lì tra un'ora.` },
  { rank:364, en:`beautiful`, it:`bello / bellissimo`, ipa:`/ˈbjuːtɪfəl/`, ex_en:`What a beautiful day.`, ex_it:`Che bella giornata.` },
  { rank:365, en:`job`, it:`lavoro / impiego`, ipa:`/dʒɒb/`, ex_en:`She got a new job.`, ex_it:`Lei ha trovato un nuovo lavoro.` },
  { rank:366, en:`wife`, it:`moglie`, ipa:`/waɪf/`, ex_en:`His wife is a doctor.`, ex_it:`Sua moglie è una dottoressa.` },
  { rank:367, en:`husband`, it:`marito`, ipa:`/ˈhʌzbənd/`, ex_en:`Her husband cooks every night.`, ex_it:`Suo marito cucina ogni sera.` },
  { rank:368, en:`week`, it:`settimana`, ipa:`/wiːk/`, ex_en:`I go to the gym twice a week.`, ex_it:`Vado in palestra due volte a settimana.` },
  { rank:369, en:`friend`, it:`amico / amica`, ipa:`/frɛnd/`, ex_en:`She is my best friend.`, ex_it:`Lei è la mia migliore amica.` },
  { rank:370, en:`possible`, it:`possibile`, ipa:`/ˈpɒsɪbəl/`, ex_en:`Is it possible to change it?`, ex_it:`È possibile cambiarlo?` },
  { rank:371, en:`care`, it:`cura / prendersi cura`, ipa:`/kɛr/`, ex_en:`Take care of yourself.`, ex_it:`Prenditi cura di te.` },
  { rank:372, en:`bank`, it:`banca / riva`, ipa:`/bæŋk/`, ex_en:`The bank closes at five.`, ex_it:`La banca chiude alle cinque.` },
  { rank:373, en:`class`, it:`classe / lezione`, ipa:`/klɑːs/`, ex_en:`Class starts at nine.`, ex_it:`La lezione inizia alle nove.` },
  { rank:374, en:`grow`, it:`crescere`, ipa:`/ɡroʊ/`, ex_en:`Children grow so fast.`, ex_it:`I bambini crescono così in fretta.` },
  { rank:375, en:`dark`, it:`buio / scuro`, ipa:`/dɑːrk/`, ex_en:`It gets dark early in winter.`, ex_it:`Si fa buio presto in inverno.` },
  { rank:376, en:`road`, it:`strada / via`, ipa:`/roʊd/`, ex_en:`The road is closed today.`, ex_it:`La strada è chiusa oggi.` },
  { rank:377, en:`list`, it:`lista / elenco`, ipa:`/lɪst/`, ex_en:`Add it to the list.`, ex_it:`Aggiungilo alla lista.` },
  { rank:378, en:`result`, it:`risultato`, ipa:`/rɪˈzʌlt/`, ex_en:`The result was a surprise.`, ex_it:`Il risultato è stata una sorpresa.` },
  { rank:379, en:`order`, it:`ordine / ordinare`, ipa:`/ˈɔːrdər/`, ex_en:`I would like to order now.`, ex_it:`Vorrei ordinare adesso.` },
  { rank:380, en:`return`, it:`tornare / restituire`, ipa:`/rɪˈtɜːrn/`, ex_en:`I will return soon.`, ex_it:`Tornerò presto.` },
  { rank:381, en:`describe`, it:`descrivere`, ipa:`/dɪˈskraɪb/`, ex_en:`Describe what you see.`, ex_it:`Descrivi quello che vedi.` },
  { rank:382, en:`whole`, it:`intero / tutto`, ipa:`/hoʊl/`, ex_en:`She ate the whole pizza.`, ex_it:`Ha mangiato tutta la pizza.` },
  { rank:383, en:`however`, it:`però / tuttavia`, ipa:`/haʊˈɛvər/`, ex_en:`I like it. However it is pricey.`, ex_it:`Mi piace. Però è caro.` },
  { rank:384, en:`low`, it:`basso`, ipa:`/loʊ/`, ex_en:`The price is very low.`, ex_it:`Il prezzo è molto basso.` },
  { rank:385, en:`near`, it:`vicino`, ipa:`/nɪr/`, ex_en:`The station is near here.`, ex_it:`La stazione è vicino a qui.` },
  { rank:386, en:`news`, it:`notizie`, ipa:`/njuːz/`, ex_en:`Have you seen the news today?`, ex_it:`Hai visto le notizie oggi?` },
  { rank:387, en:`area`, it:`zona / area`, ipa:`/ˈɛriə/`, ex_en:`This is a quiet area.`, ex_it:`Questa è una zona tranquilla.` },
  { rank:388, en:`enjoy`, it:`godersi / apprezzare`, ipa:`/ɪnˈdʒɔɪ/`, ex_en:`Enjoy your meal.`, ex_it:`Buon appetito.` },
  { rank:389, en:`born`, it:`nato`, ipa:`/bɔːrn/`, ex_en:`She was born in Rome.`, ex_it:`È nata a Roma.` },
  { rank:390, en:`dog`, it:`cane`, ipa:`/dɒɡ/`, ex_en:`My dog loves long walks.`, ex_it:`Il mio cane adora le lunghe passeggiate.` },
  { rank:391, en:`mind`, it:`mente / importare`, ipa:`/maɪnd/`, ex_en:`Do you mind if I sit here?`, ex_it:`Ti dispiace se mi siedo qui?` },
  { rank:392, en:`question`, it:`domanda`, ipa:`/ˈkwɛstʃən/`, ex_en:`I have a question.`, ex_it:`Ho una domanda.` },
  { rank:393, en:`against`, it:`contro`, ipa:`/əˈɡɛnst/`, ex_en:`Are you for or against it?`, ex_it:`Sei a favore o contro?` },
  { rank:394, en:`late`, it:`tardi / in ritardo`, ipa:`/leɪt/`, ex_en:`Sorry I am late.`, ex_it:`Scusa, sono in ritardo.` },
  { rank:395, en:`sure`, it:`sicuro / certo`, ipa:`/ʃʊr/`, ex_en:`Are you sure about that?`, ex_it:`Sei sicuro di quello?` },
  { rank:396, en:`program`, it:`programma`, ipa:`/ˈproʊɡræm/`, ex_en:`The program starts at eight.`, ex_it:`Il programma inizia alle otto.` },
  { rank:397, en:`whether`, it:`se (alternativa)`, ipa:`/ˈwɛðər/`, ex_en:`I do not know whether to go.`, ex_it:`Non so se andare.` },
  { rank:398, en:`front`, it:`davanti / fronte`, ipa:`/frʌnt/`, ex_en:`Wait in front of the building.`, ex_it:`Aspetta davanti all'edificio.` },
  { rank:399, en:`sorry`, it:`dispiaciuto / scusa`, ipa:`/ˈsɒri/`, ex_en:`I am sorry for being late.`, ex_it:`Mi dispiace per il ritardo.` },
  { rank:400, en:`difference`, it:`differenza`, ipa:`/ˈdɪfrəns/`, ex_en:`What is the difference?`, ex_it:`Qual è la differenza?` },

  { rank:401, en:`among`, it:`tra / fra (molti)`, ipa:`/əˈmʌŋ/`, ex_en:`He felt at home among friends.`, ex_it:`Si sentiva a casa tra gli amici.` },
  { rank:402, en:`office`, it:`ufficio`, ipa:`/ˈɒfɪs/`, ex_en:`She works in a big office.`, ex_it:`Lei lavora in un grande ufficio.` },
  { rank:403, en:`receive`, it:`ricevere`, ipa:`/rɪˈsiːv/`, ex_en:`Did you receive my message?`, ex_it:`Hai ricevuto il mio messaggio?` },
  { rank:404, en:`price`, it:`prezzo`, ipa:`/praɪs/`, ex_en:`The price is too high.`, ex_it:`Il prezzo è troppo alto.` },
  { rank:405, en:`decade`, it:`decennio`, ipa:`/ˈdɛkeɪd/`, ex_en:`A lot changed in a decade.`, ex_it:`Molto è cambiato in un decennio.` },
  { rank:406, en:`build`, it:`costruire`, ipa:`/bɪld/`, ex_en:`They are building a new school.`, ex_it:`Stanno costruendo una nuova scuola.` },
  { rank:407, en:`explain`, it:`spiegare`, ipa:`/ɪkˈspleɪn/`, ex_en:`Can you explain this to me?`, ex_it:`Puoi spiegarmelo?` },
  { rank:408, en:`hotel`, it:`albergo / hotel`, ipa:`/hoʊˈtɛl/`, ex_en:`We stayed at a lovely hotel.`, ex_it:`Abbiamo soggiornato in un bell'albergo.` },
  { rank:409, en:`tired`, it:`stanco`, ipa:`/ˈtaɪərd/`, ex_en:`I am very tired today.`, ex_it:`Sono molto stanco oggi.` },
  { rank:410, en:`seven`, it:`sette`, ipa:`/ˈsɛvən/`, ex_en:`Dinner is at seven.`, ex_it:`La cena è alle sette.` },
  { rank:411, en:`sit`, it:`sedersi`, ipa:`/sɪt/`, ex_en:`Please sit down.`, ex_it:`Per favore siediti.` },
  { rank:412, en:`continue`, it:`continuare`, ipa:`/kənˈtɪnjuː/`, ex_en:`Please continue.`, ex_it:`Per favore continua.` },
  { rank:413, en:`special`, it:`speciale`, ipa:`/ˈspɛʃəl/`, ex_en:`Today is a special day.`, ex_it:`Oggi è una giornata speciale.` },
  { rank:414, en:`agree`, it:`essere d'accordo`, ipa:`/əˈɡriː/`, ex_en:`I agree with you.`, ex_it:`Sono d'accordo con te.` },
  { rank:415, en:`rest`, it:`riposare / resto`, ipa:`/rɛst/`, ex_en:`You need to rest.`, ex_it:`Hai bisogno di riposare.` },
  { rank:416, en:`huge`, it:`enorme`, ipa:`/hjuːdʒ/`, ex_en:`The stadium is huge.`, ex_it:`Lo stadio è enorme.` },
  { rank:417, en:`personal`, it:`personale`, ipa:`/ˈpɜːrsənəl/`, ex_en:`It is a personal matter.`, ex_it:`È una questione personale.` },
  { rank:418, en:`meet`, it:`incontrare / conoscere`, ipa:`/miːt/`, ex_en:`I will meet you there.`, ex_it:`Ti incontro lì.` },
  { rank:419, en:`train`, it:`treno / allenarsi`, ipa:`/treɪn/`, ex_en:`The train leaves at noon.`, ex_it:`Il treno parte a mezzogiorno.` },
  { rank:420, en:`thousand`, it:`mille`, ipa:`/ˈθaʊzənd/`, ex_en:`A thousand people were there.`, ex_it:`C'erano mille persone.` },
  { rank:421, en:`reach`, it:`raggiungere`, ipa:`/riːtʃ/`, ex_en:`We reached the top.`, ex_it:`Abbiamo raggiunto la cima.` },
  { rank:422, en:`suggest`, it:`suggerire`, ipa:`/səˈdʒɛst/`, ex_en:`Can you suggest a good place?`, ex_it:`Puoi suggerire un buon posto?` },
  { rank:423, en:`herself`, it:`lei stessa / da sola`, ipa:`/hɜːrˈsɛlf/`, ex_en:`She painted the room herself.`, ex_it:`Ha dipinto la stanza da sola.` },
  { rank:424, en:`already`, it:`già`, ipa:`/ɔːlˈrɛdi/`, ex_en:`I already ate.`, ex_it:`Ho già mangiato.` },
  { rank:425, en:`below`, it:`sotto / al di sotto`, ipa:`/bɪˈloʊ/`, ex_en:`The answer is below.`, ex_it:`La risposta è qui sotto.` },
  { rank:426, en:`term`, it:`termine / periodo`, ipa:`/tɜːrm/`, ex_en:`What does this term mean?`, ex_it:`Cosa significa questo termine?` },
  { rank:427, en:`careful`, it:`attento / prudente`, ipa:`/ˈkɛrfəl/`, ex_en:`Be careful on the stairs.`, ex_it:`Stai attento sulle scale.` },
  { rank:428, en:`support`, it:`supporto / sostenere`, ipa:`/səˈpɔːrt/`, ex_en:`Thank you for your support.`, ex_it:`Grazie per il tuo supporto.` },
  { rank:429, en:`half`, it:`metà`, ipa:`/hɑːf/`, ex_en:`Give me half.`, ex_it:`Dammi la metà.` },
  { rank:430, en:`paper`, it:`carta / giornale`, ipa:`/ˈpeɪpər/`, ex_en:`Write it on paper.`, ex_it:`Scrivilo su carta.` },
  { rank:431, en:`wrong`, it:`sbagliato / torto`, ipa:`/rɒŋ/`, ex_en:`Something is wrong.`, ex_it:`Qualcosa non va.` },
  { rank:432, en:`airport`, it:`aeroporto`, ipa:`/ˈɛrpɔːrt/`, ex_en:`The airport is very busy today.`, ex_it:`L'aeroporto è molto affollato oggi.` },
  { rank:433, en:`feeling`, it:`sensazione / sentimento`, ipa:`/ˈfiːlɪŋ/`, ex_en:`I have a strange feeling.`, ex_it:`Ho una strana sensazione.` },
  { rank:434, en:`north`, it:`nord`, ipa:`/nɔːrθ/`, ex_en:`They drove north for three hours.`, ex_it:`Hanno guidato verso nord per tre ore.` },
  { rank:435, en:`south`, it:`sud`, ipa:`/saʊθ/`, ex_en:`The hotel is in the south.`, ex_it:`L'albergo è nel sud.` },
  { rank:436, en:`east`, it:`est`, ipa:`/iːst/`, ex_en:`The sun rises in the east.`, ex_it:`Il sole sorge a est.` },
  { rank:437, en:`west`, it:`ovest`, ipa:`/wɛst/`, ex_en:`They moved to the west coast.`, ex_it:`Si sono trasferiti sulla costa ovest.` },
  { rank:438, en:`catch`, it:`afferrare / prendere`, ipa:`/kætʃ/`, ex_en:`Catch the ball.`, ex_it:`Afferra la palla.` },
  { rank:439, en:`practice`, it:`pratica / praticare`, ipa:`/ˈpræktɪs/`, ex_en:`Practice makes perfect.`, ex_it:`La pratica rende perfetti.` },
  { rank:440, en:`space`, it:`spazio`, ipa:`/speɪs/`, ex_en:`There is no space in the bag.`, ex_it:`Non c'è spazio nella borsa.` },
  { rank:441, en:`save`, it:`salvare / risparmiare`, ipa:`/seɪv/`, ex_en:`Save your work often.`, ex_it:`Salva spesso il tuo lavoro.` },
  { rank:442, en:`fast`, it:`veloce / velocemente`, ipa:`/fɑːst/`, ex_en:`She runs very fast.`, ex_it:`Lei corre molto veloce.` },
  { rank:443, en:`wall`, it:`muro / parete`, ipa:`/wɔːl/`, ex_en:`Hang it on the wall.`, ex_it:`Appendilo al muro.` },
  { rank:444, en:`imagine`, it:`immaginare`, ipa:`/ɪˈmædʒɪn/`, ex_en:`Imagine a better world.`, ex_it:`Immagina un mondo migliore.` },
  { rank:445, en:`serious`, it:`serio / grave`, ipa:`/ˈsɪəriəs/`, ex_en:`This is a serious problem.`, ex_it:`Questo è un problema serio.` },
  { rank:446, en:`instead`, it:`invece`, ipa:`/ɪnˈstɛd/`, ex_en:`Have tea instead of coffee.`, ex_it:`Prendi il tè invece del caffè.` },
  { rank:447, en:`perfect`, it:`perfetto`, ipa:`/ˈpɜːrfɪkt/`, ex_en:`The timing was perfect.`, ex_it:`Il momento era perfetto.` },
  { rank:448, en:`normal`, it:`normale`, ipa:`/ˈnɔːrməl/`, ex_en:`It is normal to feel nervous.`, ex_it:`È normale sentirsi nervosi.` },
  { rank:449, en:`step`, it:`passo / gradino`, ipa:`/stɛp/`, ex_en:`Take it one step at a time.`, ex_it:`Fallo un passo alla volta.` },
  { rank:450, en:`check`, it:`controllare / assegno`, ipa:`/tʃɛk/`, ex_en:`Check your email.`, ex_it:`Controlla la tua email.` },

  { rank:451, en:`call`, it:`chiamare`, ipa:`/kɔːl/`, ex_en:`Call me when you arrive.`, ex_it:`Chiamami quando arrivi.` },
  { rank:452, en:`eight`, it:`otto`, ipa:`/eɪt/`, ex_en:`The meeting is at eight.`, ex_it:`La riunione è alle otto.` },
  { rank:453, en:`ten`, it:`dieci`, ipa:`/tɛn/`, ex_en:`I will be back in ten minutes.`, ex_it:`Torno tra dieci minuti.` },
  { rank:454, en:`hundred`, it:`cento`, ipa:`/ˈhʌndrəd/`, ex_en:`A hundred people came.`, ex_it:`Sono venute cento persone.` },
  { rank:455, en:`million`, it:`milione`, ipa:`/ˈmɪljən/`, ex_en:`One million people live here.`, ex_it:`Un milione di persone vive qui.` },
  { rank:456, en:`win`, it:`vincere`, ipa:`/wɪn/`, ex_en:`We won the game.`, ex_it:`Abbiamo vinto la partita.` },
  { rank:457, en:`nation`, it:`nazione`, ipa:`/ˈneɪʃən/`, ex_en:`The whole nation watched.`, ex_it:`Tutta la nazione guardava.` },
  { rank:458, en:`include`, it:`includere`, ipa:`/ɪnˈkluːd/`, ex_en:`Does the price include breakfast?`, ex_it:`Il prezzo include la colazione?` },
  { rank:459, en:`control`, it:`controllare / controllo`, ipa:`/kənˈtroʊl/`, ex_en:`Keep your emotions under control.`, ex_it:`Tieni le emozioni sotto controllo.` },
  { rank:460, en:`exactly`, it:`esattamente`, ipa:`/ɪɡˈzæktli/`, ex_en:`That is exactly right.`, ex_it:`È esattamente giusto.` },
  { rank:461, en:`consider`, it:`considerare`, ipa:`/kənˈsɪdər/`, ex_en:`Consider all your options.`, ex_it:`Considera tutte le tue opzioni.` },
  { rank:462, en:`appear`, it:`sembrare / apparire`, ipa:`/əˈpɪr/`, ex_en:`She appears very confident.`, ex_it:`Lei sembra molto sicura di sé.` },
  { rank:463, en:`buy`, it:`comprare`, ipa:`/baɪ/`, ex_en:`I need to buy some milk.`, ex_it:`Devo comprare del latte.` },
  { rank:464, en:`moment`, it:`momento`, ipa:`/ˈmoʊmənt/`, ex_en:`Wait a moment, please.`, ex_it:`Aspetta un momento, per favore.` },
  { rank:465, en:`allow`, it:`permettere / consentire`, ipa:`/əˈlaʊ/`, ex_en:`Smoking is not allowed here.`, ex_it:`Fumare non è consentito qui.` },
  { rank:466, en:`course`, it:`corso / certo`, ipa:`/kɔːrs/`, ex_en:`Of course you can come.`, ex_it:`Certo che puoi venire.` },
  { rank:467, en:`report`, it:`rapporto / riferire`, ipa:`/rɪˈpɔːrt/`, ex_en:`She wrote a short report.`, ex_it:`Ha scritto un breve rapporto.` },
  { rank:468, en:`require`, it:`richiedere`, ipa:`/rɪˈkwaɪər/`, ex_en:`This job requires patience.`, ex_it:`Questo lavoro richiede pazienza.` },
  { rank:469, en:`manage`, it:`gestire / riuscire`, ipa:`/ˈmænɪdʒ/`, ex_en:`Did you manage to find it?`, ex_it:`Sei riuscito a trovarlo?` },
  { rank:470, en:`community`, it:`comunità`, ipa:`/kəˈmjuːnɪti/`, ex_en:`She is active in her community.`, ex_it:`È attiva nella sua comunità.` },
  { rank:471, en:`situation`, it:`situazione`, ipa:`/ˌsɪtʃuˈeɪʃən/`, ex_en:`It is a difficult situation.`, ex_it:`È una situazione difficile.` },
  { rank:472, en:`doctor`, it:`medico / dottore`, ipa:`/ˈdɒktər/`, ex_en:`You should see a doctor.`, ex_it:`Dovresti vedere un medico.` },
  { rank:473, en:`break`, it:`pausa / rompere`, ipa:`/breɪk/`, ex_en:`Let us take a short break.`, ex_it:`Facciamo una breve pausa.` },
  { rank:474, en:`share`, it:`condividere`, ipa:`/ʃɛr/`, ex_en:`Share your ideas with us.`, ex_it:`Condividi le tue idee con noi.` },
  { rank:475, en:`difficult`, it:`difficile`, ipa:`/ˈdɪfɪkəlt/`, ex_en:`This exercise is very difficult.`, ex_it:`Questo esercizio è molto difficile.` },
  { rank:476, en:`sense`, it:`senso`, ipa:`/sɛns/`, ex_en:`That makes no sense.`, ex_it:`Non ha senso.` },
  { rank:477, en:`themselves`, it:`loro stessi`, ipa:`/ðəmˈsɛlvz/`, ex_en:`They did it all themselves.`, ex_it:`Lo hanno fatto tutto da soli.` },
  { rank:478, en:`experience`, it:`esperienza`, ipa:`/ɪkˈspɪəriəns/`, ex_en:`Do you have any experience?`, ex_it:`Hai qualche esperienza?` },
  { rank:479, en:`hospital`, it:`ospedale`, ipa:`/ˈhɒspɪtəl/`, ex_en:`She works at the hospital.`, ex_it:`Lei lavora in ospedale.` },
  { rank:480, en:`single`, it:`singolo / solo`, ipa:`/ˈsɪŋɡəl/`, ex_en:`Every single word matters.`, ex_it:`Ogni singola parola conta.` },
  { rank:481, en:`hope`, it:`sperare / speranza`, ipa:`/hoʊp/`, ex_en:`I hope you feel better soon.`, ex_it:`Spero che tu stia meglio presto.` },
  { rank:482, en:`several`, it:`diversi / vari`, ipa:`/ˈsɛvərəl/`, ex_en:`I called several times.`, ex_it:`Ho chiamato diverse volte.` },
  { rank:483, en:`fact`, it:`fatto`, ipa:`/fækt/`, ex_en:`That is a fact.`, ex_it:`Questo è un fatto.` },
  { rank:484, en:`woman`, it:`donna`, ipa:`/ˈwʊmən/`, ex_en:`A woman walked into the room.`, ex_it:`Una donna è entrata nella stanza.` },
  { rank:485, en:`man`, it:`uomo`, ipa:`/mæn/`, ex_en:`A tall man stood by the door.`, ex_it:`Un uomo alto stava vicino alla porta.` },
  { rank:486, en:`wear`, it:`indossare`, ipa:`/wɛr/`, ex_en:`What will you wear tonight?`, ex_it:`Cosa indosserai stasera?` },
  { rank:487, en:`believe`, it:`credere`, ipa:`/bɪˈliːv/`, ex_en:`I believe you.`, ex_it:`Ti credo.` },
  { rank:488, en:`except`, it:`eccetto / tranne`, ipa:`/ɪkˈsɛpt/`, ex_en:`Everyone came except Tom.`, ex_it:`Sono venuti tutti tranne Tom.` },
  { rank:489, en:`policy`, it:`politica / norma`, ipa:`/ˈpɒlɪsi/`, ex_en:`Read the privacy policy.`, ex_it:`Leggi la politica sulla privacy.` },
  { rank:490, en:`serve`, it:`servire`, ipa:`/sɜːrv/`, ex_en:`Dinner is served.`, ex_it:`La cena è servita.` },
  { rank:491, en:`apply`, it:`applicare / fare domanda`, ipa:`/əˈplaɪ/`, ex_en:`Apply for the job online.`, ex_it:`Fai domanda per il lavoro online.` },
  { rank:492, en:`relationship`, it:`relazione / rapporto`, ipa:`/rɪˈleɪʃənʃɪp/`, ex_en:`They have a good relationship.`, ex_it:`Hanno un buon rapporto.` },
  { rank:493, en:`chance`, it:`possibilità / caso`, ipa:`/tʃɑːns/`, ex_en:`Give me one more chance.`, ex_it:`Dammi un'altra possibilità.` },
  { rank:494, en:`protect`, it:`proteggere`, ipa:`/prəˈtɛkt/`, ex_en:`Protect your skin from the sun.`, ex_it:`Proteggi la pelle dal sole.` },
  { rank:495, en:`probably`, it:`probabilmente`, ipa:`/ˈprɒbəbli/`, ex_en:`It will probably rain.`, ex_it:`Probabilmente pioverà.` },
  { rank:496, en:`raise`, it:`alzare / aumentare`, ipa:`/reɪz/`, ex_en:`Raise your hand.`, ex_it:`Alza la mano.` },
  { rank:497, en:`guess`, it:`indovinare / supporre`, ipa:`/ɡɛs/`, ex_en:`Guess what happened.`, ex_it:`Indovina cosa è successo.` },
  { rank:498, en:`today`, it:`oggi`, ipa:`/təˈdeɪ/`, ex_en:`What are you doing today?`, ex_it:`Cosa fai oggi?` },
  { rank:499, en:`tomorrow`, it:`domani`, ipa:`/təˈmɒroʊ/`, ex_en:`See you tomorrow.`, ex_it:`A domani.` },
  { rank:500, en:`yesterday`, it:`ieri`, ipa:`/ˈjɛstərdeɪ/`, ex_en:`I saw her yesterday.`, ex_it:`L'ho vista ieri.` },

  { rank:501, en:`nine`, it:`nove`, ipa:`/naɪn/`, ex_en:`She has nine cats.`, ex_it:`Ha nove gatti.` },
  { rank:502, en:`lead`, it:`guidare / portare`, ipa:`/liːd/`, ex_en:`She leads the team.`, ex_it:`Lei guida il team.` },
  { rank:503, en:`fine`, it:`bene / multa`, ipa:`/faɪn/`, ex_en:`Everything is fine.`, ex_it:`Va tutto bene.` },
  { rank:504, en:`close`, it:`vicino / chiudere`, ipa:`/kloʊz/ /kloʊs/`, ex_en:`Close the door behind you.`, ex_it:`Chiudi la porta dietro di te.` },
  { rank:505, en:`girl`, it:`ragazza`, ipa:`/ɡɜːrl/`, ex_en:`The girl laughed.`, ex_it:`La ragazza rise.` },
  { rank:506, en:`boy`, it:`ragazzo`, ipa:`/bɔɪ/`, ex_en:`A boy ran past.`, ex_it:`Un ragazzo passò di corsa.` },
  { rank:507, en:`hard`, it:`difficile / duro`, ipa:`/hɑːrd/`, ex_en:`This is hard work.`, ex_it:`Questo è un lavoro duro.` },
  { rank:508, en:`head`, it:`testa / capo`, ipa:`/hɛd/`, ex_en:`My head hurts.`, ex_it:`Mi fa male la testa.` },
  { rank:509, en:`sign`, it:`segno / firmare`, ipa:`/saɪn/`, ex_en:`Sign here, please.`, ex_it:`Firma qui, per favore.` },
  { rank:510, en:`test`, it:`test / esame`, ipa:`/tɛst/`, ex_en:`I passed the test.`, ex_it:`Ho superato il test.` },
  { rank:511, en:`show`, it:`mostrare / spettacolo`, ipa:`/ʃoʊ/`, ex_en:`Show me what you mean.`, ex_it:`Mostrami cosa intendi.` },
  { rank:512, en:`set`, it:`impostare / insieme`, ipa:`/sɛt/`, ex_en:`Set a goal for yourself.`, ex_it:`Impostati un obiettivo.` },
  { rank:513, en:`talk`, it:`parlare`, ipa:`/tɔːk/`, ex_en:`We need to talk.`, ex_it:`Dobbiamo parlare.` },
  { rank:514, en:`feel`, it:`sentirsi`, ipa:`/fiːl/`, ex_en:`I feel great today.`, ex_it:`Mi sento benissimo oggi.` },
  { rank:515, en:`study`, it:`studiare`, ipa:`/ˈstʌdi/`, ex_en:`Study a little every day.`, ex_it:`Studia un po' ogni giorno.` },
  { rank:516, en:`fight`, it:`combattere / litigare`, ipa:`/faɪt/`, ex_en:`Don't fight over small things.`, ex_it:`Non litigare per cose piccole.` },
  { rank:517, en:`draw`, it:`disegnare`, ipa:`/drɔː/`, ex_en:`She loves to draw.`, ex_it:`Lei adora disegnare.` },
  { rank:518, en:`sleep`, it:`dormire`, ipa:`/sliːp/`, ex_en:`I need eight hours of sleep.`, ex_it:`Ho bisogno di otto ore di sonno.` },
  { rank:519, en:`thank`, it:`ringraziare`, ipa:`/θæŋk/`, ex_en:`Thank you for your help.`, ex_it:`Grazie per il tuo aiuto.` },
  { rank:520, en:`fall`, it:`cadere / autunno`, ipa:`/fɔːl/`, ex_en:`Be careful, don't fall.`, ex_it:`Stai attento, non cadere.` },
  { rank:521, en:`kill`, it:`uccidere`, ipa:`/kɪl/`, ex_en:`Stress can kill your energy.`, ex_it:`Lo stress può uccidere le tue energie.` },
  { rank:522, en:`rise`, it:`salire / alzarsi`, ipa:`/raɪz/`, ex_en:`Prices continue to rise.`, ex_it:`I prezzi continuano a salire.` },
  { rank:523, en:`hold`, it:`tenere / aspettare`, ipa:`/hoʊld/`, ex_en:`Hold my hand.`, ex_it:`Tienimi la mano.` },
  { rank:524, en:`cause`, it:`causare / causa`, ipa:`/kɔːz/`, ex_en:`What caused the problem?`, ex_it:`Cosa ha causato il problema?` },
  { rank:525, en:`force`, it:`forzare / forza`, ipa:`/fɔːrs/`, ex_en:`Don't force it.`, ex_it:`Non forzare.` },
  { rank:526, en:`deal`, it:`accordo / occuparsi di`, ipa:`/diːl/`, ex_en:`It's a deal.`, ex_it:`È un accordo.` },
  { rank:527, en:`hit`, it:`colpire`, ipa:`/hɪt/`, ex_en:`The ball hit the window.`, ex_it:`La palla ha colpito la finestra.` },
  { rank:528, en:`pull`, it:`tirare`, ipa:`/pʊl/`, ex_en:`Pull the door, don't push.`, ex_it:`Tira la porta, non spingere.` },
  { rank:529, en:`push`, it:`spingere`, ipa:`/pʊʃ/`, ex_en:`Push harder.`, ex_it:`Spingi di più.` },
  { rank:530, en:`teach`, it:`insegnare`, ipa:`/tiːtʃ/`, ex_en:`She teaches English.`, ex_it:`Lei insegna inglese.` },
  { rank:531, en:`mean`, it:`significare / intendere`, ipa:`/miːn/`, ex_en:`What does this word mean?`, ex_it:`Cosa significa questa parola?` },
  { rank:532, en:`pass`, it:`passare / superare`, ipa:`/pæs/`, ex_en:`Time passes so fast.`, ex_it:`Il tempo passa così in fretta.` },
  { rank:533, en:`walk`, it:`camminare`, ipa:`/wɔːk/`, ex_en:`Let's walk to the park.`, ex_it:`Andiamo a piedi al parco.` },
  { rank:534, en:`produce`, it:`produrre`, ipa:`/prəˈduːs/`, ex_en:`This farm produces great cheese.`, ex_it:`Questa fattoria produce ottimo formaggio.` },
  { rank:535, en:`pick`, it:`scegliere / raccogliere`, ipa:`/pɪk/`, ex_en:`Pick any seat you like.`, ex_it:`Scegli il posto che preferisci.` },
  { rank:536, en:`sell`, it:`vendere`, ipa:`/sɛl/`, ex_en:`They sell fresh bread here.`, ex_it:`Qui vendono pane fresco.` },
  { rank:537, en:`decide`, it:`decidere`, ipa:`/dɪˈsaɪd/`, ex_en:`You need to decide now.`, ex_it:`Devi decidere adesso.` },
  { rank:538, en:`cool`, it:`fresco / fantastico`, ipa:`/kuːl/`, ex_en:`That idea is really cool.`, ex_it:`Quell'idea è davvero fantastica.` },
  { rank:539, en:`sort`, it:`tipo / ordinare`, ipa:`/sɔːrt/`, ex_en:`What sort of music do you like?`, ex_it:`Che tipo di musica ti piace?` },
  { rank:540, en:`fire`, it:`fuoco`, ipa:`/faɪər/`, ex_en:`Sit by the fire.`, ex_it:`Siediti vicino al fuoco.` },
  { rank:541, en:`left`, it:`sinistra / rimasto`, ipa:`/lɛft/`, ex_en:`Turn left at the corner.`, ex_it:`Gira a sinistra all'angolo.` },
  { rank:542, en:`top`, it:`cima / migliore`, ipa:`/tɒp/`, ex_en:`She finished at the top.`, ex_it:`Ha finito in cima.` },
  { rank:543, en:`middle`, it:`mezzo / centrale`, ipa:`/ˈmɪdəl/`, ex_en:`I was standing in the middle.`, ex_it:`Ero in mezzo.` },
  { rank:544, en:`end`, it:`fine / finire`, ipa:`/ɛnd/`, ex_en:`The end of the movie was perfect.`, ex_it:`Il finale del film era perfetto.` },
  { rank:545, en:`along`, it:`lungo / insieme`, ipa:`/əˈlɒŋ/`, ex_en:`Walk along the river.`, ex_it:`Cammina lungo il fiume.` },
  { rank:546, en:`under`, it:`sotto`, ipa:`/ˈʌndər/`, ex_en:`The cat is under the bed.`, ex_it:`Il gatto è sotto il letto.` },
  { rank:547, en:`since`, it:`da quando / poiché`, ipa:`/sɪns/`, ex_en:`I have lived here since 2010.`, ex_it:`Vivo qui dal 2010.` },
  { rank:548, en:`while`, it:`mentre`, ipa:`/waɪl/`, ex_en:`I listen while I cook.`, ex_it:`Ascolto mentre cucino.` },
  { rank:549, en:`unless`, it:`a meno che`, ipa:`/ənˈlɛs/`, ex_en:`Don't go unless you're sure.`, ex_it:`Non andare a meno che tu non sia sicuro.` },
  { rank:550, en:`therefore`, it:`quindi / perciò`, ipa:`/ˈðɛrəfɔːr/`, ex_en:`I was tired. Therefore, I slept.`, ex_it:`Ero stanco. Quindi ho dormito.` },

  { rank:551, en:`turn`, it:`girare / turno`, ipa:`/tɜːrn/`, ex_en:`It's your turn.`, ex_it:`È il tuo turno.` },
  { rank:552, en:`read`, it:`leggere`, ipa:`/riːd/`, ex_en:`I read every night.`, ex_it:`Leggo ogni sera.` },
  { rank:553, en:`drop`, it:`lasciare cadere`, ipa:`/drɒp/`, ex_en:`Don't drop it.`, ex_it:`Non lasciarlo cadere.` },
  { rank:554, en:`drink`, it:`bere`, ipa:`/drɪŋk/`, ex_en:`Drink more water.`, ex_it:`Bevi più acqua.` },
  { rank:555, en:`cook`, it:`cucinare`, ipa:`/kʊk/`, ex_en:`I love to cook.`, ex_it:`Adoro cucinare.` },
  { rank:556, en:`fly`, it:`volare`, ipa:`/flaɪ/`, ex_en:`Time flies.`, ex_it:`Il tempo vola.` },
  { rank:557, en:`swim`, it:`nuotare`, ipa:`/swɪm/`, ex_en:`I swim every summer.`, ex_it:`Nuoto ogni estate.` },
  { rank:558, en:`jump`, it:`saltare`, ipa:`/dʒʌmp/`, ex_en:`Jump!`, ex_it:`Salta!` },
  { rank:559, en:`climb`, it:`arrampicarsi`, ipa:`/klaɪm/`, ex_en:`She climbed the stairs.`, ex_it:`Ha salito le scale.` },
  { rank:560, en:`sing`, it:`cantare`, ipa:`/sɪŋ/`, ex_en:`She sings beautifully.`, ex_it:`Canta meravigliosamente.` },
  { rank:561, en:`cry`, it:`piangere`, ipa:`/kraɪ/`, ex_en:`Don't cry.`, ex_it:`Non piangere.` },
  { rank:562, en:`smile`, it:`sorridere / sorriso`, ipa:`/smaɪl/`, ex_en:`She smiled at me.`, ex_it:`Mi ha sorriso.` },
  { rank:563, en:`hurt`, it:`fare male / ferire`, ipa:`/hɜːrt/`, ex_en:`My leg hurts.`, ex_it:`Mi fa male la gamba.` },
  { rank:564, en:`forget`, it:`dimenticare`, ipa:`/fəˈɡɛt/`, ex_en:`Don't forget.`, ex_it:`Non dimenticare.` },
  { rank:565, en:`wonder`, it:`chiedersi`, ipa:`/ˈwʌndər/`, ex_en:`I wonder what time it is.`, ex_it:`Mi chiedo che ora sia.` },
  { rank:566, en:`wish`, it:`desiderare / augurare`, ipa:`/wɪʃ/`, ex_en:`I wish you luck.`, ex_it:`Ti auguro buona fortuna.` },
  { rank:567, en:`dream`, it:`sognare / sogno`, ipa:`/driːm/`, ex_en:`Dream big.`, ex_it:`Sogna in grande.` },
  { rank:568, en:`ring`, it:`suonare / squillare`, ipa:`/rɪŋ/`, ex_en:`My phone is ringing.`, ex_it:`Il mio telefono squilla.` },
  { rank:569, en:`knock`, it:`bussare`, ipa:`/nɒk/`, ex_en:`Someone knocked on the door.`, ex_it:`Qualcuno ha bussato alla porta.` },
  { rank:570, en:`wake`, it:`svegliarsi`, ipa:`/weɪk/`, ex_en:`I wake up at seven.`, ex_it:`Mi sveglio alle sette.` },
  { rank:571, en:`dress`, it:`vestirsi / abito`, ipa:`/drɛs/`, ex_en:`Dress warmly today.`, ex_it:`Vestiti caldo oggi.` },
  { rank:572, en:`wash`, it:`lavare`, ipa:`/wɒʃ/`, ex_en:`Wash your hands.`, ex_it:`Lavati le mani.` },
  { rank:573, en:`clean`, it:`pulire / pulito`, ipa:`/kliːn/`, ex_en:`Clean your room.`, ex_it:`Pulisci la tua stanza.` },
  { rank:574, en:`fix`, it:`sistemare / riparare`, ipa:`/fɪks/`, ex_en:`Can you fix this?`, ex_it:`Puoi sistemarlo?` },
  { rank:575, en:`lock`, it:`chiudere a chiave`, ipa:`/lɒk/`, ex_en:`Lock the door.`, ex_it:`Chiudi la porta a chiave.` },
  { rank:576, en:`fill`, it:`riempire`, ipa:`/fɪl/`, ex_en:`Fill the glass.`, ex_it:`Riempi il bicchiere.` },
  { rank:577, en:`empty`, it:`vuoto / svuotare`, ipa:`/ˈɛmpti/`, ex_en:`The bottle is empty.`, ex_it:`La bottiglia è vuota.` },
  { rank:578, en:`slow`, it:`lento`, ipa:`/sloʊ/`, ex_en:`Slow down.`, ex_it:`Rallenta.` },
  { rank:579, en:`loud`, it:`forte / rumoroso`, ipa:`/laʊd/`, ex_en:`Don't talk so loud.`, ex_it:`Non parlare così forte.` },
  { rank:580, en:`quiet`, it:`silenzioso / tranquillo`, ipa:`/ˈkwaɪət/`, ex_en:`Be quiet, please.`, ex_it:`Sii silenzioso, per favore.` },
  { rank:581, en:`safe`, it:`sicuro / salvo`, ipa:`/seɪf/`, ex_en:`Is it safe?`, ex_it:`È sicuro?` },
  { rank:582, en:`dangerous`, it:`pericoloso`, ipa:`/ˈdeɪndʒərəs/`, ex_en:`That road is dangerous.`, ex_it:`Quella strada è pericolosa.` },
  { rank:583, en:`busy`, it:`occupato / indaffarato`, ipa:`/ˈbɪzi/`, ex_en:`I'm busy right now.`, ex_it:`Sono occupato adesso.` },
  { rank:584, en:`rich`, it:`ricco`, ipa:`/rɪtʃ/`, ex_en:`He is very rich.`, ex_it:`È molto ricco.` },
  { rank:585, en:`poor`, it:`povero`, ipa:`/pɔːr/`, ex_en:`They were very poor.`, ex_it:`Erano molto poveri.` },
  { rank:586, en:`sick`, it:`malato`, ipa:`/sɪk/`, ex_en:`I'm sick today.`, ex_it:`Sono malato oggi.` },
  { rank:587, en:`healthy`, it:`sano / in salute`, ipa:`/ˈhɛlθi/`, ex_en:`Eat well to stay healthy.`, ex_it:`Mangia bene per stare in salute.` },
  { rank:588, en:`lucky`, it:`fortunato`, ipa:`/ˈlʌki/`, ex_en:`You are so lucky.`, ex_it:`Sei così fortunato.` },
  { rank:589, en:`strange`, it:`strano`, ipa:`/streɪndʒ/`, ex_en:`That's strange.`, ex_it:`È strano.` },
  { rank:590, en:`angry`, it:`arrabbiato`, ipa:`/ˈæŋɡri/`, ex_en:`Don't get angry.`, ex_it:`Non arrabbiarti.` },
  { rank:591, en:`afraid`, it:`spaventato / aver paura`, ipa:`/əˈfreɪd/`, ex_en:`Don't be afraid.`, ex_it:`Non aver paura.` },
  { rank:592, en:`alone`, it:`solo / da solo`, ipa:`/əˈloʊn/`, ex_en:`I live alone.`, ex_it:`Vivo da solo.` },
  { rank:593, en:`outside`, it:`fuori`, ipa:`/ˌaʊtˈsaɪd/`, ex_en:`The kids are outside.`, ex_it:`I bambini sono fuori.` },
  { rank:594, en:`afternoon`, it:`pomeriggio`, ipa:`/ˌɑːftəˈnuːn/`, ex_en:`See you this afternoon.`, ex_it:`A più tardi.` },
  { rank:595, en:`weekend`, it:`fine settimana`, ipa:`/ˈwiːkɛnd/`, ex_en:`What are you doing this weekend?`, ex_it:`Cosa fai questo fine settimana?` },
  { rank:596, en:`holiday`, it:`vacanza / giorno festivo`, ipa:`/ˈhɒlɪdeɪ/`, ex_en:`Happy holidays!`, ex_it:`Buone vacanze!` },
  { rank:597, en:`birthday`, it:`compleanno`, ipa:`/ˈbɜːrθdeɪ/`, ex_en:`Happy birthday!`, ex_it:`Buon compleanno!` },
  { rank:598, en:`word`, it:`parola`, ipa:`/wɜːrd/`, ex_en:`I know this word.`, ex_it:`Conosco questa parola.` },
  { rank:599, en:`sentence`, it:`frase`, ipa:`/ˈsɛntəns/`, ex_en:`Write a sentence.`, ex_it:`Scrivi una frase.` },
  { rank:600, en:`english`, it:`inglese`, ipa:`/ˈɪŋɡlɪʃ/`, ex_en:`I study English every day.`, ex_it:`Studio inglese ogni giorno.` },

  { rank:601, en:`ear`, it:`orecchio`, ipa:`/ɪr/`, ex_en:`My ear hurts.`, ex_it:`Mi fa male l'orecchio.` },
  { rank:602, en:`nose`, it:`naso`, ipa:`/noʊz/`, ex_en:`She has a small nose.`, ex_it:`Ha un naso piccolo.` },
  { rank:603, en:`mouth`, it:`bocca`, ipa:`/maʊθ/`, ex_en:`Open your mouth.`, ex_it:`Apri la bocca.` },
  { rank:604, en:`tooth`, it:`dente`, ipa:`/tuːθ/`, ex_en:`My tooth hurts.`, ex_it:`Mi fa male un dente.` },
  { rank:605, en:`leg`, it:`gamba`, ipa:`/lɛɡ/`, ex_en:`My legs are tired.`, ex_it:`Le mie gambe sono stanche.` },
  { rank:606, en:`foot`, it:`piede`, ipa:`/fʊt/`, ex_en:`My foot hurts.`, ex_it:`Mi fa male il piede.` },
  { rank:607, en:`stomach`, it:`stomaco`, ipa:`/ˈstʌmək/`, ex_en:`My stomach is empty.`, ex_it:`Ho lo stomaco vuoto.` },
  { rank:608, en:`blood`, it:`sangue`, ipa:`/blʌd/`, ex_en:`Blood is red.`, ex_it:`Il sangue è rosso.` },
  { rank:609, en:`skin`, it:`pelle`, ipa:`/skɪn/`, ex_en:`Take care of your skin.`, ex_it:`Prenditi cura della pelle.` },
  { rank:610, en:`door`, it:`porta`, ipa:`/dɔːr/`, ex_en:`Close the door.`, ex_it:`Chiudi la porta.` },
  { rank:611, en:`kitchen`, it:`cucina`, ipa:`/ˈkɪtʃɪn/`, ex_en:`She is in the kitchen.`, ex_it:`È in cucina.` },
  { rank:612, en:`bathroom`, it:`bagno`, ipa:`/ˈbæθruːm/`, ex_en:`The bathroom is upstairs.`, ex_it:`Il bagno è al piano di sopra.` },
  { rank:613, en:`bed`, it:`letto`, ipa:`/bɛd/`, ex_en:`Go to bed.`, ex_it:`Vai a letto.` },
  { rank:614, en:`chair`, it:`sedia`, ipa:`/tʃɛr/`, ex_en:`Pull up a chair.`, ex_it:`Prendi una sedia.` },
  { rank:615, en:`bread`, it:`pane`, ipa:`/brɛd/`, ex_en:`Buy some bread.`, ex_it:`Compra del pane.` },
  { rank:616, en:`rice`, it:`riso`, ipa:`/raɪs/`, ex_en:`I eat rice every day.`, ex_it:`Mangio riso ogni giorno.` },
  { rank:617, en:`meat`, it:`carne`, ipa:`/miːt/`, ex_en:`I don't eat meat.`, ex_it:`Non mangio carne.` },
  { rank:618, en:`fish`, it:`pesce`, ipa:`/fɪʃ/`, ex_en:`Fresh fish is the best.`, ex_it:`Il pesce fresco è il migliore.` },
  { rank:619, en:`milk`, it:`latte`, ipa:`/mɪlk/`, ex_en:`Add some milk.`, ex_it:`Aggiungi un po' di latte.` },
  { rank:620, en:`coffee`, it:`caffè`, ipa:`/ˈkɒfi/`, ex_en:`One coffee, please.`, ex_it:`Un caffè, per favore.` },
  { rank:621, en:`tea`, it:`tè`, ipa:`/tiː/`, ex_en:`I prefer tea.`, ex_it:`Preferisco il tè.` },
  { rank:622, en:`sugar`, it:`zucchero`, ipa:`/ˈʃʊɡər/`, ex_en:`No sugar, thanks.`, ex_it:`Senza zucchero, grazie.` },
  { rank:623, en:`fruit`, it:`frutta`, ipa:`/fruːt/`, ex_en:`Eat more fruit.`, ex_it:`Mangia più frutta.` },
  { rank:624, en:`snow`, it:`neve / nevicare`, ipa:`/snoʊ/`, ex_en:`It snowed last night.`, ex_it:`Ha nevicato ieri notte.` },
  { rank:625, en:`wind`, it:`vento`, ipa:`/wɪnd/`, ex_en:`The wind is strong.`, ex_it:`Il vento è forte.` },
  { rank:626, en:`sky`, it:`cielo`, ipa:`/skaɪ/`, ex_en:`The sky is clear.`, ex_it:`Il cielo è sereno.` },
  { rank:627, en:`river`, it:`fiume`, ipa:`/ˈrɪvər/`, ex_en:`The river is deep.`, ex_it:`Il fiume è profondo.` },
  { rank:628, en:`mountain`, it:`montagna`, ipa:`/ˈmaʊntən/`, ex_en:`We climbed the mountain.`, ex_it:`Abbiamo scalato la montagna.` },
  { rank:629, en:`forest`, it:`foresta`, ipa:`/ˈfɒrɪst/`, ex_en:`Walk through the forest.`, ex_it:`Cammina nella foresta.` },
  { rank:630, en:`beach`, it:`spiaggia`, ipa:`/biːtʃ/`, ex_en:`Let's go to the beach.`, ex_it:`Andiamo in spiaggia.` },
  { rank:631, en:`earth`, it:`terra`, ipa:`/ɜːrθ/`, ex_en:`Plant it in the earth.`, ex_it:`Piantalo nella terra.` },
  { rank:632, en:`plane`, it:`aereo`, ipa:`/pleɪn/`, ex_en:`The plane lands at noon.`, ex_it:`L'aereo atterra a mezzogiorno.` },
  { rank:633, en:`bus`, it:`autobus`, ipa:`/bʌs/`, ex_en:`Take the bus.`, ex_it:`Prendi l'autobus.` },
  { rank:634, en:`bag`, it:`borsa / sacchetto`, ipa:`/bæɡ/`, ex_en:`That's my bag.`, ex_it:`Quella è la mia borsa.` },
  { rank:635, en:`key`, it:`chiave`, ipa:`/kiː/`, ex_en:`Where are my keys?`, ex_it:`Dove sono le mie chiavi?` },
  { rank:636, en:`shoe`, it:`scarpa`, ipa:`/ʃuː/`, ex_en:`Nice shoes.`, ex_it:`Belle scarpe.` },
  { rank:637, en:`shirt`, it:`camicia / maglia`, ipa:`/ʃɜːrt/`, ex_en:`I like your shirt.`, ex_it:`Mi piace la tua maglia.` },
  { rank:638, en:`hat`, it:`cappello`, ipa:`/hæt/`, ex_en:`Wear a hat.`, ex_it:`Metti il cappello.` },
  { rank:639, en:`glass`, it:`bicchiere / vetro`, ipa:`/ɡlɑːs/`, ex_en:`Fill my glass.`, ex_it:`Riempi il mio bicchiere.` },
  { rank:640, en:`bottle`, it:`bottiglia`, ipa:`/ˈbɒtəl/`, ex_en:`A bottle of wine.`, ex_it:`Una bottiglia di vino.` },
  { rank:641, en:`pen`, it:`penna`, ipa:`/pɛn/`, ex_en:`Lend me your pen.`, ex_it:`Prestami la tua penna.` },
  { rank:642, en:`map`, it:`mappa / cartina`, ipa:`/mæp/`, ex_en:`Check the map.`, ex_it:`Controlla la mappa.` },



  { rank:643, en:`ceiling`, it:`soffitto`, ipa:`/ˈsiːlɪŋ/`, ex_en:`The ceiling is high.`, ex_it:`Il soffitto è alto.` },
  { rank:644, en:`oil`, it:`olio`, ipa:`/ɔɪl/`, ex_en:`Add a little oil.`, ex_it:`Aggiungi un po' d'olio.` },
  { rank:645, en:`vegetable`, it:`verdura`, ipa:`/ˈvɛdʒtəbəl/`, ex_en:`Eat your vegetables.`, ex_it:`Mangia le verdure.` },

  { rank:646, en:`meeting`, it:`riunione / incontro`, ipa:`/ˈmiːtɪŋ/`, ex_en:`I have a meeting.`, ex_it:`Ho una riunione.` },
  { rank:647, en:`team`, it:`squadra / team`, ipa:`/tiːm/`, ex_en:`We are a great team.`, ex_it:`Siamo un grande team.` },
  { rank:648, en:`project`, it:`progetto`, ipa:`/ˈprɒdʒɛkt/`, ex_en:`The project is done.`, ex_it:`Il progetto è finito.` },
  { rank:649, en:`email`, it:`email`, ipa:`/ˈiːmeɪl/`, ex_en:`Send me an email.`, ex_it:`Mandami una email.` },
  { rank:650, en:`computer`, it:`computer`, ipa:`/kəmˈpjuːtər/`, ex_en:`My computer crashed.`, ex_it:`Il mio computer si è bloccato.` },
  // ── HUNTER (651–700) ─────────────────────────────────────────────────────
  { rank:651, en:`level`,     it:`livello`,                      ipa:`/ˈlɛvəl/`,         ex_en:`What level are you on?`,                  ex_it:`A che livello sei?` },
  { rank:652, en:`event`,     it:`evento`,                       ipa:`/ɪˈvɛnt/`,         ex_en:`It was a big event.`,                     ex_it:`È stato un grande evento.` },
  { rank:653, en:`social`,    it:`sociale`,                      ipa:`/ˈsoʊʃəl/`,        ex_en:`She has good social skills.`,             ex_it:`Ha buone capacità sociali.` },
  { rank:654, en:`present`,   it:`presente / regalo / regalare`, ipa:`/ˈprɛzənt/`,       ex_en:`He is present every day.`,                ex_it:`È presente ogni giorno.` },
  { rank:655, en:`system`,    it:`sistema`,                      ipa:`/ˈsɪstəm/`,        ex_en:`The system is not working.`,              ex_it:`Il sistema non funziona.` },
  { rank:656, en:`model`,     it:`modello`,                      ipa:`/ˈmɒdəl/`,         ex_en:`She is a role model.`,                   ex_it:`Lei è un modello di riferimento.` },
  { rank:657, en:`national`,  it:`nazionale`,                    ipa:`/ˈnæʃənəl/`,       ex_en:`It is a national holiday.`,               ex_it:`È una festa nazionale.` },
  { rank:658, en:`player`,    it:`giocatore / riproduttore`,     ipa:`/ˈpleɪər/`,        ex_en:`He is the best player on the team.`,      ex_it:`È il miglior giocatore della squadra.` },
  { rank:659, en:`develop`,   it:`sviluppare`,                   ipa:`/dɪˈvɛləp/`,       ex_en:`We need to develop a plan.`,              ex_it:`Dobbiamo sviluppare un piano.` },
  { rank:660, en:`increase`,  it:`aumentare / aumento`,          ipa:`/ɪnˈkriːs/`,       ex_en:`Prices increase every year.`,             ex_it:`I prezzi aumentano ogni anno.` },
  { rank:661, en:`focus`,     it:`concentrarsi / messa a fuoco`, ipa:`/ˈfoʊkəs/`,        ex_en:`Focus on your work.`,                     ex_it:`Concentrati sul tuo lavoro.` },
  { rank:662, en:`value`,     it:`valore`,                       ipa:`/ˈvæljuː/`,        ex_en:`Family has great value.`,                 ex_it:`La famiglia ha un grande valore.` },
  { rank:663, en:`company`,   it:`azienda / compagnia`,          ipa:`/ˈkʌmpəni/`,       ex_en:`She works for a big company.`,            ex_it:`Lavora per una grande azienda.` },
  { rank:664, en:`rate`,      it:`tasso / tariffa / valutare`,   ipa:`/reɪt/`,           ex_en:`The interest rate went up.`,              ex_it:`Il tasso di interesse è salito.` },
  { rank:665, en:`group`,     it:`gruppo`,                       ipa:`/ɡruːp/`,          ex_en:`We work in a group.`,                     ex_it:`Lavoriamo in gruppo.` },
  { rank:666, en:`party`,     it:`festa / partito`,              ipa:`/ˈpɑːrti/`,        ex_en:`Are you coming to the party?`,            ex_it:`Vieni alla festa?` },
  { rank:667, en:`local`,     it:`locale`,                       ipa:`/ˈloʊkəl/`,        ex_en:`I shop at the local market.`,             ex_it:`Faccio la spesa al mercato locale.` },
  { rank:668, en:`service`,   it:`servizio`,                     ipa:`/ˈsɜːrvɪs/`,       ex_en:`The service here is excellent.`,          ex_it:`Il servizio qui è eccellente.` },
  { rank:669, en:`human`,     it:`umano / essere umano`,         ipa:`/ˈhjuːmən/`,       ex_en:`We all make human mistakes.`,             ex_it:`Tutti facciamo errori umani.` },
  { rank:670, en:`public`,    it:`pubblico`,                     ipa:`/ˈpʌblɪk/`,        ex_en:`This is a public space.`,                 ex_it:`Questo è uno spazio pubblico.` },
  { rank:671, en:`process`,   it:`processo / procedura`,         ipa:`/ˈproʊsɛs/`,       ex_en:`It is a long process.`,                   ex_it:`È un processo lungo.` },
  { rank:672, en:`position`,  it:`posizione`,                    ipa:`/pəˈzɪʃən/`,       ex_en:`What is your position on this?`,          ex_it:`Qual è la tua posizione su questo?` },
  { rank:673, en:`war`,       it:`guerra`,                       ipa:`/wɔːr/`,           ex_en:`War causes a lot of pain.`,               ex_it:`La guerra causa molto dolore.` },
  { rank:674, en:`cut`,       it:`tagliare / taglio`,            ipa:`/kʌt/`,            ex_en:`Cut the bread, please.`,                  ex_it:`Taglia il pane, per favore.` },
  { rank:675, en:`already`,   it:`già`,                          ipa:`/ɔːlˈrɛdi/`,       ex_en:`I already ate.`,                          ex_it:`Ho già mangiato.` },
  { rank:676, en:`himself`,   it:`se stesso / lui stesso`,       ipa:`/hɪmˈsɛlf/`,       ex_en:`He did it himself.`,                      ex_it:`Lo ha fatto da solo.` },
  { rank:677, en:`themselves`, it:`se stessi / loro stessi`,     ipa:`/ðəmˈsɛlvz/`,      ex_en:`They did it themselves.`,                 ex_it:`Lo hanno fatto da soli.` },
  { rank:678, en:`along`,     it:`lungo / insieme`,              ipa:`/əˈlɒŋ/`,          ex_en:`Come along with us.`,                     ex_it:`Vieni con noi.` },
  { rank:679, en:`without`,   it:`senza`,                        ipa:`/wɪˈðaʊt/`,        ex_en:`I cannot sleep without music.`,           ex_it:`Non riesco a dormire senza musica.` },
  { rank:680, en:`true`,      it:`vero`,                         ipa:`/truː/`,           ex_en:`Is that story true?`,                     ex_it:`Quella storia è vera?` },
  { rank:681, en:`economic`,  it:`economico`,                    ipa:`/ˌiːkəˈnɒmɪk/`,   ex_en:`The economic situation is improving.`,    ex_it:`La situazione economica sta migliorando.` },
  { rank:682, en:`political`,  it:`politico`,                    ipa:`/pəˈlɪtɪkəl/`,    ex_en:`It is a political issue.`,                ex_it:`È una questione politica.` },
  { rank:683, en:`late`,      it:`tardi / in ritardo`,           ipa:`/leɪt/`,           ex_en:`Sorry, I am late.`,                       ex_it:`Scusa, sono in ritardo.` },
  { rank:684, en:`early`,     it:`presto / in anticipo`,         ipa:`/ˈɜːrli/`,         ex_en:`Wake up early tomorrow.`,                 ex_it:`Alzati presto domani.` },
  { rank:685, en:`fast`,      it:`veloce / velocemente`,         ipa:`/fæst/`,           ex_en:`She runs very fast.`,                     ex_it:`Lei corre molto veloce.` },
  { rank:686, en:`short`,     it:`corto / basso`,                ipa:`/ʃɔːrt/`,          ex_en:`The meeting was short.`,                  ex_it:`La riunione è stata breve.` },
  { rank:687, en:`free`,      it:`libero / gratis`,              ipa:`/friː/`,           ex_en:`Are you free tonight?`,                   ex_it:`Sei libero stasera?` },
  { rank:688, en:`clear`,     it:`chiaro / liberare`,            ipa:`/klɪr/`,           ex_en:`The instructions are clear.`,             ex_it:`Le istruzioni sono chiare.` },
  { rank:689, en:`simple`,    it:`semplice`,                     ipa:`/ˈsɪmpəl/`,        ex_en:`Keep it simple.`,                         ex_it:`Tienilo semplice.` },
  { rank:690, en:`difficult`, it:`difficile`,                    ipa:`/ˈdɪfɪkəlt/`,      ex_en:`This is a difficult question.`,           ex_it:`Questa è una domanda difficile.` },
  { rank:691, en:`certain`,   it:`certo / sicuro`,               ipa:`/ˈsɜːrtən/`,       ex_en:`I am certain she will come.`,             ex_it:`Sono certo che verrà.` },
  { rank:692, en:`possible`,  it:`possibile`,                    ipa:`/ˈpɒsɪbəl/`,       ex_en:`Is it possible to change it?`,            ex_it:`È possibile cambiarlo?` },
  { rank:693, en:`huge`,      it:`enorme / grandissimo`,         ipa:`/hjuːdʒ/`,         ex_en:`That is a huge mistake.`,                 ex_it:`Questo è un errore enorme.` },
  { rank:694, en:`young`,     it:`giovane`,                      ipa:`/jʌŋ/`,            ex_en:`She is very young.`,                      ex_it:`Lei è molto giovane.` },
  { rank:695, en:`serious`,   it:`serio / grave`,                ipa:`/ˈsɪriəs/`,        ex_en:`This is a serious problem.`,              ex_it:`Questo è un problema serio.` },
  { rank:696, en:`perfect`,   it:`perfetto`,                     ipa:`/ˈpɜːrfɪkt/`,      ex_en:`The weather is perfect today.`,           ex_it:`Il tempo è perfetto oggi.` },
  { rank:697, en:`beautiful`, it:`bello / bellissimo`,           ipa:`/ˈbjuːtɪfəl/`,     ex_en:`What a beautiful view.`,                 ex_it:`Che bella vista.` },
  { rank:698, en:`normal`,    it:`normale`,                      ipa:`/ˈnɔːrməl/`,       ex_en:`This is totally normal.`,                 ex_it:`Questo è del tutto normale.` },
  { rank:699, en:`wrong`,     it:`sbagliato / torto`,            ipa:`/rɒŋ/`,            ex_en:`Something is wrong here.`,               ex_it:`Qualcosa non va qui.` },
  { rank:700, en:`glad`,      it:`contento / lieto`,             ipa:`/ɡlæd/`,           ex_en:`I am glad you are here.`,                 ex_it:`Sono contento che tu sia qui.` },
];;
// ── LEVEL SYSTEM ──────────────────────────────────────────────────────────────
const LEVELS = [
  { name:"Egg",           emoji:"🥚", min:0,    max:20   },
  { name:"Chick",         emoji:"🐣", min:21,   max:100  },
  { name:"Puppy",         emoji:"🐾", min:101,  max:300  },
  { name:"Predator",      emoji:"🐆", min:301,  max:600  },
  { name:"Hunter",        emoji:"🏹", min:601,  max:1000 },
  { name:"Dominator",     emoji:"👊", min:1001, max:1500 },
  { name:"Legend",        emoji:"🌟", min:1501, max:2000 },
  { name:"The Beast",     emoji:"🔥", min:2001, max:3000 },
  { name:"Ultimate Beast",emoji:"💥", min:3001, max:Infinity },
];

function getCurrentLevel(n) {
  for (let i = LEVELS.length - 1; i >= 0; i--) if (n >= LEVELS[i].min) return LEVELS[i];
  return LEVELS[0];
}
function getNextLevel(n) {
  for (let i = 0; i < LEVELS.length - 1; i++) if (n <= LEVELS[i].max) return LEVELS[i+1];
  // VAULT LIST
  if (screen === "vault") {
    const grouped = LEVELS.map(lv => ({
      ...lv,
      words: learnedWords.filter(w => w.rank >= lv.min && w.rank <= lv.max)
    })).filter(lv => lv.words.length > 0);

    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("dashboard")}>← Torna alla dashboard</button>
          <div className="vault-header">
            <div className="vault-title">📖 Il mio vocabolario</div>
          </div>
          <div className="vault-count">{learnedCount} parole imparate</div>

          {learnedCount === 0 ? (
            <div className="vault-empty">
              <div className="vault-empty-emoji">📭</div>
              <div className="vault-empty-text">Non hai ancora imparato nessuna parola.<br/>Inizia una sessione di Learn!</div>
            </div>
          ) : (
            grouped.map(lv => (
              <div key={lv.name} className="vault-level-section">
                <div className="vault-level-heading">
                  <div className="vault-level-emoji">{lv.emoji}</div>
                  <div className="vault-level-name">{lv.name}</div>
                  <div className="vault-level-count">{lv.words.length} parole</div>
                </div>
                <div className="vault-grid">
                  {lv.words.sort((a,b) => a.rank - b.rank).map((w, i) => {
                    const allWords = grouped.flatMap(g => g.words.sort((a,b) => a.rank - b.rank));
                    const globalIdx = allWords.findIndex(x => x.rank === w.rank && x.en === w.en);
                    return (
                      <div key={w.rank + w.en} className="vault-card" onClick={() => { setVaultWord(w); setVaultIndex(globalIdx); setScreen("vault-detail"); }}>
                        <div className="vault-card-word">{w.en}</div>
                        <div className="vault-card-it">{w.it}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // VAULT DETAIL
  if (screen === "vault-detail") {
    const allWords = learnedWords.slice().sort((a,b) => a.rank - b.rank);
    const w = allWords[vaultIndex] || vaultWord;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("vault")}>← Torna al vocabolario</button>
          <div className="vault-nav">
            <button className="vault-nav-btn" disabled={vaultIndex === 0} onClick={() => setVaultIndex(i => i - 1)}>← Precedente</button>
            <span className="vault-nav-counter">{vaultIndex + 1} / {allWords.length}</span>
            <button className="vault-nav-btn" disabled={vaultIndex >= allWords.length - 1} onClick={() => setVaultIndex(i => i + 1)}>Prossima →</button>
          </div>
          {w && (
            <div className="vault-detail-card">
              <div className="word-tag">Parola #{w.rank}</div>
              <div className="english-word">{w.en}</div>
              <div className="ipa">{w.ipa}</div>
              <button className="audio-btn" onClick={() => playAudio(w.en)}>🔊 Ascolta la pronuncia</button>
              <div className="divider" />
              <div className="italian-word">Significato: <strong>{w.it}</strong></div>
              <div className="example-box">
                <div className="example-en">{w.ex_en}</div>
                <div className="example-it">{w.ex_it}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }


  return null;
}

// ── SRS ───────────────────────────────────────────────────────────────────────
const MS_PER_DAY = 86400000;
function srsInit(word) {
  return { ...word, interval: 1, easeFactor: 2.5, due: Date.now(), reviews: 0 };
}
function srsUpdate(card, quality) {
  let { interval, easeFactor } = card;
  if (quality < 2) {
    interval = 1;
  } else {
    if (card.reviews === 0)       interval = 1;
    else if (card.reviews === 1)  interval = 3;
    else                           interval = Math.round(interval * easeFactor);
    easeFactor = Math.max(1.3, easeFactor + 0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02));
  }
  return { ...card, interval, easeFactor, due: Date.now() + interval * MS_PER_DAY, reviews: card.reviews + 1 };
}

// ── PERSIST ───────────────────────────────────────────────────────────────────
function loadState() {
  try {
    const s = localStorage.getItem("bringlese_v1");
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}
function todayStr() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}
function saveState(state) {
  try { localStorage.setItem("bringlese_v1", JSON.stringify(state)); } catch {}
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&display=swap');
  :root {
    --navy:#002d60; --navy-light:#003a7a; --blue:#418fde;
    --yellow:#ffdc12; --white:#ffffff; --gray:#8a9bb5;
    --error:#e05a5a; --success:#3dbb7e;
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'Exo 2',sans-serif;background:var(--navy);color:var(--white);min-height:100vh;overflow-x:hidden;}
  input,button{font-family:'Exo 2',sans-serif;}

  /* NAV */
  .nav{width:100%;max-width:900px;display:flex;justify-content:space-between;align-items:center;padding:24px 32px;margin:0 auto;}
  .logo{font-weight:800;font-size:1.5rem;color:var(--yellow);letter-spacing:-.5px;}
  .nav-right{display:flex;align-items:center;gap:20px;}
  .nav-stats{display:flex;gap:24px;align-items:center;}
  .stat{display:flex;align-items:center;gap:6px;font-size:.85rem;font-weight:500;color:var(--gray);}
  .stat strong{color:var(--white);}
  .hamburger{display:flex;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:4px;}
  .hamburger span{display:block;width:22px;height:2px;background:var(--white);border-radius:2px;}

  /* DRAWER */
  .overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100;cursor:pointer;}
  .drawer{position:fixed;top:0;right:0;bottom:0;width:320px;background:#001f45;border-left:1px solid rgba(255,255,255,.08);z-index:101;display:flex;flex-direction:column;overflow-y:auto;}
  .drawer-header{display:flex;justify-content:space-between;align-items:center;padding:28px 24px 20px;border-bottom:1px solid rgba(255,255,255,.07);}
  .drawer-title{font-weight:800;font-size:1.1rem;color:var(--yellow);}
  .drawer-close{background:none;border:none;color:var(--gray);font-size:1.4rem;cursor:pointer;line-height:1;}
  .drawer-section{padding:20px 24px;border-bottom:1px solid rgba(255,255,255,.07);}
  .drawer-section:last-child{border-bottom:none;}
  .section-label{font-size:.7rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--gray);margin-bottom:16px;}
  .my-words-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}
  .my-words-card{background:rgba(255,255,255,.05);border-radius:12px;padding:14px;text-align:center;}
  .my-words-count{font-size:1.8rem;font-weight:800;color:var(--yellow);line-height:1;}
  .my-words-card.blue .my-words-count{color:var(--blue);}
  .my-words-label{font-size:.72rem;color:var(--gray);margin-top:4px;font-weight:500;}
  .prog-bar-wrap{background:rgba(255,255,255,.08);border-radius:100px;height:6px;overflow:hidden;}
  .prog-bar-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--blue),var(--yellow));transition:width .8s ease;}
  .prog-text{font-size:.75rem;color:var(--gray);margin-top:8px;}
  .levels-list{display:flex;flex-direction:column;gap:8px;}
  .level-row{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);}
  .level-row.current-lv{background:rgba(255,220,18,.1);border-color:rgba(255,220,18,.3);}
  .level-row.locked{opacity:.38;}
  .level-emoji{font-size:1.3rem;width:28px;text-align:center;flex-shrink:0;}
  .level-info{flex:1;}
  .level-name{font-weight:700;font-size:.88rem;}
  .level-words{font-size:.72rem;color:var(--gray);margin-top:2px;}
  .level-badge-sm{font-size:.68rem;font-weight:700;padding:3px 8px;border-radius:20px;}
  .lv-done{background:rgba(61,187,126,.2);color:var(--success);}
  .lv-cur{background:rgba(255,220,18,.2);color:var(--yellow);}
  .lv-lock{background:rgba(255,255,255,.06);color:var(--gray);}
  .settings-list{display:flex;flex-direction:column;gap:6px;}
  .setting-row{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:rgba(255,255,255,.04);border-radius:10px;font-size:.88rem;font-weight:500;}
  .setting-val{color:var(--yellow);font-weight:700;font-size:.85rem;}
  .setting-btn{background:none;border:none;color:var(--blue);font-size:.8rem;font-weight:600;cursor:pointer;}
  .goal-pills{display:flex;gap:6px;padding:10px 14px 0;}
  .goal-pill{flex:1;padding:8px 4px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:transparent;color:var(--gray);font-size:.85rem;font-weight:600;cursor:pointer;text-align:center;}
  .goal-pill.active{background:var(--yellow);color:var(--navy);border-color:var(--yellow);}

  /* SCREENS */
  .screen{display:flex;flex-direction:column;align-items:center;width:100%;max-width:900px;margin:0 auto;padding:0 32px 64px;animation:fadeUp .4s ease both;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

  /* ONBOARDING */
  .onboard-wrap{min-height:80vh;justify-content:center;text-align:center;}
  .onboard-logo{font-weight:900;font-size:3.2rem;color:var(--yellow);margin-bottom:8px;letter-spacing:-1px;}
  .onboard-sub{color:var(--gray);font-size:1rem;margin-bottom:40px;}
  .onboard-dots{display:flex;gap:8px;margin-bottom:32px;justify-content:center;}
  .dot{width:8px;height:8px;border-radius:100px;background:rgba(255,255,255,.15);transition:all .3s;}
  .dot.active{background:var(--yellow);width:24px;}
  .onboard-question{font-weight:700;font-size:1.6rem;margin-bottom:32px;line-height:1.4;}
  .onboard-options{display:flex;flex-direction:column;gap:12px;width:100%;max-width:420px;}
  .onboard-btn{padding:18px 24px;border-radius:14px;border:2px solid rgba(65,143,222,.3);background:rgba(65,143,222,.08);color:var(--white);font-size:1rem;font-weight:500;cursor:pointer;text-align:left;display:flex;align-items:center;gap:14px;transition:all .2s;}
  .onboard-btn:hover{border-color:var(--blue);background:rgba(65,143,222,.18);transform:translateX(4px);}
  .opt-label{background:var(--blue);color:var(--white);font-weight:700;font-size:.85rem;width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .name-input{width:100%;max-width:420px;padding:18px 20px;border-radius:14px;border:2px solid rgba(65,143,222,.3);background:rgba(65,143,222,.08);color:#fff;font-size:1.1rem;font-weight:500;outline:none;text-align:center;transition:border-color .2s;display:block;margin-bottom:12px;}
  .name-input:focus{border-color:var(--blue);}
  .back-arrow{background:none;border:none;color:var(--gray);font-size:1.3rem;cursor:pointer;padding:0;margin-top:20px;align-self:flex-start;}

  /* DASHBOARD */
  .dash-greeting{font-weight:800;font-size:2rem;margin-bottom:6px;align-self:flex-start;}
  .dash-sub{color:var(--gray);font-size:.95rem;margin-bottom:40px;align-self:flex-start;}
  .cards-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%;margin-bottom:32px;}
  .dash-card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:28px;cursor:pointer;transition:all .25s;position:relative;overflow:hidden;}
  .dash-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;}
  .dash-card.learn-card::before{background:var(--yellow);}
  .dash-card.review-card::before{background:var(--blue);}
  .dash-card:hover{background:rgba(255,255,255,.09);transform:translateY(-3px);}
  .dash-card-icon{font-size:2rem;margin-bottom:12px;}
  .dash-card-title{font-weight:700;font-size:1.4rem;margin-bottom:6px;}
  .dash-card-desc{color:var(--gray);font-size:.88rem;line-height:1.5;}
  .dash-card-count{margin-top:20px;font-size:2rem;font-weight:700;color:var(--yellow);}
  .dash-card.review-card .dash-card-count{color:var(--blue);}
  .dash-card-count-label{font-size:.78rem;color:var(--gray);}
  .progress-section{width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:28px;}
  .progress-title{font-weight:700;font-size:1.1rem;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;}
  .level-badge{background:var(--yellow);color:var(--navy);font-size:.75rem;font-weight:700;padding:4px 10px;border-radius:20px;}
  .prog-bar-main{background:rgba(255,255,255,.08);border-radius:100px;height:10px;margin-bottom:10px;overflow:hidden;}
  .prog-bar-main-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--blue),var(--yellow));transition:width .8s ease;}
  .prog-labels{display:flex;justify-content:space-between;font-size:.8rem;color:var(--gray);}
  .streak-row{display:flex;gap:8px;margin-top:24px;}
  .streak-day{flex:1;height:36px;border-radius:8px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;font-size:.7rem;color:var(--gray);font-weight:500;}
  .streak-day.s-done{background:var(--yellow);color:var(--navy);font-weight:700;}
  .streak-day.s-today{background:var(--blue);color:var(--white);font-weight:700;}
  .streak-day.s-missed{background:rgba(224,90,90,.25);color:#e05a5a;font-weight:700;border:1px solid rgba(224,90,90,.4);}

  /* TABS */
  .tabs{display:flex;gap:4px;background:rgba(255,255,255,.07);border-radius:12px;padding:4px;margin-bottom:40px;}
  .tab{padding:10px 28px;border-radius:9px;border:none;background:transparent;color:var(--gray);font-size:.9rem;font-weight:500;cursor:pointer;transition:all .2s;}
  .tab.active{background:var(--blue);color:var(--white);}
  .back-btn{align-self:flex-start;background:none;border:none;color:var(--gray);font-size:.88rem;cursor:pointer;margin-bottom:28px;display:flex;align-items:center;gap:6px;transition:color .2s;}
  .back-btn:hover{color:var(--white);}
  .learn-prog{display:flex;align-items:center;gap:12px;margin-bottom:28px;align-self:flex-start;}
  .learn-prog-text{color:var(--gray);font-size:.85rem;}

  /* WORD CARD */
  .word-card{width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:44px 48px;text-align:center;margin-bottom:16px;}
  .word-tag{display:inline-block;background:rgba(255,220,18,.15);color:var(--yellow);font-size:.72rem;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:5px 14px;border-radius:100px;margin-bottom:28px;}
  .english-word{font-weight:800;font-size:3.8rem;color:var(--white);margin-bottom:12px;line-height:1;letter-spacing:-1px;}
  .ipa{color:var(--blue);font-size:1rem;margin-bottom:8px;font-style:italic;}
  .audio-btn{background:rgba(65,143,222,.15);border:1px solid rgba(65,143,222,.3);color:var(--blue);border-radius:100px;padding:8px 20px;font-size:.85rem;font-weight:500;cursor:pointer;margin-bottom:32px;display:inline-flex;align-items:center;gap:6px;transition:all .2s;}
  .audio-btn:hover{background:rgba(65,143,222,.28);}
  .divider{width:48px;height:1px;background:rgba(255,255,255,.1);margin:0 auto 24px;}
  .italian-word{font-size:1.4rem;font-weight:300;color:var(--gray);margin-bottom:28px;}
  .italian-word strong{color:var(--white);font-weight:600;}
  .example-box{background:rgba(0,0,0,.2);border-left:3px solid var(--blue);border-radius:0 12px 12px 0;padding:16px 20px;text-align:left;}
  .example-en{font-size:.95rem;color:var(--white);margin-bottom:6px;font-style:italic;}
  .example-it{font-size:.85rem;color:var(--gray);}
  .learn-btn{width:100%;padding:18px;background:var(--yellow);color:var(--navy);border:none;border-radius:14px;font-size:1rem;font-weight:700;cursor:pointer;transition:all .2s;margin-bottom:10px;}
  .learn-btn:hover:not(:disabled){background:#ffe840;transform:translateY(-2px);}
  .learn-btn:disabled{opacity:.5;cursor:not-allowed;}
  .learn-btn.success-btn{background:var(--success);}
  .skip-btn{width:100%;padding:13px;background:transparent;color:var(--gray);border:1px solid rgba(255,255,255,.12);border-radius:14px;font-size:.88rem;font-weight:500;cursor:pointer;transition:all .2s;}
  .skip-btn:hover:not(:disabled){border-color:var(--gray);color:var(--white);}
  .skip-btn:disabled{opacity:.3;cursor:not-allowed;}

  /* REVIEW */
  .review-card{width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:56px 48px;text-align:center;margin-bottom:20px;}
  .review-prompt{color:var(--gray);font-size:.85rem;letter-spacing:1px;text-transform:uppercase;font-weight:600;margin-bottom:16px;}
  .review-italian{font-weight:800;font-size:3rem;margin-bottom:8px;letter-spacing:-.5px;}
  .review-input-wrap{position:relative;max-width:340px;margin:0 auto 16px;}
  .review-input{width:100%;padding:16px 20px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.12);border-radius:12px;color:var(--white);font-size:1.1rem;font-weight:500;text-align:center;outline:none;transition:border-color .2s;}
  .review-input:focus{border-color:var(--blue);}
  .review-input.inp-error{border-color:var(--error);animation:shake .3s ease;}
  .review-input.inp-success{border-color:var(--success);}
  .review-input.inp-reveal{border-color:var(--yellow);background:rgba(255,220,18,.08);}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .review-feedback{height:28px;display:flex;align-items:center;justify-content:center;font-size:.88rem;font-weight:600;margin-bottom:12px;}
  .fb-try{color:#e8a84a;} .fb-reveal{color:var(--yellow);} .fb-correct{color:var(--success);}
  .submit-btn{padding:14px 40px;background:var(--blue);color:var(--white);border:none;border-radius:12px;font-size:.95rem;font-weight:700;cursor:pointer;transition:all .2s;}
  .submit-btn:hover:not(:disabled){background:#5aa0e8;transform:translateY(-2px);}
  .submit-btn:disabled{opacity:.4;cursor:not-allowed;}
  .example-reveal{margin-top:28px;background:rgba(0,0,0,.2);border-left:3px solid var(--success);border-radius:0 12px 12px 0;padding:16px 20px;text-align:left;animation:fadeUp .4s ease both;}
  .ex-en{font-size:.92rem;color:var(--white);font-style:italic;margin-bottom:6px;}
  .ex-it{font-size:.82rem;color:var(--gray);}

  /* COMPLETE */
  .session-complete{text-align:center;padding:40px 0;}
  .big-emoji{font-size:4rem;margin-bottom:16px;}
  .session-complete h2{font-weight:800;font-size:1.8rem;margin-bottom:8px;}
  .session-complete p{color:var(--gray);font-size:.95rem;margin-bottom:32px;}


  /* VAULT */
  .vault-header{display:flex;align-items:center;justify-content:space-between;width:100%;margin-bottom:24px;}
  .vault-title{font-weight:800;font-size:1.6rem;}
  .vault-count{color:var(--gray);font-size:.9rem;margin-bottom:32px;align-self:flex-start;}
  .vault-level-section{width:100%;margin-bottom:32px;}
  .vault-level-heading{display:flex;align-items:center;gap:10px;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.07);}
  .vault-level-emoji{font-size:1.4rem;}
  .vault-level-name{font-weight:700;font-size:1rem;}
  .vault-level-count{font-size:.78rem;color:var(--gray);margin-left:auto;}
  .vault-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;}
  .vault-card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:18px 16px;cursor:pointer;transition:all .2s;text-align:center;}
  .vault-card:hover{background:rgba(255,255,255,.1);transform:translateY(-2px);border-color:rgba(65,143,222,.4);}
  .vault-card-word{font-weight:800;font-size:1.2rem;margin-bottom:4px;}
  .vault-card-it{font-size:.75rem;color:var(--gray);line-height:1.3;}
  .vault-empty{text-align:center;padding:60px 0;color:var(--gray);}
  .vault-empty-emoji{font-size:3rem;margin-bottom:16px;}
  .vault-empty-text{font-size:1rem;}

  /* VAULT DETAIL */
  .vault-detail-card{width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:44px 48px;text-align:center;margin-bottom:16px;}
  .vault-nav{display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:16px;}
  .vault-nav-btn{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:var(--white);border-radius:10px;padding:8px 18px;font-size:.85rem;font-weight:600;cursor:pointer;transition:all .2s;}
  .vault-nav-btn:hover:not(:disabled){background:rgba(255,255,255,.14);}
  .vault-nav-btn:disabled{opacity:.25;cursor:not-allowed;}
  .vault-nav-counter{font-size:.85rem;color:var(--gray);}

  @media(max-width:600px){
    .cards-row{grid-template-columns:1fr;}
    .english-word{font-size:2.8rem;}
    .review-italian{font-size:2.2rem;}
    .screen{padding:0 16px 64px;}
    .nav{padding:20px 16px;}
    .word-card,.review-card{padding:32px 24px;}
  }
`;

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  // State
  const saved = loadState();
  const [screen, setScreen]           = useState(saved ? "dashboard" : "onboard");
  const [onboardStep, setOnboardStep] = useState(1);
  const [studentName, setStudentName] = useState(saved?.studentName || "");
  const [nameInput, setNameInput]     = useState("");
  const [dailyGoal, setDailyGoal]     = useState(saved?.dailyGoal || 5);
  const [audioEnabled, setAudioEnabled] = useState(saved?.audioEnabled ?? true);
  const [learnedWords, setLearnedWords] = useState(saved?.learnedWords || []);
  const [streakDays, setStreakDays]     = useState(saved?.streakDays || []);
  const [drawerOpen, setDrawerOpen]   = useState(false);
  const [levelsOpen, setLevelsOpen]   = useState(true);
  const [showGoalPicker, setShowGoalPicker] = useState(false);
  const [goalPickerVal, setGoalPickerVal] = useState(saved?.dailyGoal || 5);

  // Learn state
  const [learnQueue, setLearnQueue]   = useState([]);
  const [learnPos, setLearnPos]       = useState(0);
  const [learnedToday, setLearnedToday] = useState(0);
  const [learnBtnState, setLearnBtnState] = useState("idle"); // idle | success | done

  // Review state
  const [reviewQueue, setReviewQueue] = useState([]);
  const [revIndex, setRevIndex]       = useState(0);
  const [attempts, setAttempts]       = useState(0);
  const [revInput, setRevInput]       = useState("");
  const [revInputClass, setRevInputClass] = useState("");
  const [revFeedback, setRevFeedback] = useState({ text: "", cls: "" });
  const [revShowExample, setRevShowExample] = useState(false);
  const [revComplete, setRevComplete] = useState(false);
  const [revBtnLabel, setRevBtnLabel] = useState("Conferma →");

  const reviewInputRef = useRef(null);
  const [vaultWord, setVaultWord]     = useState(null);
  const [vaultIndex, setVaultIndex]   = useState(0);

  // Persist whenever key state changes
  useEffect(() => {
    saveState({ studentName, dailyGoal, audioEnabled, learnedWords, streakDays });
  }, [studentName, dailyGoal, audioEnabled, learnedWords, streakDays]);

  // Inject CSS once
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // ── COMPUTED ─────────────────────────────────────────────────────────────────
  const learnedCount = learnedWords.length;
  const currentLevel = getCurrentLevel(learnedCount);
  const nextLevel    = getNextLevel(learnedCount);
  const dueCards     = learnedWords.filter(c => c.due <= Date.now());
  const remaining    = Math.max(0, dailyGoal - learnedToday);

  function levelPct() {
    if (!nextLevel) return 100;
    const span = nextLevel.min - currentLevel.min;
    const done = Math.max(0, learnedCount - currentLevel.min + 1);
    return Math.min(100, Math.round((done / span) * 100));
  }

  // ── ONBOARDING ───────────────────────────────────────────────────────────────
  function handleNameNext() {
    setStudentName(nameInput.trim());
    setOnboardStep(2);
  }
  function handleVocabLevel() { setOnboardStep(3); }
  function handleDailyGoal(val) {
    setDailyGoal(val);
    setGoalPickerVal(val);
    setScreen("dashboard");
  }

  // ── LEARN ────────────────────────────────────────────────────────────────────
  function startLearn() {
    const learnedSet = new Set(learnedWords.map(w => w.en + w.rank));
    const queue = WORDS.filter(w => !learnedSet.has(w.en + w.rank)).slice(0, dailyGoal + 10);
    if (!queue.length) { setScreen("dashboard"); return; }
    setLearnQueue(queue);
    setLearnPos(0);
    setLearnedToday(0);
    setLearnBtnState("idle");
    setScreen("learn");
  }

  function markLearned() {
    if (learnBtnState !== "idle") return;
    setLearnBtnState("success");
    const newWord = srsInit(learnQueue[learnPos]);
    setLearnedWords(prev => [...prev, newWord]);
    const newToday = learnedToday + 1;
    setLearnedToday(newToday);
    if (newToday >= dailyGoal) {
      const today = todayStr();
      setStreakDays(prev => prev.includes(today) ? prev : [...prev, today]);
    }
    setTimeout(() => {
      if (newToday >= dailyGoal || learnPos + 1 >= learnQueue.length) {
        setLearnBtnState("done");
      } else {
        setLearnPos(p => p + 1);
        setLearnBtnState("idle");
      }
    }, 700);
  }

  function markSkip() {
    if (learnBtnState !== "idle") return;
    if (learnPos + 1 >= learnQueue.length) {
      setLearnBtnState("done");
    } else {
      setLearnPos(p => p + 1);
    }
  }

  // ── REVIEW ───────────────────────────────────────────────────────────────────
  function startReview() {
    if (!learnedWords.length) { setScreen("dashboard"); return; }
    const queue = dueCards.length ? dueCards : [...learnedWords];
    setReviewQueue(queue);
    setRevIndex(0);
    setAttempts(0);
    setRevInput("");
    setRevInputClass("");
    setRevFeedback({ text: "", cls: "" });
    setRevShowExample(false);
    setRevComplete(false);
    setRevBtnLabel("Conferma →");
    setScreen("review");
    setTimeout(() => reviewInputRef.current?.focus(), 100);
  }

  function checkAnswer() {
    if (revComplete) return;
    const w = reviewQueue[revIndex];
    const typed = revInput.trim().toLowerCase();

    if (attempts >= 2) {
      if (typed === w.en.toLowerCase()) {
        advanceReview(w, false);
      } else {
        triggerShake();
        setRevInput("");
      }
      return;
    }

    if (typed === w.en.toLowerCase()) {
      // Correct!
      setRevInputClass("inp-success");
      setRevFeedback({ text: attempts === 0 ? "✓ Perfetto!" : "✓ Corretto!", cls: "fb-correct" });
      setRevShowExample(true);
      setRevBtnLabel("Prossima parola →");
      applyQuality(w, attempts === 0 ? 3 : 2);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      triggerShake();
      setRevInput("");
      if (newAttempts === 1) {
        setRevFeedback({ text: "Riprova!", cls: "fb-try" });
      } else {
        setRevInputClass("inp-reveal");
        setRevFeedback({ text: `La risposta è "${w.en}" — scrivila per ricordarla!`, cls: "fb-reveal" });
        applyQuality(w, 0);
      }
    }
  }

  function triggerShake() {
    setRevInputClass("inp-error");
    setTimeout(() => setRevInputClass(""), 350);
  }

  function applyQuality(w, quality) {
    setLearnedWords(prev => prev.map(c =>
      (c.en === w.en && c.rank === w.rank) ? srsUpdate(c, quality) : c
    ));
  }

  function advanceReview(w, fromCorrect) {
    if (fromCorrect) {
      setRevShowExample(true);
      setRevBtnLabel("Prossima parola →");
    } else {
      doNextWord();
    }
  }

  function doNextWord() {
    const next = revIndex + 1;
    if (next >= reviewQueue.length) {
      setRevComplete(true);
      setTimeout(() => setScreen("dashboard"), 2200);
    } else {
      setRevIndex(next);
      setAttempts(0);
      setRevInput("");
      setRevInputClass("");
      setRevFeedback({ text: "", cls: "" });
      setRevShowExample(false);
      setRevBtnLabel("Conferma →");
      setTimeout(() => reviewInputRef.current?.focus(), 50);
    }
  }

  function handleRevBtn() {
    if (revBtnLabel === "Prossima parola →") {
      doNextWord();
    } else {
      checkAnswer();
    }
  }

  function playAudio(word) {
    if (!audioEnabled || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(word);
    u.lang = "en-US"; u.rate = 0.82;
    speechSynthesis.speak(u);
  }

  // ── RENDER HELPERS ───────────────────────────────────────────────────────────
  // Dynamic streak — last 7 days
  const dayLabels = ["L","M","M","G","V","S","D"];
  function getStreakData() {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - 6 + i);
      const dateStr = d.toISOString().slice(0, 10);
      const isToday = i === 6;
      const done = streakDays.includes(dateStr);
      const isPast = i < 6;
      let cls = "";
      if (isToday && done) cls = "s-done";
      else if (isToday)    cls = "s-today";
      else if (done)       cls = "s-done";
      else if (isPast)     cls = "s-missed";
      return { label: ["L","M","M","G","V","S","D"][d.getDay() === 0 ? 6 : d.getDay() - 1], cls };
    });
  }
  const streakData = getStreakData();
  const currentStreak = (() => {
    let count = 0;
    const today = new Date();
    for (let i = 0; i <= 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      if (streakDays.includes(d.toISOString().slice(0, 10))) count++;
      else break;
    }
    return count;
  })();

  // ── DRAWER ───────────────────────────────────────────────────────────────────
  function Drawer() {
    const pct = levelPct();
    const toNext = nextLevel ? nextLevel.min - learnedCount : 0;
    return (
      <>
        <div className="overlay" onClick={() => setDrawerOpen(false)} />
        <div className="drawer">
          <div className="drawer-header">
            <div className="drawer-title">Bringlese Vocab</div>
            <button className="drawer-close" onClick={() => setDrawerOpen(false)}>✕</button>
          </div>

          {/* My Words */}
          <div className="drawer-section">
            <div className="section-label">Le mie parole</div>
            <div className="my-words-grid">
              <div className="my-words-card">
                <div className="my-words-count">{learnedCount}</div>
                <div className="my-words-label">Parole imparate</div>
              </div>
              <div className="my-words-card blue">
                <div className="my-words-count">{dueCards.length}</div>
                <div className="my-words-label">Da ripassare</div>
              </div>
            </div>
            <div className="prog-bar-wrap">
              <div className="prog-bar-fill" style={{ width: pct + "%" }} />
            </div>
            <div className="prog-text">
              {nextLevel
                ? <><strong style={{ color: "var(--white)" }}>{toNext}</strong> parole al prossimo livello: {nextLevel.emoji} {nextLevel.name}</>
                : <strong style={{ color: "var(--yellow)" }}>💥 Ultimate Beast raggiunto!</strong>}
            </div>
          </div>

          {/* Levels */}
          <div className="drawer-section">
            <div className="section-label" style={{ cursor: "pointer", display: "flex", justifyContent: "space-between" }} onClick={() => setLevelsOpen(o => !o)}>
              Levels <span style={{ transform: levelsOpen ? "none" : "rotate(-90deg)", display: "inline-block", transition: "transform .3s" }}>▼</span>
            </div>
            {levelsOpen && (
              <div className="levels-list">
                {LEVELS.map(lv => {
                  const isCur  = lv.name === currentLevel.name;
                  const isDone = lv.max < learnedCount;
                  const isLock = lv.min > learnedCount;
                  let label, cls;
                  if (isCur)       { label = "In corso"; cls = "lv-cur"; }
                  else if (isDone) { label = "Completato"; cls = "lv-done"; }
                  else             { label = lv.min + " parole"; cls = "lv-lock"; }
                  return (
                    <div key={lv.name} className={`level-row${isCur ? " current-lv" : ""}${isLock ? " locked" : ""}`}>
                      <div className="level-emoji">{lv.emoji}</div>
                      <div className="level-info">
                        <div className="level-name">{lv.name}</div>
                        <div className="level-words">{lv.min === 0 ? 1 : lv.min}–{lv.max === Infinity ? "3.000+" : lv.max} parole</div>
                      </div>
                      <div className={`level-badge-sm ${cls}`}>{label}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>


          {/* Word Vault */}
          <div className="drawer-section">
            <button className="setting-row" style={{width:"100%",cursor:"pointer",border:"none",background:"none",color:"var(--white)",textAlign:"left"}} onClick={() => { setDrawerOpen(false); setScreen("vault"); }}>
              <span style={{fontWeight:600}}>📖 Il mio vocabolario</span>
              <span style={{color:"var(--yellow)",fontWeight:700,fontSize:".85rem"}}>{learnedCount} parole →</span>
            </button>
          </div>

          {/* Settings */}
          <div className="drawer-section">
            <div className="section-label">Impostazioni</div>
            <div className="settings-list">
              <div className="setting-row">
                <span>Parole al giorno</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="setting-val">{dailyGoal}</span>
                  <button className="setting-btn" onClick={() => setShowGoalPicker(g => !g)}>Cambia</button>
                </div>
              </div>
              {showGoalPicker && (
                <div className="goal-pills">
                  {[5, 10, 20].map(v => (
                    <button key={v} className={`goal-pill${goalPickerVal === v ? " active" : ""}`} onClick={() => {
                      setDailyGoal(v); setGoalPickerVal(v); setShowGoalPicker(false);
                    }}>{v}</button>
                  ))}
                </div>
              )}
              <div className="setting-row" style={{ cursor: "pointer" }} onClick={() => setAudioEnabled(a => !a)}>
                <span>Audio pronuncia</span>
                <span className="setting-val" style={{ color: audioEnabled ? "var(--yellow)" : "var(--gray)" }}>
                  {audioEnabled ? "Attivo" : "Inattivo"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── SCREENS ──────────────────────────────────────────────────────────────────

  // ONBOARDING
  if (screen === "onboard") return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <nav className="nav"><div className="logo">Bringlese Vocab</div></nav>
      <div className="screen onboard-wrap">
        <div className="onboard-logo">Bringlese Vocab</div>
        <div className="onboard-sub">Impara il vocabolario inglese, una parola alla volta.</div>
        <div className="onboard-dots">
          {[1,2,3].map(i => <div key={i} className={`dot${onboardStep === i ? " active" : ""}`} />)}
        </div>

        {onboardStep === 1 && (
          <div style={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
            <div className="onboard-question">Come ti chiami?</div>
            <input
              className="name-input"
              type="text"
              placeholder="Il tuo nome..."
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleNameNext()}
              autoFocus
            />
            <button className="learn-btn" onClick={handleNameNext}>Avanti →</button>
          </div>
        )}

        {onboardStep === 2 && (
          <div style={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
            <div className="onboard-question">Quanto vocabolario inglese già sai?</div>
            <div className="onboard-options">
              {[
                { id: "A", title: "Zero", desc: "Parto da zero, nessuna parola inglese" },
                { id: "B", title: "Le basi", desc: "Conosco alcune parole comuni" },
                { id: "C", title: "So già molte parole", desc: "Ho un buon vocabolario di base" },
              ].map(o => (
                <button key={o.id} className="onboard-btn" onClick={handleVocabLevel}>
                  <div className="opt-label">{o.id}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{o.title}</div>
                    <div style={{ fontSize: ".82rem", color: "var(--gray)", marginTop: 2 }}>{o.desc}</div>
                  </div>
                </button>
              ))}
            </div>
            <button className="back-arrow" onClick={() => setOnboardStep(1)}>←</button>
          </div>
        )}

        {onboardStep === 3 && (
          <div style={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
            <div className="onboard-question">Quante parole nuove vuoi imparare al giorno?</div>
            <div className="onboard-options">
              {[
                { val: 5,  title: "5 parole",  desc: "Ritmo rilassato — circa 5 minuti al giorno" },
                { val: 10, title: "10 parole", desc: "Ritmo costante — circa 10 minuti al giorno" },
                { val: 20, title: "20 parole", desc: "Ritmo intensivo — circa 20 minuti al giorno" },
              ].map(o => (
                <button key={o.val} className="onboard-btn" onClick={() => handleDailyGoal(o.val)}>
                  <div className="opt-label">{o.val}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{o.title}</div>
                    <div style={{ fontSize: ".82rem", color: "var(--gray)", marginTop: 2 }}>{o.desc}</div>
                  </div>
                </button>
              ))}
            </div>
            <button className="back-arrow" onClick={() => setOnboardStep(2)}>←</button>
          </div>
        )}
      </div>
    </div>
  );

  // DASHBOARD
  if (screen === "dashboard") return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {drawerOpen && <Drawer />}
      <nav className="nav">
        <div className="logo">Bringlese Vocab</div>
        <div className="nav-right">
          <div className="nav-stats">
            <div className="stat">🔥 <strong>{currentStreak}</strong>&nbsp;{currentStreak === 1 ? "giorno" : "giorni"}</div>
            <div className="stat">⭐ <strong>{currentLevel.emoji} {currentLevel.name}</strong></div>
            <div className="stat">📚 <strong>{learnedCount}</strong> parole</div>
          </div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className="screen">
        <div className="dash-greeting">{studentName ? `Welcome back, ${studentName}! 👋` : "Welcome back! 👋"}</div>
        <div className="dash-sub">
          {remaining > 0
            ? `Hai ${remaining} nuove parole da imparare e ${dueCards.length} ripetizioni in attesa.`
            : `Obiettivo giornaliero raggiunto! Hai ${dueCards.length} ripetizioni in attesa.`}
        </div>
        <div className="cards-row">
          <div className="dash-card learn-card" onClick={startLearn}>
            <div className="dash-card-icon">📖</div>
            <div className="dash-card-title">Learn</div>
            <div className="dash-card-desc">Scopri nuove parole con pronuncia e contesto.</div>
            <div className="dash-card-count">{remaining}</div>
            <div className="dash-card-count-label">nuove parole disponibili</div>
          </div>
          <div className="dash-card review-card" onClick={startReview}>
            <div className="dash-card-icon">🔁</div>
            <div className="dash-card-title">Review</div>
            <div className="dash-card-desc">Rinforza le parole già apprese con la ripetizione spaziata.</div>
            <div className="dash-card-count">{dueCards.length}</div>
            <div className="dash-card-count-label">ripetizioni in attesa</div>
          </div>
        </div>
        <div className="progress-section">
          <div className="progress-title">
            Il tuo progresso
            <span className="level-badge">{currentLevel.emoji} {currentLevel.name}</span>
          </div>
          <div className="prog-bar-main">
            <div className="prog-bar-main-fill" style={{ width: levelPct() + "%" }} />
          </div>
          <div className="prog-labels">
            <span>{nextLevel ? `${learnedCount} / ${nextLevel.min} parole per ${nextLevel.emoji} ${nextLevel.name}` : "💥 Ultimate Beast — completato!"}</span>
            <span>{levelPct()}%</span>
          </div>
          <div className="streak-row">
            {streakData.map((d, i) => (
              <div key={i} className={`streak-day ${d.cls}`}>{d.label}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // LEARN
  if (screen === "learn") {
    const w = learnQueue[learnPos];
    const isComplete = learnBtnState === "done" || !w;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("dashboard")}>← Torna alla dashboard</button>
          <div className="tabs">
            <button className="tab active">Learn</button>
            <button className="tab" onClick={startReview}>Review</button>
          </div>

          {isComplete ? (
            <div className="word-card">
              <div className="session-complete">
                <div className="big-emoji">🎉</div>
                <h2>Sessione completata!</h2>
                <p>Hai imparato {learnedToday} nuove parole oggi. Ottimo lavoro!</p>
              </div>
            </div>
          ) : (
            <>
              <div className="learn-prog">
                <span className="learn-prog-text">Parola <strong style={{ color: "var(--white)" }}>{Math.min(learnedToday + 1, dailyGoal)}</strong> di <strong style={{ color: "var(--white)" }}>{dailyGoal}</strong></span>
              </div>
              <div className="word-card">
                <div className="word-tag">Parola nuova</div>
                <div className="english-word">{w.en}</div>
                <div className="ipa">{w.ipa}</div>
                <button className="audio-btn" onClick={() => playAudio(w.en)}>🔊 Ascolta la pronuncia</button>
                <div className="divider" />
                <div className="italian-word">Significato: <strong>{w.it}</strong></div>
                <div className="example-box">
                  <div className="example-en">{w.ex_en}</div>
                  <div className="example-it">{w.ex_it}</div>
                </div>
              </div>
              <button
                className={`learn-btn${learnBtnState === "success" ? " success-btn" : ""}`}
                onClick={markLearned}
                disabled={learnBtnState !== "idle"}
              >
                {learnBtnState === "success" ? "✓ Aggiunta alle ripetizioni!" : "✓ Ho imparato questa parola"}
              </button>
              <button className="skip-btn" onClick={markSkip} disabled={learnBtnState !== "idle"}>
                So già questa parola
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // REVIEW
  if (screen === "review") {
    const w = reviewQueue[revIndex];
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("dashboard")}>← Torna alla dashboard</button>
          <div className="tabs">
            <button className="tab" onClick={startLearn}>Learn</button>
            <button className="tab active">Review</button>
          </div>

          {revComplete ? (
            <div className="review-card">
              <div className="session-complete">
                <div className="big-emoji">🎉</div>
                <h2>Sessione completata!</h2>
                <p>Hai ripetuto {reviewQueue.length} parole. Le prossime ripetizioni sono già programmate.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="learn-prog">
                <span className="learn-prog-text">Review <strong style={{ color: "var(--white)" }}>{revIndex + 1}</strong> of <strong style={{ color: "var(--white)" }}>{reviewQueue.length}</strong></span>
              </div>
              <div className="review-card">
                <div className="review-prompt">Come si dice in inglese?</div>
                <div className="review-italian">{w?.it}</div>
                <div className="review-input-wrap">
                  <input
                    ref={reviewInputRef}
                    className={`review-input${revInputClass ? " " + revInputClass : ""}`}
                    type="text"
                    placeholder="Scrivi in inglese..."
                    value={revInput}
                    onChange={e => setRevInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleRevBtn()}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    disabled={revInputClass === "inp-success"}
                  />
                </div>
                <div className={`review-feedback${revFeedback.cls ? " " + revFeedback.cls : ""}`}>
                  {revFeedback.text}
                </div>
                <button className="submit-btn" onClick={handleRevBtn}>
                  {revBtnLabel}
                </button>
                {revShowExample && w && (
                  <div className="example-reveal">
                    <div className="ex-en">{w.ex_en}</div>
                    <div className="ex-it">{w.ex_it}</div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // VAULT LIST
  if (screen === "vault") {
    const grouped = LEVELS.map(lv => ({
      ...lv,
      words: learnedWords.filter(w => w.rank >= lv.min && w.rank <= lv.max)
    })).filter(lv => lv.words.length > 0);

    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("dashboard")}>← Torna alla dashboard</button>
          <div className="vault-header">
            <div className="vault-title">📖 Il mio vocabolario</div>
          </div>
          <div className="vault-count">{learnedCount} parole imparate</div>

          {learnedCount === 0 ? (
            <div className="vault-empty">
              <div className="vault-empty-emoji">📭</div>
              <div className="vault-empty-text">Non hai ancora imparato nessuna parola.<br/>Inizia una sessione di Learn!</div>
            </div>
          ) : (
            grouped.map(lv => (
              <div key={lv.name} className="vault-level-section">
                <div className="vault-level-heading">
                  <div className="vault-level-emoji">{lv.emoji}</div>
                  <div className="vault-level-name">{lv.name}</div>
                  <div className="vault-level-count">{lv.words.length} parole</div>
                </div>
                <div className="vault-grid">
                  {lv.words.sort((a,b) => a.rank - b.rank).map((w, i) => {
                    const allWords = grouped.flatMap(g => g.words.sort((a,b) => a.rank - b.rank));
                    const globalIdx = allWords.findIndex(x => x.rank === w.rank && x.en === w.en);
                    return (
                      <div key={w.rank + w.en} className="vault-card" onClick={() => { setVaultWord(w); setVaultIndex(globalIdx); setScreen("vault-detail"); }}>
                        <div className="vault-card-word">{w.en}</div>
                        <div className="vault-card-it">{w.it}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // VAULT DETAIL
  if (screen === "vault-detail") {
    const allWords = learnedWords.slice().sort((a,b) => a.rank - b.rank);
    const w = allWords[vaultIndex] || vaultWord;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {drawerOpen && <Drawer />}
        <nav className="nav">
          <div className="logo">Bringlese Vocab</div>
          <button className="hamburger" onClick={() => setDrawerOpen(true)}><span /><span /><span /></button>
        </nav>
        <div className="screen">
          <button className="back-btn" onClick={() => setScreen("vault")}>← Torna al vocabolario</button>
          <div className="vault-nav">
            <button className="vault-nav-btn" disabled={vaultIndex === 0} onClick={() => setVaultIndex(i => i - 1)}>← Precedente</button>
            <span className="vault-nav-counter">{vaultIndex + 1} / {allWords.length}</span>
            <button className="vault-nav-btn" disabled={vaultIndex >= allWords.length - 1} onClick={() => setVaultIndex(i => i + 1)}>Prossima →</button>
          </div>
          {w && (
            <div className="vault-detail-card">
              <div className="word-tag">Parola #{w.rank}</div>
              <div className="english-word">{w.en}</div>
              <div className="ipa">{w.ipa}</div>
              <button className="audio-btn" onClick={() => playAudio(w.en)}>🔊 Ascolta la pronuncia</button>
              <div className="divider" />
              <div className="italian-word">Significato: <strong>{w.it}</strong></div>
              <div className="example-box">
                <div className="example-en">{w.ex_en}</div>
                <div className="example-it">{w.ex_it}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }


  return null;
}
