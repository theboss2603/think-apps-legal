import * as IAP from 'expo-iap';
import mobileAds, { AdsConsent, InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect, useRef } from 'react';
import {
SafeAreaView, Modal, View, Text, TextInput, Alert,
  TouchableOpacity, StyleSheet, ScrollView,
  StatusBar, Animated, Easing, useWindowDimensions, Image, Platform, Linking, NativeModules
} from 'react-native';
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';
const G = '#D4AF37';
const score180 = require('./assets/pro180/pro180.mp3');
// Score-specific bilingual commentary, including zero and every score through 179.
const funnyLines = [
  {
    "sk": [
      "Tri šípky, nula bodov, ty si talent!"
    ],
    "en": [
      "Three darts, zero points. You're pro!"
    ]
  },
  {
    "sk": [
      "Celkom dosť... na slepého, haha!"
    ],
    "en": [
      "Not bad... for a blind man! Haha!"
    ]
  },
  {
    "sk": [
      "Šetríš terč, alebo čo?"
    ],
    "en": [
      "Saving the dartboard, are you?"
    ]
  },
  {
    "sk": [
      "Neviem, či to spočítam!"
    ],
    "en": [
      "I'm not sure I can count that high!"
    ]
  },
  {
    "sk": [
      "Hádžeš z inej miestnosti alebo čo?!"
    ],
    "en": [
      "Are you throwing from another room or what?!"
    ]
  },
  {
    "sk": [
      "Ty môžeš reprezentovať... Haha!"
    ],
    "en": [
      "You could represent your country... Haha!"
    ]
  },
  {
    "sk": [
      "Terč je ten kruh vpredu!"
    ],
    "en": [
      "The dartboard is that round thing in front of you!"
    ]
  },
  {
    "sk": [
      "Pre niekoho šťastné číslo, pre teba asi nie. Haha!"
    ],
    "en": [
      "Lucky number for someone. Clearly not for you! Haha!"
    ]
  },
  {
    "sk": [
      "Asi tu zaspím!"
    ],
    "en": [
      "I might fall asleep here!"
    ]
  },
  {
    "sk": [
      "To bude dlhý večer."
    ],
    "en": [
      "This is going to be a long evening."
    ]
  },
  {
    "sk": [
      "Takým tempom tu zostarneme!"
    ],
    "en": [
      "At this rate, we’ll grow old here!"
    ]
  },
  {
    "sk": [
      "Obe ruky ľavé. Haha!"
    ],
    "en": [
      "Two left hands!"
    ]
  },
  {
    "sk": [
      "Priemer štyri na šípku... Borec!"
    ],
    "en": [
      "Four points per dart. What a legend!"
    ]
  },
  {
    "sk": [
      "Vyzerá to, že sa ti nechce. Haha."
    ],
    "en": [
      "Looks like you don't feel like trying. Haha."
    ]
  },
  {
    "sk": [
      "Terč sa ti už začína smiať."
    ],
    "en": [
      "The dartboard is laughing at you, haha!"
    ]
  },
  {
    "sk": [
      "Vidím, že ťa to baví. Aspoň niekoho. Haha."
    ],
    "en": [
      "I can see you are having fun. At least someone is. Haha."
    ]
  },
  {
    "sk": [
      "Vôbec sa nesmejeme!"
    ],
    "en": [
      "We're definitely not laughing!"
    ]
  },
  {
    "sk": [
      "Krásny vek, ale na šípky slabučké!"
    ],
    "en": [
      "A lovely age, but a pretty weak darts score!"
    ]
  },
  {
    "sk": [
      "Veď sa snaž!"
    ],
    "en": [
      "Come on, at least try!"
    ]
  },
  {
    "sk": [
      "Skoro dvadsať. To už hej... Haha!"
    ],
    "en": [
      "Almost twenty! Impressive!"
    ]
  },
  {
    "sk": [
      "Dvadsať, a to hádžeš troma šípkami? Koľko by si ich potreboval na sto osemdesiat, preboha?!"
    ],
    "en": [
      "20?! With three darts? How many would you need to score one hundred and eighty, for God's sake?!"
    ]
  },
  {
    "sk": [
      "V blackjacku by to šlo, tu nie, haha!"
    ],
    "en": [
      "That would work in blackjack."
    ]
  },
  {
    "sk": [
      "To si asi dlho trénoval!"
    ],
    "en": [
      "You must have practiced that for years!"
    ]
  },
  {
    "sk": [
      "Zlom šípky, ušetríš si čas!"
    ],
    "en": [
      "Snap your darts. Save yourself some time!"
    ]
  },
  {
    "sk": [
      "Toľko hodín má deň. Asi tu aj toľko budeme, haha."
    ],
    "en": [
      "That’s how many hours are in a day. We might be here that long, haha!"
    ]
  },
  {
    "sk": [
      "Ty hráš šípky na úsporný režim, však?"
    ],
    "en": [
      "Are you playing darts in power-saving mode?"
    ]
  },
  {
    "sk": [
      "Terč sa zatiaľ cíti bezpečne."
    ],
    "en": [
      "The dartboard still feels perfectly safe."
    ]
  },
  {
    "sk": [
      "Nechceš radšej komentovať a ja budem hádzať?"
    ],
    "en": [
      "Wanna try commentating while I throw?"
    ]
  },
  {
    "sk": [
      "Za snahu by som ti dal aj tridsať, haha!"
    ],
    "en": [
      "I'd give you thirty points just for trying, haha!"
    ]
  },
  {
    "sk": [
      "Skús to naslepo, to bude lepšie."
    ],
    "en": [
      "Try throwing blindfolded. It might help!"
    ]
  },
  {
    "sk": [
      "Už si sa zapotil... Haha!"
    ],
    "en": [
      "Working up a sweat yet?"
    ]
  },
  {
    "sk": [
      "Máš zviazané ruky alebo čo sa deje?"
    ],
    "en": [
      "Are your hands tied?!"
    ]
  },
  {
    "sk": [
      "Tak to už hej, ty si profík... Haha!"
    ],
    "en": [
      "Wow! You're a real professional!"
    ]
  },
  {
    "sk": [
      "Určite čakáš na zázrak?"
    ],
    "en": [
      "Waiting for a miracle?"
    ]
  },
  {
    "sk": [
      "Ty ten terč asi nevidíš!"
    ],
    "en": [
      "You probably can’t see the dartboard!"
    ]
  },
  {
    "sk": [
      "Skús hádzať druhou rukou."
    ],
    "en": [
      "Try throwing with your other hand."
    ]
  },
  {
    "sk": [
      "Neboj sa, terč ti nič neurobí."
    ],
    "en": [
      "Don't worry, the dartboard won't hurt you."
    ]
  },
  {
    "sk": [
      "Tvoj súper sa začína nudiť."
    ],
    "en": [
      "Your opponent is getting bored."
    ]
  },
  {
    "sk": [
      "Tak málo bodov a toľko námahy! Haha!"
    ],
    "en": [
      "So few points and so much effort! Haha!"
    ]
  },
  {
    "sk": [
      "Skoro štyridsať! Skoro gratulujem."
    ],
    "en": [
      "Almost forty! Almost congratulations!"
    ]
  },
  {
    "sk": [
      "Dnes si nejaký rozbehnutý! Haha!"
    ],
    "en": [
      "You’re on fire today! Haha!"
    ]
  },
  {
    "sk": [
      "To si už mieril?... Haha!"
    ],
    "en": [
      "Were you actually aiming that time? Haha!"
    ]
  },
  {
    "sk": [
      "Máš nejakú taktiku, alebo nás len zabávaš?"
    ],
    "en": [
      "Do you have a strategy, or are you just entertaining us?"
    ]
  },
  {
    "sk": [
      "Šípky pro, terč pro... A čo zvyšok?"
    ],
    "en": [
      "Professional darts, professional board... What about the player?"
    ]
  },
  {
    "sk": [
      "Dve štvorky! Za to by ťa mama nepochválila!"
    ],
    "en": [
      "Two fours! Your mum wouldn’t praise you for that!"
    ]
  },
  {
    "sk": [
      "Polčas! Ale výkon stále nikde."
    ],
    "en": [
      "Half-time! Still waiting for the performance."
    ]
  },
  {
    "sk": [
      "Ešte šťastie, že hádžeš len doma... Haha!"
    ],
    "en": [
      "Good thing you're only playing at home! Haha!"
    ]
  },
  {
    "sk": [
      "Už začínam pochybovať o tvojich schopnostiach."
    ],
    "en": [
      "I'm starting to question your abilities."
    ]
  },
  {
    "sk": [
      "Pomaly, ale isto. Hlavne pomaly."
    ],
    "en": [
      "Slow and steady. Mostly slow."
    ]
  },
  {
    "sk": [
      "Jeden bod do päťdesiatky. To muselo bolieť!"
    ],
    "en": [
      "One point short of fifty. That must hurt!"
    ]
  },
  {
    "sk": [
      "Päťdesiat! Woow, tak to hej! Takmer sedemnásť na šípku, tomu hovorím PRO!"
    ],
    "en": [
      "Fifty! Wow, now we're talking! Almost seventeen per dart. That's what I call PRO!"
    ]
  },
  {
    "sk": [
      "Konečne začínaš vyzerať ako hráč."
    ],
    "en": [
      "You're finally starting to look like a darts player."
    ]
  },
  {
    "sk": [
      "Tak to už hej!"
    ],
    "en": [
      "Now we're talking!"
    ]
  },
  {
    "sk": [
      "Na tvoje pomery celkom slušné!"
    ],
    "en": [
      "Pretty decent by your standards!"
    ]
  },
  {
    "sk": [
      "Neuveriteľné, wooow!"
    ],
    "en": [
      "Unbelievable! Wow!"
    ]
  },
  {
    "sk": [
      "Dve päťky! V škole by ťa nepochválili. My áno, neboj."
    ],
    "en": [
      "Two fives! Your teacher wouldn’t praise you. We will, don’t worry."
    ]
  },
  {
    "sk": [
      "Ty nás ešte všetkých prekvapíš... super."
    ],
    "en": [
      "You're still going to surprise us all... great."
    ]
  },
  {
    "sk": [
      "Súper sa začína modliť."
    ],
    "en": [
      "Your opponent is starting to pray."
    ]
  },
  {
    "sk": [
      "Ešte dva body a mohol si byť dokonalý."
    ],
    "en": [
      "Two more points and you'd have had a perfect sixty."
    ]
  },
  {
    "sk": [
      "Na amatéra výborné."
    ],
    "en": [
      "Excellent for an amateur."
    ]
  },
  {
    "sk": [
      "Šesťdesiat! A teraz to skús jednou šípkou!"
    ],
    "en": [
      "Sixty! Now try doing that with one dart!"
    ]
  },
  {
    "sk": [
      "Pozor, začínaš sa prebúdzať!"
    ],
    "en": [
      "Watch out! You're finally waking up!"
    ]
  },
  {
    "sk": [
      "Kto ti poradil, ako hádzať?"
    ],
    "en": [
      "Who taught you how to throw?"
    ]
  },
  {
    "sk": [
      "To bolo schválne alebo náhodou?"
    ],
    "en": [
      "Was that intentional or an accident?"
    ]
  },
  {
    "sk": [
      "Už takmer tlieskam!"
    ],
    "en": [
      "I'm almost clapping!"
    ]
  },
  {
    "sk": [
      "Dôchodkový vek! Ale ty ešte trénuj."
    ],
    "en": [
      "Retirement age! But you still need practice."
    ]
  },
  {
    "sk": [
      "Dve šestky! Diabolský výkon, haha!"
    ],
    "en": [
      "Two sixes! A devilishly good performance, haha!"
    ]
  },
  {
    "sk": [
      "Vedel som, že v tebe čosi je."
    ],
    "en": [
      "I knew you had it in you."
    ]
  },
  {
    "sk": [
      "Ešte bodík a bolo by veselo!"
    ],
    "en": [
      "One more point and things would get interesting!"
    ]
  },
  {
    "sk": [
      "Mne by toľko stačilo, pekné číslo, haha!"
    ],
    "en": [
      "That's enough for me. Lovely number, haha!"
    ]
  },
  {
    "sk": [
      "Konečne sa máme na čo pozerať."
    ],
    "en": [
      "Finally, something worth watching!"
    ]
  },
  {
    "sk": [
      "Kto ťa vymenil?"
    ],
    "en": [
      "Who replaced you?"
    ]
  },
  {
    "sk": [
      "Tak predsa len vieš hádzať!"
    ],
    "en": [
      "So you actually CAN throw!"
    ]
  },
  {
    "sk": [
      "Tvoj tréner by bol spokojný."
    ],
    "en": [
      "Your coach would almost be proud."
    ]
  },
  {
    "sk": [
      "Začínam mať podozrenie, že trénuješ potajomky."
    ],
    "en": [
      "I suspect you've been practicing in secret."
    ]
  },
  {
    "sk": [
      "Takmer dokonalé."
    ],
    "en": [
      "Almost perfect!"
    ]
  },
  {
    "sk": [
      "Tak toto nebolo zlé!"
    ],
    "en": [
      "That wasn’t bad!"
    ]
  },
  {
    "sk": [
      "Dve sedmičky! Choď si podať tiket."
    ],
    "en": [
      "Two sevens! Go buy a lottery ticket."
    ]
  },
  {
    "sk": [
      "Ešte chvíľu a budem ťa musieť pochváliť."
    ],
    "en": [
      "Keep this up and I'll have to compliment you."
    ]
  },
  {
    "sk": [
      "Toto už je solídny výkon."
    ],
    "en": [
      "That's a solid performance!"
    ]
  },
  {
    "sk": [
      "Ešte stovka a máme sto osemdesiat!"
    ],
    "en": [
      "Just another hundred and we’ve got one hundred and eighty!"
    ]
  },
  {
    "sk": [
      "Konečne si pochopil, na čo je ten terč."
    ],
    "en": [
      "You've finally figured out what the dartboard is for."
    ]
  },
  {
    "sk": [
      "Normálne začínam byť na teba hrdý."
    ],
    "en": [
      "I'm actually starting to feel proud of you."
    ]
  },
  {
    "sk": [
      "Kde si bol doteraz?"
    ],
    "en": [
      "Where have you been all this time?"
    ]
  },
  {
    "sk": [
      "Dobre, dobre, ale ešte pridaj!"
    ],
    "en": [
      "Good, good, but don’t celebrate yet!"
    ]
  },
  {
    "sk": [
      "Takto si mal hádzať od začiatku!"
    ],
    "en": [
      "That's how you should have been throwing from the start!"
    ]
  },
  {
    "sk": [
      "Súperovi už pomaly tuhne úsmev."
    ],
    "en": [
      "Your opponent's smile is slowly disappearing."
    ]
  },
  {
    "sk": [
      "To už vyzerá, že dnes aj niečo vyhráš."
    ],
    "en": [
      "Looks like you might actually win something today."
    ]
  },
  {
    "sk": [
      "Dve osmičky! Nekonečný talent, haha!"
    ],
    "en": [
      "Two eights! Infinite talent, haha!"
    ]
  },
  {
    "sk": [
      "Deväťdesiatka bola tak blízko... Pekný hod!"
    ],
    "en": [
      "So close to ninety. Lovely throw!"
    ]
  },
  {
    "sk": [
      "No konečne si sa zobudil!"
    ],
    "en": [
      "Well, look who's finally awake!"
    ]
  },
  {
    "sk": [
      "Čo si si dal pred zápasom?"
    ],
    "en": [
      "What did you take before the match?"
    ]
  },
  {
    "sk": [
      "Počkaj, počkaj! Ty vieš aj hádzať?"
    ],
    "en": [
      "Wait, wait! You actually know how to throw?!"
    ]
  },
  {
    "sk": [
      "Tak toto už začína byť podozrivé."
    ],
    "en": [
      "This is getting suspicious."
    ]
  },
  {
    "sk": [
      "Konečne si zaslúžiš aj potlesk!"
    ],
    "en": [
      "You've finally earned a round of applause!"
    ]
  },
  {
    "sk": [
      "Päť bodov do stovky! Super!"
    ],
    "en": [
      "Five points short of a hundred! Brilliant!"
    ]
  },
  {
    "sk": [
      "Opačná šesťdesiatdeviatka! Haha!"
    ],
    "en": [
      "Sixty-nine upside down! Haha!"
    ]
  },
  {
    "sk": [
      "Ty si sa rozhodol vyhrať... Haha!"
    ],
    "en": [
      "You've actually decided to win!"
    ]
  },
  {
    "sk": [
      "Normálne profík!"
    ],
    "en": [
      "A proper professional!"
    ]
  },
  {
    "sk": [
      "Už to nepreháňaj, haha!"
    ],
    "en": [
      "Don't get carried away now, haha!"
    ]
  },
  {
    "sk": [
      "Priznaj sa, kto za teba hádzal?!"
    ],
    "en": [
      "Admit it, who threw those darts for you?!"
    ]
  },
  {
    "sk": [
      "Dalmatíncov! Paráda!"
    ],
    "en": [
      "Dalmatians! Fantastic!"
    ]
  },
  {
    "sk": [
      "Minule si na to potreboval šesť šípok!"
    ],
    "en": [
      "Last time you needed six darts for that!"
    ]
  },
  {
    "sk": [
      "Tvoj súper už hľadá výhovorky."
    ],
    "en": [
      "Your opponent is already looking for excuses."
    ]
  },
  {
    "sk": [
      "Pozor, máme tu nového majstra sveta!"
    ],
    "en": [
      "Watch out! We've got a new world champion!"
    ]
  },
  {
    "sk": [
      "Konečne môžem komentovať aj niečo poriadne!"
    ],
    "en": [
      "Finally, something worth commentating on!"
    ]
  },
  {
    "sk": [
      "Ty si nám zatajil, že vieš hrať!"
    ],
    "en": [
      "You've been hiding your talent from us!"
    ]
  },
  {
    "sk": [
      "Tak toto si daj zapísať do životopisu."
    ],
    "en": [
      "Put that on your résumé!"
    ]
  },
  {
    "sk": [
      "Súperovi odporúčam začať sa modliť."
    ],
    "en": [
      "I'd recommend your opponent starts praying."
    ]
  },
  {
    "sk": [
      "Ešte chvíľu a budem si od teba pýtať autogram."
    ],
    "en": [
      "Keep this up and I'll be asking for your autograph."
    ]
  },
  {
    "sk": [
      "Takto sa mi páčiš! Len to nepokaz!"
    ],
    "en": [
      "That's more like it! Don't mess it up!"
    ]
  },
  {
    "sk": [
      "Tri jednotky! Konečne samé jednotky!"
    ],
    "en": [
      "Three ones! Straight A's for once!"
    ]
  },
  {
    "sk": [
      "Súper potrebuje záchranku!"
    ],
    "en": [
      "Your opponent needs an ambulance!"
    ]
  },
  {
    "sk": [
      "Čo sa stalo? Zapol si si profesionálny režim?"
    ],
    "en": [
      "What happened? Did you activate professional mode?"
    ]
  },
  {
    "sk": [
      "Dúfam, že to nebola posledná dobrá návšteva terča."
    ],
    "en": [
      "I hope that wasn't your last decent visit to the board."
    ]
  },
  {
    "sk": [
      "Ty si dnes prišiel hrať alebo ponižovať súpera?"
    ],
    "en": [
      "Did you come here to play or humiliate your opponent?"
    ]
  },
  {
    "sk": [
      "Takýto výkon som od teba fakt nečakal! Gratulujem!"
    ],
    "en": [
      "I really wasn't expecting that from you!"
    ]
  },
  {
    "sk": [
      "Už si môžeš objednať víťazné pivo!"
    ],
    "en": [
      "You can order your victory beer now!"
    ]
  },
  {
    "sk": [
      "Ešte dva body a rozbijem mikrofón!"
    ],
    "en": [
      "Two more points and I'm smashing this microphone!"
    ]
  },
  {
    "sk": [
      "Preboha! Jeden bod do stodvadsiatky! To mi robíš naschvál?! Ale pekne."
    ],
    "en": [
      "For God's sake! One point short of one hundred and twenty! Are you doing this on purpose?!"
    ]
  },
  {
    "sk": [
      "Odpadávam! Zavolajte mi doktora!"
    ],
    "en": [
      "I'm fainting! Somebody call a doctor!"
    ]
  },
  {
    "sk": [
      "Tak teraz si sa ukázal! Gratulujem."
    ],
    "en": [
      "Now that's what I'm talking about! Congratulations!"
    ]
  },
  {
    "sk": [
      "Súper práve oľutoval, že dnes prišiel."
    ],
    "en": [
      "Your opponent already regrets showing up today."
    ]
  },
  {
    "sk": [
      "Raz, dva, tri! Takto porazíš každého."
    ],
    "en": [
      "One, two, three! That's how you beat everyone."
    ]
  },
  {
    "sk": [
      "Ty máš v tých šípkach nejaký magnet?"
    ],
    "en": [
      "Have you got magnets in those darts?"
    ]
  },
  {
    "sk": [
      "Tak toto už nie je sranda! Teda pre súpera."
    ],
    "en": [
      "This isn't funny anymore! Well, not for your opponent."
    ]
  },
  {
    "sk": [
      "Kto ťa trénuje? Chcem jeho číslo!"
    ],
    "en": [
      "Who's your coach? I want their number!"
    ]
  },
  {
    "sk": [
      "Dúfam, že máš terč poistený, haha!"
    ],
    "en": [
      "I hope that dartboard is insured, haha!"
    ]
  },
  {
    "sk": [
      "Pomaly začínam pochybovať, že si amatér."
    ],
    "en": [
      "I'm starting to doubt you're an amateur."
    ]
  },
  {
    "sk": [
      "Súper už nenápadne hľadá východ."
    ],
    "en": [
      "Your opponent is quietly looking for the exit."
    ]
  },
  {
    "sk": [
      "Tak to už je top class!"
    ],
    "en": [
      "Now that's top class!"
    ]
  },
  {
    "sk": [
      "Preboha, nechaj niečo aj ostatným!"
    ],
    "en": [
      "For God's sake, leave something for the others!"
    ]
  },
  {
    "sk": [
      "Ty si sa narodil so šípkami v ruke?"
    ],
    "en": [
      "Were you born with darts in your hand?"
    ]
  },
  {
    "sk": [
      "Súperovi by som odporučil psychológa, haha!"
    ],
    "en": [
      "Your opponent might need a therapist after this, haha!"
    ]
  },
  {
    "sk": [
      "Tak toto už zaváňa talentom!"
    ],
    "en": [
      "Now that's starting to look like real talent!"
    ]
  },
  {
    "sk": [
      "Keby ťa videla mama, bola by na teba hrdá!"
    ],
    "en": [
      "Your mother would be proud!"
    ]
  },
  {
    "sk": [
      "Počkaj, musím si utrieť slzy šťastia!"
    ],
    "en": [
      "Hang on, I need to wipe away my tears of joy!"
    ]
  },
  {
    "sk": [
      "Ty si si pomýlil hobby s majstrovstvami sveta?!"
    ],
    "en": [
      "Did you mistake a hobby for the World Championship?!"
    ]
  },
  {
    "sk": [
      "Súper začína plakať a ja skákať, wooow!"
    ],
    "en": [
      "Your opponent is crying and I'm jumping for joy! Wow!"
    ]
  },
  {
    "sk": [
      "Jeden bod do stoštyridsiatky! Ty ma chceš zničiť!"
    ],
    "en": [
      "One point short of one hundred and forty! You're killing me!"
    ]
  },
  {
    "sk": [
      "Tak a teraz sa všetci pokloňte!"
    ],
    "en": [
      "Ladies and gentlemen, everybody bow down!"
    ]
  },
  {
    "sk": [
      "Ty si dnes raňajkoval šípky?"
    ],
    "en": [
      "Did you have darts for breakfast?"
    ]
  },
  {
    "sk": [
      "Takto hádzať je skoro zakázané! Haha!"
    ],
    "en": [
      "Throwing like that should be illegal, haha!"
    ]
  },
  {
    "sk": [
      "Súper by mal ísť radšej hrať šach, haha!"
    ],
    "en": [
      "Your opponent should probably take up chess! Haha!"
    ]
  },
  {
    "sk": [
      "Dvanásťkrát dvanásť! Aj kalkulačka ti tlieska!"
    ],
    "en": [
      "Twelve times twelve! Even your calculator is applauding!"
    ]
  },
  {
    "sk": [
      "Teba už ani nemá zmysel provokovať!"
    ],
    "en": [
      "There's no point in making fun of you anymore!"
    ]
  },
  {
    "sk": [
      "Dobre, priznávam! Si lepší, než som čakal."
    ],
    "en": [
      "Alright, I admit it! You're better than I expected."
    ]
  },
  {
    "sk": [
      "Súperovi nalejte niečo silnejšie, toto bol zásah!"
    ],
    "en": [
      "Get your opponent something stronger to drink! What a shot!"
    ]
  },
  {
    "sk": [
      "Ty si sem prišiel ten terč zničiť?!"
    ],
    "en": [
      "Did you come here to destroy the dartboard?!"
    ]
  },
  {
    "sk": [
      "Jeden bod do stopäťdesiatky! Nádhera!"
    ],
    "en": [
      "One point short of one hundred and fifty! Beautiful!"
    ]
  },
  {
    "sk": [
      "Súper, zbaľ si šípky a choď domov!"
    ],
    "en": [
      "Opponent, pack your darts and go home!"
    ]
  },
  {
    "sk": [
      "Tak toto už hraničí s podvádzaním, haha!"
    ],
    "en": [
      "This is practically cheating, haha!"
    ]
  },
  {
    "sk": [
      "Dúfam, že máš čas rozdávať autogramy!"
    ],
    "en": [
      "I hope you've got time to sign autographs!"
    ]
  },
  {
    "sk": [
      "Súper už ľutuje, že ťa pozná."
    ],
    "en": [
      "Your opponent regrets ever meeting you."
    ]
  },
  {
    "sk": [
      "Ty máš namiesto ruky laser?"
    ],
    "en": [
      "Have you got a laser instead of an arm?"
    ]
  },
  {
    "sk": [
      "Cez päťdesiat v priemere na šípku!"
    ],
    "en": [
      "Averaging over fifty points per dart!"
    ]
  },
  {
    "sk": [
      "Takto hádzať vie len pár ľudí, wooow!"
    ],
    "en": [
      "Not many people can throw like that! Wow!"
    ]
  },
  {
    "sk": [
      "Súperovi odporúčam vypnúť štatistiky!"
    ],
    "en": [
      "I'd recommend your opponent turns off the statistics!"
    ]
  },
  {
    "sk": [
      "Neuveriteľné! Si fakt dobrý!"
    ],
    "en": [
      "Unbelievable! You're seriously good!"
    ]
  },
  {
    "sk": [
      "Jeden bod do stošesťdesiatky! Niekto trénoval."
    ],
    "en": [
      "One point short of one hundred and sixty! Somebody's been practicing!"
    ]
  },
  {
    "sk": [
      "Daj mi autogram!"
    ],
    "en": [
      "Give me your autograph!"
    ]
  },
  {
    "sk": [
      "Kto ti dovolil byť taký dobrý?!"
    ],
    "en": [
      "Who gave you permission to be this good?!"
    ]
  },
  {
    "sk": [
      "Súper už ničomu neverí, haha!"
    ],
    "en": [
      "Your opponent can't believe anything anymore, haha!"
    ]
  },
  {
    "sk": [
      "Teba by mali predávať spolu s terčom!"
    ],
    "en": [
      "You should be sold together with the dartboard!"
    ]
  },
  {
    "sk": [
      "Tak toto si zaslúži sochu pred krčmou!"
    ],
    "en": [
      "That deserves a statue outside the pub!"
    ]
  },
  {
    "sk": [
      "Súper práve stratil chuť žiť!"
    ],
    "en": [
      "Your opponent has just lost the will to live!"
    ]
  },
  {
    "sk": [
      "Ty nie si človek!"
    ],
    "en": [
      "You’re not human!"
    ]
  },
  {
    "sk": [
      "Ešte chvíľu a požiadam ťa o ruku, haha!"
    ],
    "en": [
      "Keep this up and I'll ask you to marry me, haha!"
    ]
  },
  {
    "sk": [
      "Dámy a páni, tento človek nemá zľutovanie!"
    ],
    "en": [
      "Ladies and gentlemen, this player shows absolutely no mercy!"
    ]
  },
  {
    "sk": [
      "Krásne číslo, ešte krajší výkon!"
    ],
    "en": [
      "Beautiful number, even more beautiful performance!"
    ]
  },
  {
    "sk": [
      "Preboha, skoro som prehltol mikrofón!"
    ],
    "en": [
      "Good Lord! I nearly swallowed my microphone!"
    ]
  },
  {
    "sk": [
      "Ty si monštrum!"
    ],
    "en": [
      "You’re a monster!"
    ]
  },
  {
    "sk": [
      "Ty si dnes prišiel prepísať históriu?!"
    ],
    "en": [
      "Did you come here to rewrite history?!"
    ]
  },
  {
    "sk": [
      "Ja už neviem, či mám komentovať alebo volať do telky, máme tu superstar!"
    ],
    "en": [
      "Should I keep commentating or call the television crew? We've got a superstar!"
    ]
  },
  {
    "sk": [
      "Tak toto by som nedal ani s piatimi šípkami!"
    ],
    "en": [
      "I couldn’t do that with five darts!"
    ]
  },
  {
    "sk": [
      "Päť bodov do dokonalosti! Neskutočné!"
    ],
    "en": [
      "Five points away from perfection! Incredible!"
    ]
  },
  {
    "sk": [
      "Potrebujem nového komentátora, mne odchádza hlas!"
    ],
    "en": [
      "Somebody get a new commentator! I'm losing my voice!"
    ]
  },
  {
    "sk": [
      "Tri body do maxima! To je normálne šípková pornografia!"
    ],
    "en": [
      "Three points away from perfection! This is practically darts pornography!"
    ]
  },
  {
    "sk": [
      "Dva body do maxima! Už mi tečú slzy!"
    ],
    "en": [
      "Two points away from the maximum! I'm already crying!"
    ]
  },
  {
    "sk": [
      "Preboha! Jeden jediný bod do maxima! Ja sa z teba zbláznim!"
    ],
    "en": [
      "For God's sake! One single point away from the maximum! You're driving me insane!"
    ]
  }
];
const order = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17,
  3, 19, 7, 16, 8, 11, 14, 9, 12, 5
];

const fresh = () => ({
  points: 0,
  darts: 0,
  maximums: 0,
  best: 0
});

function VictoryConfetti({height}) {
  const clocks = useRef(null);
  if (!clocks.current) clocks.current = Array.from({length:5},()=>new Animated.Value(0));
  const values = clocks.current;
  useEffect(()=>{
    const loops = values.map((value,i)=>{
      value.setValue(0);
      return Animated.loop(Animated.timing(value,{
        toValue:1,duration:2800+i*570,easing:Easing.linear,
        useNativeDriver:true,isInteraction:false
      }));
    });
    loops.forEach(loop=>loop.start());
    return ()=>loops.forEach(loop=>loop.stop());
  },[values]);
  return <View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,zIndex:9999,elevation:60,overflow:'hidden'}}>
    {Array.from({length:40},(_,i)=>{
      const clock=values[i%5];
      const phase=(Math.floor(i/5)+0.5)/8;
      const travel=height+60;
      return <Animated.View key={i} style={{position:'absolute',left:`${(i*37)%97}%`,top:-25,width:4+i%5,height:7+i%8,borderRadius:i%3===0?4:1,backgroundColor:['#FFD700','#FFF5C0','#D4AF37','#FFFFFF','#E9A82D'][i%5],opacity:.9,transform:[
        {translateY:clock.interpolate({inputRange:[0,1-phase-0.001,1-phase,1],outputRange:[phase*travel,travel,0,phase*travel]})},
        {translateX:clock.interpolate({inputRange:[0,.5,1],outputRange:[0,i%2?18:-18,0]})},
        {rotate:clock.interpolate({inputRange:[0,1],outputRange:[`${i*37}deg`,`${i*37+720}deg`]})}
      ]}}/>;
    })}
  </View>;
}

function Glow({ children, style, glowing }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!glowing) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true, isInteraction: false
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true, isInteraction: false
        })
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [glowing, anim]);

  return (
    <View style={[
      style,
      { overflow: 'hidden' }
    ]}>
      {children}

      {glowing && (
        <Animated.View
          pointerEvents="none"
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: '#D4AF37',
            opacity: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.05, 0.65]
            }),
            borderWidth: 2,
            borderColor: '#FFF5B0',
            borderRadius: 8
          }}
        >
          <Animated.View style={{
            width: 25,
            height: '150%',
            backgroundColor: '#FFFFFF88',
            transform: [
              {
                translateX: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-50, 180]
                })
              },
              { rotate: '25deg' }
            ]
          }} />
        </Animated.View>
      )}
    </View>
  );
}

function CheckoutHint({shots,t,height=110}) {
 const clock=useRef(new Animated.Value(0)).current;
 const visible=shots.length>0;
 useEffect(()=>{if(!visible)return;clock.setValue(0);const loop=Animated.loop(Animated.timing(clock,{toValue:1,duration:1050,easing:Easing.linear,useNativeDriver:true,isInteraction:false}));loop.start();return()=>loop.stop();},[visible,clock]);
 return <View pointerEvents="none" style={{flexShrink:0,gap:3,opacity:visible?1:0}}>
 <Text numberOfLines={1} adjustsFontSizeToFit style={{color:G,fontSize:10,fontWeight:'900',textAlign:'center'}}>{t('CHECKOUT','UKONČENIE')}</Text>
 {shots.slice(0,3).map((shot,i)=><View key={i} style={[lux.frame,{width:'100%',height:Math.min(i===0?30:24,(height-22)/3),justifyContent:'center'}]}><Animated.Text style={{color:'#FFF5B0',fontWeight:'900',fontSize:Math.min(i===0?22:17,(height-22)/4),textShadowColor:'#FFD700',textShadowRadius:15,textAlign:'center',opacity:clock.interpolate({inputRange:[0,.16,.33,.5,.66,.83,1],outputRange:[0,1,2,3,4,5,6].map(k=>k===i*2+1?1:.22)})}}>{shot}</Animated.Text></View>)}
 </View>;
}

function Button({
  label, onPress, selected, style, glowing, flex = 1, icon, imageIcon, large = false, hitFlash = false, steady = false
}) {
  const [pressed, setPressed] = useState(false);
  const flashTimer = useRef(null);
  useEffect(() => () => clearTimeout(flashTimer.current), []);
  const lit = selected || pressed;
  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={() => { clearTimeout(flashTimer.current); setPressed(true); flashTimer.current = setTimeout(() => setPressed(false), 150); }}
      style={{ flex: flex, minWidth: 0, minHeight: 0 }}
      activeOpacity={0.75}
    >
      <Glow
        glowing={!steady && (glowing || selected)}
        style={[
          s.btn,
          lit && s.sel,
          style
        ]}
      >
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',width:'100%',gap:6}}>
        {imageIcon ? <Image source={imageIcon} resizeMode="contain" style={{width:38,height:38}}/> : icon ? <Text style={{fontSize:large?26:15,color:selected?'#080808':G}}>{icon}</Text> : null}
        <Text
  numberOfLines={1}
  adjustsFontSizeToFit
  style={[
    s.bt, {flexShrink:1}, large && {fontSize:20},
    lit && { color: '#080808' }
  ]}
>
  {label}
</Text>
        </View>
        {pressed && <View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,borderWidth:2,borderColor:"#FFF5B0",backgroundColor:"#FFD70033",borderRadius:8}}/>}
      </Glow>
    </TouchableOpacity>
  );
}

const heatColors=['#245BD8','#249DD9','#25BB95','#78C943','#E2CF28','#F5A623','#F36B22','#E92D32'];
const heatMax=hits=>{const counts={};for(const h of hits)if(h.n){const k=`${h.n}-${h.m}`;counts[k]=(counts[k]||0)+1;}return Math.max(1,...Object.values(counts));};
const heatColor=(n,max)=>{const x=max<=1?0:Math.max(0,Math.min(7,(n-1)/(max-1)*7));const i=Math.min(6,Math.floor(x));const f=x-i;const a=parseInt(heatColors[i].slice(1),16),b=parseInt(heatColors[i+1].slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((a>>k)&255)*(1-f)+((b>>k)&255)*f).toString(16).padStart(2,'0')).join('');};
function Board({ hits = [], size, heat = false, thermal = false, diffuse = false }) {
  const flash=useRef(new Animated.Value(1)).current;
  const lastHit=heat?null:hits[hits.length-1]?.n;
  useEffect(()=>{flash.setValue(1);if(!lastHit)return;const loop=Animated.loop(Animated.sequence([Animated.timing(flash,{toValue:.25,duration:220,useNativeDriver:true,isInteraction:false}),Animated.timing(flash,{toValue:1,duration:220,useNativeDriver:true,isInteraction:false})]));loop.start();return()=>loop.stop();},[flash,lastHit,hits.length]);
  const c = size / 2;
  const circle = (r, color, border = color) => <View style={{position:'absolute', left:c-r, top:c-r, width:2*r, height:2*r, borderRadius:r, backgroundColor:color, borderWidth:1, borderColor:border}} />;
  const sectors = (radius, inner, outer, band) => order.map((n,i) => {
    const angle = i*18;
    const color = i%2 ? inner : outer;
    // Narrow radial strips approximate filled wedges without extra dependencies.
    return <View key={`${band}-${n}`} style={{position:'absolute',left:0,top:0,width:size,height:size,transform:[{rotate:`${angle}deg`}]}}>
      {Array.from({length:Math.max(1,Math.ceil(radius*c/4))},(_,j)=>{
        const r = radius*c-j*4;
        if(r<=0) return null;
        const w = 2*r*Math.tan(Math.PI/20)+0.7;
        return <View key={j} style={{position:'absolute',left:c-w/2,top:c-r,width:w,height:4.4,backgroundColor:color}}/>;
      })}
    </View>;
  });
  const groups = {};
  hits.forEach(h=>{if(h.n){const k=`${h.n}-${h.m}`; groups[k]=(groups[k]||0)+1;}});
  const peak = heatMax(hits);
  const dots = heat ? Object.entries(groups).map(([k,count])=>{const [n,m]=k.split('-').map(Number);return {n,m,count};}) : hits;
  return <View pointerEvents="none" style={{width:size,height:size,alignSelf:'center',borderRadius:c,backgroundColor:'#080808',elevation:5}}>
    {circle(c-1,'#080808','#C4A66B')}
    {circle(c*.985,'#242424','#66615A')}
    {circle(c*.965,'#101010','#080808')}
    {circle(c*.88,'#333','#777')}
    {sectors(.84,'#E5D2A4','#242424','outer')}
    {sectors(.84,'#187343','#A62B35','double')}
    {sectors(.76,'#E5D2A4','#242424','single')}
    {sectors(.50,'#187343','#A62B35','triple')}
    {sectors(.42,'#E5D2A4','#242424','inner')}
    {[.84,.76,.50,.42].map(r=><View key={r} style={{position:'absolute',left:c-c*r,top:c-c*r,width:2*c*r,height:2*c*r,borderRadius:c*r,borderWidth:1.6,borderColor:'#D6D2C9'}}/>)}
    {order.map((n,i)=>{const a=i*18+9;return <View key={`wire-${n}`} style={{position:'absolute',left:0,top:0,width:size,height:size,transform:[{rotate:`${a}deg`}]}}><View style={{position:'absolute',left:c-1,top:c*.16,width:2,height:c*.755,backgroundColor:'#35332F'}}/><View style={{position:'absolute',left:c-.65,top:c*.16,width:1,height:c*.755,backgroundColor:'#DAD6CB'}}/></View>;})}
    {order.map((n,i)=>{const a=i*Math.PI/10-Math.PI/2;return <Animated.Text key={n} style={{opacity:lastHit===n?flash:1,position:'absolute',left:c+Math.cos(a)*c*.94-9,top:c+Math.sin(a)*c*.94-7,width:18,textAlign:'center',color:lastHit===n?'#FFE58A':'#F4E9CD',fontSize:Math.max(8,size*.045),fontWeight:'bold'}}>{n}</Animated.Text>;})}
    {circle(c*.085,'#187343','#B5B5A0')}{circle(c*.035,'#B52332','#B5B5A0')}
    {dots.map((h,i)=>{if(!h.n)return null;const same=heat?0:dots.slice(0,i).filter(x=>x.n===h.n&&x.m===h.m).length;const a=h.n===25?same*2.1:order.indexOf(h.n)*Math.PI/10-Math.PI/2+[0,-.08,.08][same%3];const r=c*(h.n===25?(h.m===2?.015:.06):h.m===2?.80:h.m===3?.46:.62);const d=heat?Math.min(25,10+Math.sqrt(h.count)*3):10;if(diffuse){const q=peak===1?1:h.count/peak;const color=heatColor(h.count,peak);const spread=size*(.045+.045*Math.sqrt(q));return <View key={i} style={{position:'absolute',left:c+Math.cos(a)*r-spread,top:c+Math.sin(a)*r-spread,width:spread*2,height:spread*2,alignItems:'center',justifyContent:'center'}}>{Array.from({length:9},(_,j)=><View key={j} style={{position:'absolute',width:spread*2*(1-j/10),height:spread*2*(1-j/10),borderRadius:spread*(1-j/10),backgroundColor:color,opacity:.08+.035*j}}/>)}</View>;}return <View key={i} style={{position:'absolute',left:c+Math.cos(a)*r-d/2,top:c+Math.sin(a)*r-d/2,width:d,height:d,borderRadius:d/2,backgroundColor:thermal?heatColor(h.count,heatMax(hits)):heat?'#E7A920DD':'#FFE58A',borderWidth:1,borderColor:'#FFF',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:heat?9:7,color:'#111',fontWeight:'bold'}}>{heat?h.count:i+1}</Text></View>;})}
  </View>;
}

function AverageChart({ values, t, label, compact = false }) {
  const best = Math.max(0, ...values.map(v=>v.value));
  const max = Math.max(60, Math.ceil(best/20)*20);
  return <View style={{marginVertical:3}}>
    <Text style={{color:G,fontSize:12,fontWeight:"bold",textAlign:"center"}}>{label}</Text>
    {!values.length ? <Text style={s.sub}>{t('No completed legs yet','Zatiaľ žiadne dokončené legy')}</Text> :
    <ScrollView horizontal showsHorizontalScrollIndicator>
      <View style={{flexDirection:'row',alignItems:'flex-end',paddingTop:2}}>
        <View style={{height:compact?48:72,justifyContent:'space-between',paddingRight:6}}>{[max,max/2,0].map(v=><Text key={v} style={{color:G,fontSize:10}}>{v}</Text>)}</View>
        {values.map((v,i)=><View key={i} style={{width:58,alignItems:'center'}}>
          <View style={{height:compact?58:88,justifyContent:'flex-end',alignItems:'center'}}>{best>0 && v.value===best && <Text style={{fontSize:12}}>👑</Text>}<Text style={{color:'#FFE58A',fontSize:11,fontWeight:'bold'}}>{v.value.toFixed(2)}</Text><Glow glowing={best>0 && v.value===best} style={{width:30,height:Math.max(2,v.value/max*(compact?30:50)),backgroundColor:best>0&&v.value===best?'#FFE58A':G,borderRadius:4}}/></View>
          <Text style={{color:G,fontSize:10,marginTop:4}}>{v.label}</Text>
        </View>)}
      </View>
    </ScrollView>}
  </View>;
}
function ProgressChart({values,t,label,mode="none",compact=false}) {
  const [width,setWidth]=useState(280);
  const clean=values.filter(v=>Number.isFinite(v.value));
  const max=Math.max(20,Math.ceil(Math.max(0,...clean.map(v=>v.value))/20)*20);
  const first=clean[0]?.value, last=clean[clean.length-1]?.value;
  const change=clean.length>1?last-first:null;
  const best=Math.max(0,...clean.map(v=>v.value));
  const w=Math.max(width,clean.length*48+48), h=compact?48:85;
  const pts=clean.map((v,i)=>({x:24+i*(w-48)/Math.max(1,clean.length-1),y:15+h*(1-v.value/max)}));
  return <View style={[s.panel,{padding:6,marginVertical:4}]} onLayout={e=>setWidth(Math.max(100,e.nativeEvent.layout.width-14))}>
    <Text style={s.title}>{label}</Text>
    {mode==='delta'&&<View style={{borderWidth:2,borderColor:G,borderRadius:10,padding:5}}><Text style={{color:change==null?G:change<0?'#EF6666':change>0?'#42C76A':G,fontSize:21,fontWeight:'900',textAlign:'center'}}>{change==null?'–':`${change>0?'↗ +':change<0?'↘ ':''}${change.toFixed(1)} ${t('PTS','BODOV')}`}</Text><Text style={s.sub}>{t('First to latest match • 3-dart average','Prvý až posledný zápas • priemer troch šípok')}</Text></View>}
    {!clean.length?<Text style={s.sub}>{t('No matches','Žiadne zápasy')}</Text>:<ScrollView horizontal showsHorizontalScrollIndicator><View style={{width:w,height:h+43}}>
      {[0,.5,1].map(q=><View key={q} style={{position:'absolute',top:15+h*(1-q),left:0,right:0,borderTopWidth:1,borderColor:'#51431E'}}/>)}
      {pts.slice(1).map((b,j)=>{const a=pts[j],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);return <View key={j} style={{position:'absolute',left:(a.x+b.x-len)/2,top:(a.y+b.y)/2-1.5,width:len,height:3,borderRadius:2,backgroundColor:mode==='delta'?G:dy<0?'#42C76A':dy>0?'#EF6666':G,transform:[{rotate:`${Math.atan2(dy,dx)}rad`}]}}/>;})}
      {pts.map((a,i)=><View key={i} style={{position:'absolute',left:a.x-4,top:a.y-4,width:8,height:8,borderRadius:4,backgroundColor:'#FFE58A'}}/>)}
      {pts.map((a,i)=>(mode!=='delta'||i===0||i===pts.length-1||i===clean.findIndex(v=>v.value===best))&&<Text key={i} style={{position:'absolute',left:a.x-22,top:a.y-19,width:44,textAlign:'center',color:'#FFE58A',fontSize:10,fontWeight:'900'}}>{clean[i].value===best?'♛ ':''}{mode!=='delta'||i===0||i===pts.length-1?clean[i].value.toFixed(1):''}</Text>)}
      {clean.map((v,i)=><Text key={i} numberOfLines={1} adjustsFontSizeToFit style={{position:'absolute',left:Math.max(0,pts[i].x-24),top:h+22,width:48,color:G,fontSize:9,textAlign:'center'}}>{v.label}</Text>)}
    </View></ScrollView>}
  </View>;
}
function MatchCalendar({archive,t,selected,setSelected,month,setMonth,onMatch,cellHeight=28,locked=false}) {
  const date=new Date(month.year,month.month,1);
  const offset=(date.getDay()+6)%7;
  const days=new Date(month.year,month.month+1,0).getDate();
  const key=d=>`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const grouped={};
  archive.forEach(m=>{const d=new Date(m.finishedAt);if(!isNaN(d.getTime()))(grouped[key(d)] ||= []).push(m);});
  const move=n=>{const d=new Date(month.year,month.month+n,1);setMonth({year:d.getFullYear(),month:d.getMonth()});setSelected(null);};
  return <View style={[s.panel,{padding:5,gap:3}]}>
    <View style={{flexDirection:'row',alignItems:'center',gap:6}}><Button label="‹" onPress={()=>move(-1)}/><Text style={{flex:3,color:G,textAlign:'center',fontWeight:'bold'}}>{date.toLocaleDateString(t('en-GB','sk-SK'),{month:'long',year:'numeric'})}</Text><Button label="›" onPress={()=>move(1)}/></View>
    <View style={{flexDirection:'row',flexWrap:'wrap'}}>
    {t('Mo Tu We Th Fr Sa Su','Po Ut St Št Pi So Ne').split(' ').map(d=><Text key={d} style={{width:'14.285%',textAlign:'center',color:G,paddingVertical:2,fontSize:11}}>{d}</Text>)}
    {Array.from({length:offset+days},(_,i)=>{const day=i-offset+1;if(day<1)return <View key={i} style={{width:'14.285%'}}/>;const k=key(new Date(month.year,month.month,day));const count=grouped[k]?.length||0;return <TouchableOpacity key={i} onPress={()=>setSelected(k)} style={{width:'14.285%',padding:1}}><Glow glowing={selected===k} style={{height:cellHeight,borderRadius:6,borderWidth:1,borderColor:count?G:'#333',backgroundColor:selected===k?'#80651A':count?'#302817':'#151515',alignItems:'center',justifyContent:'center'}}><Text style={{color:'#FFE58A',fontWeight:'bold',fontSize:12}}>{day}</Text>{count>0&&<Text style={{color:'#FFF',fontSize:9}}>{count}</Text>}</Glow></TouchableOpacity>;})}
    </View>
    {selected&&<View style={[lux.frame,{padding:9,marginVertical:6}]}><PulseNumber size={18} value={`${selected.split('-').reverse().map((v,i)=>i===1?Number(v)+1:v).join('. ')} • ${(grouped[selected]||[]).length} ${t('matches','zápasov')}`}/></View>}
    {(grouped[selected]||[]).slice().sort((a,b)=>b.finishedAt-a.finishedAt).map(m=><View key={m.id} style={[lux.frame,{padding:6,gap:3,marginBottom:4}]}><Text style={s.sub}>{new Date(m.finishedAt).toLocaleTimeString()} • {m.gameMode}</Text><View style={{minHeight:44,height:44,flexShrink:0}}><Button steady label={`${locked?"🔒 ":""}${m.playerNames.join(' / ')} • ${m.legs.join(':')}`} onPress={()=>onMatch(m)}/></View></View>)}
    {!selected&&<Text style={s.sub}>{t('Select a day','Vyber deň')}</Text>}
  </View>;
}
function namedPlayer(m,i){return Array.isArray(m.namedPlayers)?m.namedPlayers[i]===true:!!m.playerNames?.[i]?.trim()&&!/^PLAYER\s+[1-6]$/i.test(m.playerNames[i].trim());}
function completedPlayer(m,i){return namedPlayer(m,i) && !m.abandoned && m.winner!=null && ((m.placements||[]).includes(i)||(m.legs?.[i]||0)>=(m.legsToWin||1));}
function resultOrder(record){const fixed=record.placements || (record.winner==null?[]:[record.winner]);return [...fixed,...record.playerNames.map((_,i)=>i).filter(i=>!fixed.includes(i)).sort((a,b)=>record.scores[a]-record.scores[b]||record.legs[b]-record.legs[a]||a-b)];}
function WinRing({value}){return <View style={{width:36,height:36,borderRadius:18,borderWidth:2,borderColor:'#28E65D',alignItems:'center',justifyContent:'center'}}><Text style={{color:'#28E65D',fontWeight:'900',fontSize:15}}>{value}</Text></View>;}

function eliteRows(record,index,archive,period,now=Date.now(),mode="days") {
  if(!namedPlayer(record,index))return [];
  const name=record.playerNames[index].trim().toLowerCase();
  const archived=archive.find(m=>m.id===record.id);
  const selected=record.finishedAt?record:archived;
  const cutoff=new Date(now); cutoff.setDate(cutoff.getDate()-period);
  const rows = [...archive.filter(m=>m.id!==record.id),...(selected?[selected]:[])].filter(m=>m.finishedAt&&(mode==="matches"||!period||Number(m.finishedAt)>=cutoff.getTime())).sort((a,b)=>a.finishedAt-b.finishedAt).flatMap(m=>m.playerNames.flatMap((n,i)=>n.trim().toLowerCase()===name&&m.stats[i]&&completedPlayer(m,i)?[{m,i,stat:m.stats[i],turns:(m.turns||[]).filter(x=>x.player===i)}]:[]));
  return mode==="matches"&&period?rows.slice(-period):rows;
}
function firstNineAverages(turns){const legs={};for(const v of turns){const l=legs[v.leg]||(legs[v.leg]={n:0,p:0});for(const h of v.hits||[]){if(l.n>=9)break;l.n++;if(!v.bust)l.p+=h.n*h.m;}}return Object.values(legs).filter(l=>l.n===9).map(l=>l.p/3);}
function recordedCheckout(turns, gameMode) {
  const remainingByLeg = {};
  let chances=0, finishes=0, finishes100=0;
  for (const turn of turns) {
    const start=turn.startScore??remainingByLeg[turn.leg]??Number(gameMode);
    let left=start;
    for (const h of turn.hits||[]) {
      if(left===50||(left>=2&&left<=40&&left%2===0)) chances++;
      left-=h.n*h.m;
      if(left===0&&h.m===2&&!turn.bust){finishes++;if(turn.points>=100)finishes100++;break;}
      if(left<=1)break;
    }
    remainingByLeg[turn.leg]=turn.bust?start:start-turn.points;
  }
  return {chances,finishes,finishes100};
}
function EliteAnalytics({rows,t,width,preview=false,tab}) {
  const avgPulse=useRef(new Animated.Value(1)).current;
  useEffect(()=>{if(tab!=='stats')return; const loop=Animated.loop(Animated.sequence([Animated.timing(avgPulse,{toValue:.45,duration:650,useNativeDriver:true,isInteraction:false}),Animated.timing(avgPulse,{toValue:1,duration:650,useNativeDriver:true,isInteraction:false})]));loop.start();return ()=>{loop.stop();avgPulse.setValue(1);};},[avgPulse,tab]);
  const [rivalSelection,setRivalSelection]=useState(null);
  const turns=rows.flatMap(r=>r.turns), hits=turns.flatMap(x=>x.hits||[]), landed=hits.filter(h=>h.n>0);
  const total=rows.reduce((a,r)=>a+r.stat.darts,0), points=rows.reduce((a,r)=>a+r.stat.points,0);
  const pct=(n,d)=>d?(100*n/d).toFixed(1)+'%':'–';
  const first=rows.flatMap(r=>firstNineAverages(r.turns));
  const bestLeg=rows.flatMap(r=>(r.m.legStats||[]).filter(l=>l.winner===r.i).map(l=>l.stats[r.i].darts).filter(d=>d>=Math.ceil((Number(r.m.gameMode)||301)/60))).filter(Boolean);
  const counts={};landed.forEach(h=>{const k=(h.n===25?(h.m===2?'DB':'BULL'):(h.m===2?'D':h.m===3?'T':'')+h.n);counts[k]=(counts[k]||0)+1;});
  const ranked=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
  const rivals={};rows.forEach(({m,i})=>m.playerNames.forEach((n,j)=>{if(j===i||!completedPlayer(m,j))return;const k=n.trim().toLowerCase();const r=rivals[k]||(rivals[k]={n,w:0,l:0,u:0,g:0,items:[]});r.g++;const completed=(m.legs||[]).map((x,i)=>(m.placements||[]).includes(i)||x>=(m.legsToWin||1));let outcome='u';if(m.winner===i)outcome='w';else if(m.winner===j)outcome='l';else if(completed[i]&&completed[j])outcome=resultOrder(m).indexOf(i)<resultOrder(m).indexOf(j)?'w':'l';r[outcome]++;r.items.push({m,outcome});}));
  const selectedRival=rivalSelection?rivals[rivalSelection.key]:null;
  const selectedMatches=selectedRival?selectedRival.items.filter(x=>rivalSelection.kind==='g'||x.outcome===rivalSelection.kind).slice().reverse():[];
  const wins=rows.filter(r=>r.m.winner===r.i).length;
  const losses=rows.filter(r=>r.m.winner!=null&&r.m.winner!==r.i).length;
  const completeHistory=rows.length>0&&rows.every(r=>r.turns.reduce((n,x)=>n+(x.hits||[]).length,0)===r.stat.darts);
  const checkoutTotals=rows.map(r=>recordedCheckout(r.turns,r.m.gameMode));
  const finishes100=checkoutTotals.reduce((n,r)=>n+r.finishes100,0);
  const doubleChances=checkoutTotals.reduce((n,r)=>n+r.chances,0);
  const doubleFinishes=checkoutTotals.reduce((n,r)=>n+r.finishes,0);
  const scored=n=>completeHistory?turns.filter(x=>!x.bust&&x.points>=n).length:'–';
  const metrics=[
    [t('Matches played','Odohraté zápasy'),rows.length],
    [t('Wins / Losses / Unfinished','Výhry / Prehry / Nedokončené'),`${wins} / ${losses} / ${rows.length-wins-losses}`],
    [t('Win rate','Úspešnosť výhier'),pct(wins,wins+losses)],
    [t('Legs won','Vyhraté legy'),rows.reduce((n,r)=>n+(r.m.legs?.[r.i]||0),0)],
    [t('Darts thrown','Hodené šípky'),total],
    ['TOTAL 3-DART AVG',total?(3*points/total).toFixed(2):'–'],
    ['FIRST 9 AVG',completeHistory&&first.length?(first.reduce((a,b)=>a+b,0)/first.length).toFixed(2):'–'],
    [t('Trebleless visits','Kolá bez triplu'),completeHistory?pct(turns.filter(x=>!(x.hits||[]).some(h=>h.n>0&&h.m===3)).length,turns.length):'–'],
    ['100+',scored(100)],['120+',scored(120)],['140+',scored(140)],
    ['180s',rows.reduce((n,r)=>n+(r.stat.maximums||0),0)],
    [t('Highest out','Najvyššie zavretie'),Math.max(0,...rows.map(r=>r.m.highestCheckout?.[r.i]||0))],
    [t('100+ finishes','Zavretia 100+'),completeHistory&&rows.every(r=>(r.m.highestCheckout?.[r.i]||0)<100||r.turns.some(v=>!v.bust&&v.points>=100&&v.hits?.[v.hits.length-1]?.m===2))?finishes100:'–'],
    [t('CHECKOUT %','ZAVRETIE %'),completeHistory?pct(doubleFinishes,doubleChances):'–'],
    [t('Best leg (darts)','Najlepší leg (šípky)'),bestLeg.length?Math.min(...bestLeg):'–'],
    [t('DOUBLE HIT %','DOUBLE ZÁSAHY %'),pct(landed.filter(h=>h.m===2).length,hits.length)],
    [t('TRIPLE HIT %','TRIPLE ZÁSAHY %'),pct(landed.filter(h=>h.m===3).length,hits.length)],
    ['BEST 3-DART AVG',rows.some(r=>r.stat.darts>0)?Math.max(...rows.map(r=>r.stat.darts?3*r.stat.points/r.stat.darts:0)).toFixed(2):'–'],
    [t('HIGHEST SCORE','NAJVYŠŠÍ NÁHOD'),Math.max(0,...rows.map(r=>r.m.highestScore?.[r.i]??r.stat.best??0))],
    ...[301,501].map(mode=>{const ds=rows.filter(r=>Number(r.m.gameMode)===mode).flatMap(r=>(r.m.legStats||[]).filter(l=>l.winner===r.i).map(l=>l.stats[r.i]?.darts).filter(d=>d>0));return [`BEST LEG ${mode}`,ds.length?Math.min(...ds):'–'];}),
    ['BEST LEG AVG',(()=>{const a=rows.flatMap(r=>(r.m.legStats||[]).map(l=>l.stats[r.i]).filter(v=>v?.darts>0).map(v=>3*v.points/v.darts));return a.length?Math.max(...a).toFixed(2):'–';})()],
    ['BEST FIRST 9 AVG',completeHistory&&first.length?Math.max(...first).toFixed(2):'–'],
    ['WIN STREAK',(()=>{let n=0,b=0;for(const r of rows){if(r.m.winner===r.i)b=Math.max(b,++n);else if(r.m.winner!=null)n=0;}return b;})()],
    ['WHITEWASH',rows.filter(r=>r.m.winner===r.i&&r.m.legsToWin>1&&r.m.playerNames.length>1&&r.m.legs.every((v,j)=>j===r.i||v===0)).length], ['60+',scored(60)]
  ];
  return <View style={[s.panel,{padding:9,gap:8,marginTop:8}]}>
    <Text style={[s.title,{fontSize:19}]}>♛ ELITE ANALYTICS</Text>


    {!rows.length&&<Text style={s.sub}>{t('No matches in this period','Žiadne zápasy v tomto období')}</Text>}
    {tab==='stats'&&<><View style={{backgroundColor:'#100E09',borderWidth:1,borderColor:'#A88735',borderRadius:12,padding:7,gap:6}}><Text style={{color:'#FFE58A',fontSize:15,fontWeight:'900',textAlign:'center'}}>{t('PERSONAL RECORDS','OSOBNÉ REKORDY')}</Text>{[[t('MATCH PERFORMANCE','VÝKON V ZÁPASOCH'),[0,1,3,4,5,18,6,23,20,21,22,24,25,2]],[t('SCORING POWER','BODOVANIE'),[7,8,9,10,11,15,19,26]],[t('FINISHING & ACCURACY','ZAVRETIA A PRESNOSŤ'),[12,13,14,16,17]]].map(([heading,indices])=><View key={heading} style={{backgroundColor:'#1C170E',borderColor:'#80652A',borderWidth:1,borderBottomWidth:3,borderRadius:8,padding:5,gap:3}}><Text style={{color:G,fontSize:10,fontWeight:'900',textAlign:'center'}}>{heading}</Text><View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:4}}>{indices.map(j=>{const [l,v]=metrics[j];return <View key={l} style={{width:j===14?'100%':'49%',backgroundColor:'#100F0C',borderColor:j===14?'#D4AF37':'#594820',borderWidth:1,borderBottomWidth:2,borderRadius:6,paddingVertical:4,paddingHorizontal:3,alignItems:'center'}}><Text style={{color:'#D8C9A6',fontSize:10,fontWeight:'700',textAlign:'center'}}>{l}</Text><Animated.Text style={{opacity:j===18?avgPulse:1,color:j===2||j===14?'#62D98B':'#FFE58A',fontSize:j===14?24:17,fontWeight:'900',textAlign:'center'}}>{v}</Animated.Text>{j===14&&<Text style={{color:'#BBAA80',fontSize:10,textAlign:'center'}}>{completeHistory?`${doubleFinishes} / ${doubleChances} ${t('recorded opportunities','zaznamenaných príležitostí')}`:'–'}</Text>}</View>})}</View></View>)}<Text style={{color:'#BBAA80',fontSize:10}}>{t('100+/120+/140+ overlap. Checkout % = successful finishes / recorded darts with a direct double finish available.','100+/120+/140+ sa prekrývajú. Checkout % = úspešné zavretia / zaznamenané šípky pri možnom priamom zavretí.')}</Text>{!completeHistory&&rows.length>0&&<Text style={{color:'#BBAA80',fontSize:10}}>{t('Some historical dart data is missing.','Niektoré historické údaje o šípkach chýbajú.')}</Text>}</View></>}{tab==='graphs'&&<><Text style={s.title}>{t('SCORING BREAKDOWN','ROZDELENIE SKÓRE')}</Text>{[[0,19],[20,39],[40,59],[60,99],[100,139],[140,179],[180,180]].map(([lo,hi])=>{const count=turns.filter(x=>x.points>=lo&&x.points<=hi).length;return <View key={lo} style={{flexDirection:'row',alignItems:'center',gap:6,marginVertical:3}}><Text style={{color:G,width:70}}>{lo===hi?lo:`${lo}–${hi}`}</Text><View style={{flex:1,height:12,backgroundColor:'#302817',borderRadius:5}}><View style={{width:`${100*count/Math.max(1,turns.length)}%`,height:12,backgroundColor:G,borderRadius:5}}/></View><Text style={{color:G,width:38,textAlign:'right'}}>{count}×</Text></View>})}<View style={[s.panel,{alignItems:'center',padding:8}]}><Text style={s.title}>{t('TOTAL DARTS THROWN','CELKOVÝ POČET HODENÝCH ŠÍPOK')}</Text><Text style={{color:'#FFE58A',fontSize:26,fontWeight:'900'}}>{total}</Text></View><PointDistribution turns={turns} t={t} overall/></>}
    {tab==='heat'&&<><Board hits={hits} size={Math.min(width-65,310)} heat thermal diffuse/><View style={{flexDirection:'row',height:9,borderRadius:4,overflow:'hidden'}}>{Array.from({length:40},(_,i)=><View key={i} style={{flex:1,backgroundColor:heatColor(i+1,40)}}/>)}</View><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={s.sub}>1</Text><Text style={s.sub}>{heatMax(hits)}</Text></View><Text style={s.title}>{t('TOP SEGMENTS','NAJČASTEJŠIE ZÁSAHY')}</Text><Text style={s.sub}>({t('Total darts','Celkový počet šípok')}: {total})</Text>{ranked.slice(0,8).map(([k,n])=><View key={k} style={{flexDirection:'row',alignItems:'center',gap:8}}><Text style={{color:G,width:42,fontWeight:'bold'}}>{k}</Text><View style={{flex:1,height:8,backgroundColor:'#292929',borderRadius:4}}><View style={{width:`${100*n/ranked[0][1]}%`,height:8,backgroundColor:heatColor(n,heatMax(hits)),borderRadius:4}}/></View><Text style={{color:'#EEE'}}>{n} · {pct(n,total)}</Text></View>)}<Text style={s.sub}>{t('Estimated segment centers, not measured dart coordinates.','Približné stredy segmentov, nie merané pozície šípok.')}</Text></>}
    {tab==='rivals'&&<><Text style={s.title}>{t('VS PLAYER','PROTI HRÁČOVI')}</Text>{Object.values(rivals).sort((a,b)=>b.g-a.g).map(r=><View key={r.n} style={[s.panel,{padding:7,borderColor:G,borderBottomWidth:4,backgroundColor:'#19150D'}]}><Text style={{color:'#FFE58A',fontWeight:'900',fontSize:17,marginBottom:5}}>{r.n}</Text><View style={{flexDirection:'row',gap:3}}>{[[t('MATCHES','ZÁPASY'),r.g,G,'g'],[t('WINS','VÝHRY'),r.w,'#42C76A','w'],[t('LOSSES','PREHRY'),r.l,'#EF6666','l'],[t('UNFINISHED','NEDOKONČ.'),r.u,G,'u']].map(([label,value,color,kind])=><TouchableOpacity onPress={()=>setRivalSelection({key:r.n.trim().toLowerCase(),kind,label})} key={label} style={[s.btn,{flex:1,minWidth:0,padding:4,borderBottomWidth:4,backgroundColor:'#211B0D'}]}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:G,fontWeight:'900',fontSize:10,textAlign:'center',width:'100%'}}>{label}</Text><Text style={{color,fontSize:23,fontWeight:'900',textAlign:'center'}}>{value}</Text></TouchableOpacity>)}</View></View>)}{selectedRival&&<View style={[s.panel,{padding:8,gap:6}]}><Text style={s.title}>{selectedRival.n} • {rivalSelection.label} ({selectedMatches.length})</Text><View style={{height:36}}><Button label={t('CLOSE LIST','ZAVRIEŤ ZOZNAM')} onPress={()=>setRivalSelection(null)}/></View>{!selectedMatches.length&&<Text style={s.sub}>{t('No matches','Žiadne zápasy')}</Text>}{selectedMatches.map(({m,outcome},i)=><View key={`${m.id}-${i}`} style={[s.panel,{padding:8,gap:4}]}><Text style={s.sub}>{new Date(m.finishedAt).toLocaleString()} • {m.gameMode}</Text><Text style={{color:'#FFE58A',fontWeight:'bold',textAlign:'center'}}>{m.playerNames.join(' / ')} • {(m.legs||[]).join(':')}</Text><Text style={{color:outcome==='w'?'#42C76A':outcome==='l'?'#EF6666':G,textAlign:'center'}}>{outcome==='w'?t('WIN','VÝHRA'):outcome==='l'?t('LOSS','PREHRA'):t('UNFINISHED','NEDOKONČENÉ')}</Text></View>)}</View>}</>}
  </View>;
}

function PointDistribution({turns,t,overall=false}) {
  const values=[0,0,0];
  for(const turn of turns){
    const hs=turn.hits||[];
    if(turn.bust || hs.reduce((sum,h)=>sum+h.n*h.m,0)!==turn.points) continue;
    for(const h of hs) if(h.n>0 && [1,2,3].includes(h.m)) values[h.m-1]+=h.n*h.m;
  }
  const total=values.reduce((a,b)=>a+b,0), colors=['#D4AF37','#28E65D','#FF4949'];
  const pulse=useRef(new Animated.Value(1)).current;
  useEffect(()=>{const a=Animated.loop(Animated.sequence([Animated.timing(pulse,{toValue:.65,duration:650,useNativeDriver:true,isInteraction:false}),Animated.timing(pulse,{toValue:1,duration:650,useNativeDriver:true,isInteraction:false})]));a.start();return()=>a.stop();},[pulse]);
  return <View style={[s.panel,{padding:5,gap:3,borderColor:G,borderTopColor:'#FFE9A0',borderBottomWidth:4,marginVertical:3}]}>
    <Text style={[s.title,{fontSize:12,textAlign:'center'}]}>{overall?t('OVERALL POINT DISTRIBUTION','CELKOVÉ BODOVÉ ROZLOŽENIE'):t('POINT DISTRIBUTION','BODOVÉ ROZLOŽENIE')}</Text>
    <View style={{flexDirection:'row',gap:4}}>{['SINGLE','DOUBLE','TRIPLE'].map((label,i)=><View key={label} style={{flex:1,borderWidth:1,borderColor:colors[i],borderRadius:6,alignItems:'center',padding:2}}><Text style={{color:colors[i],fontSize:10,fontWeight:'900'}}>{label}</Text><Text style={{color:colors[i],fontSize:17,fontWeight:'900'}}>{total?(100*values[i]/total).toFixed(1)+'%':'–'}</Text><Text style={{color:colors[i],fontSize:10}}>{values[i]} {t('pts','bodov')}</Text></View>)}</View>
    <View style={{height:12,flexDirection:'row',overflow:'hidden',borderRadius:6,backgroundColor:'#302817'}}>{total>0&&values.map((v,i)=><View key={i} style={{width:`${100*v/total}%`,backgroundColor:colors[i]}}/>)}</View>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:6}}><Text style={[s.sub,{fontSize:10}]}>{t('Total recorded points','Celkové zaznamenané body')}</Text><Animated.Text style={{opacity:pulse,color:'#FFE58A',fontSize:19,fontWeight:'900'}}>{total}</Animated.Text></View>
    {!total&&<Text style={s.sub}>{t('No recorded scoring turns','Žiadne zaznamenané bodované kolá')}</Text>}
  </View>;
}

function FitMatch({children,height,width}) {
  const [natural,setNatural]=useState(0);
  const scale=natural>0?Math.min(1,height/natural):1;
  return <View style={{flex:1,overflow:"hidden",alignItems:"center"}}><View onLayout={e=>setNatural(e.nativeEvent.layout.height)} style={{position:"absolute",top:0,width:width/Math.max(.4,scale),transform:[{translateY:-(natural*(1-scale))/2},{scale}]}}>{children}</View></View>;
}
function PlayerDetail({ record, index, t, width, archive, bodyHeight, elite, preview=false, onPrevious, onNext, hideName=false, onBestMatch }) {
  const turns=(record.turns||[]).filter(x=>x.player===index);
  const hits=[...turns.flatMap(x=>x.hits||[]), ...(record.active===index ? record.hits||[] : [])];
  const playerName=record.playerNames[index];
  const key=playerName.trim().toLowerCase();
  const stat=record.stats[index];
  const [period,setPeriod]=useState(0);
  const [tab,setTab]=useState('heat');
  const [filterMode,setFilterMode]=useState("days");
  const rows=eliteRows(record,index,archive,period,Date.now(),filterMode);
  const totalDarts=rows.reduce((a,r)=>a+r.stat.darts,0);
  const totalPoints=rows.reduce((a,r)=>a+r.stat.points,0);
  const periodLabel=period?`${period} ${filterMode==="days"?t("DAYS","DNÍ"):t("MATCHES","ZÁPASOV")}`:t("ALL MATCHES","VŠETKY ZÁPASY");
  const allHits=rows.flatMap(r=>r.turns.flatMap(x=>x.hits||[]));
  const mapSize=elite?Math.max(60,Math.min(145,Math.floor((width-56)/2))):Math.max(145,Math.min(width-44,220,Math.floor(bodyHeight*.35)));
  const progress=rows.filter(r=>r.stat.darts>0).map(r=>({label:new Date(r.m.finishedAt).toLocaleDateString(t('en-GB','sk-SK'),{day:'2-digit',month:'2-digit'}),value:3*r.stat.points/r.stat.darts}));
  const bestMatch=rows.filter(r=>r.stat.darts>0).map(r=>({match:r.m,index:r.i,value:3*r.stat.points/r.stat.darts})).reduce((best,v)=>!best||v.value>best.value?v:best,null);
  const legs=rows.flatMap(r=>(r.m.legStats||[]).filter(l=>l.stats[r.i]?.darts>0).map(l=>({label:`LEG ${l.leg}`,value:3*l.stats[r.i].points/l.stats[r.i].darts})));
  const ranking=resultOrder(record);
  const place=record.winner==null?'–':ranking.indexOf(index)+1;
  const pulse=useRef(new Animated.Value(1)).current;
  useEffect(()=>{const loop=Animated.loop(Animated.sequence([Animated.timing(pulse,{toValue:.45,duration:650,useNativeDriver:true,isInteraction:false}),Animated.timing(pulse,{toValue:1,duration:650,useNativeDriver:true,isInteraction:false})]));loop.start();return()=>loop.stop();},[pulse]);
  const metrics=[[t('Place','Miesto'),place],[t('Points','Body'),stat.points],[t('Darts','Šípky'),stat.darts],[t('Legs won','Vyhraté legy'),record.legs[index]],[t('Highest score','Najvyššie skóre'),record.highestScore?.[index]??stat.best],[t('Highest checkout','Najvyššie zakončenie'),record.highestCheckout?.[index]??0],['180',stat.maximums],[t('Points left','Zostáva bodov'),record.scores[index]]];
  return <View style={{flex:elite?1:0,paddingHorizontal:elite?12:8}}>
    {!hideName&&<View style={{flexDirection:'row',alignItems:'center',gap:8}}>{onPrevious&&<View style={{width:44,height:36}}><Button label="‹" selected onPress={onPrevious}/></View>}<Text numberOfLines={1} adjustsFontSizeToFit style={{flex:1,color:G,fontSize:19,fontWeight:'900',textAlign:'center'}}>{playerName}</Text>{onNext&&<View style={{width:44,height:36}}><Button label="›" selected onPress={onNext}/></View>}</View>}
    {!elite&&<><Animated.View style={{opacity:pulse,alignItems:'center',paddingVertical:1}}><Text style={{color:G,fontSize:11,fontWeight:'bold'}}>{t('MATCH AVERAGE','PRIEMER V ZÁPASE')}</Text><Text style={{color:'#FFE58A',fontSize:32,fontWeight:'900'}}>{stat.darts?(3*stat.points/stat.darts).toFixed(2):'0.00'}</Text></Animated.View>
    <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>{metrics.map(([label,value],j)=>j===0?<Glow key={label} glowing={place===1} style={{width:'24%',paddingVertical:1,alignItems:'center',justifyContent:'center',borderColor:G,borderWidth:1,borderRadius:7,marginBottom:3,backgroundColor:place===1?'#D4AF37':'#151109'}}><Animated.View style={{alignItems:'center',opacity:place===1?pulse:1,width:'100%'}}><Text style={{color:place===1?'#111':G,fontSize:14}}>{place===1?'♛':t('Place','Miesto')}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{color:place===1?'#111':'#FFE58A',fontSize:13,fontWeight:'900',textAlign:'center',width:'100%'}}>{place==='–'?'–':t(['WINNER','SECOND','THIRD','FOURTH'][place-1],['VÍŤAZ','DRUHÝ','TRETÍ','ŠTVRTÝ'][place-1])}</Text></Animated.View></Glow>:<Glow key={label} style={{width:'24%',paddingVertical:1,alignItems:'center',borderColor:'#55451F',borderWidth:1,borderRadius:7,marginBottom:3}}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#DDD',fontSize:10}}>{label}</Text><Text style={{color:G,fontSize:15,fontWeight:'bold'}}>{value}</Text></Glow>)}</View>
    </>} 
    {elite && <>
    <View style={{flexDirection:'row',gap:4,height:34,marginTop:4}}>{[['days',t('BY DAYS','PODĽA DNÍ')],['matches',t('BY MATCHES','PODĽA ZÁPASOV')]].map(([k,l])=><Button key={k} label={l} selected={filterMode===k} onPress={()=>{setFilterMode(k);setPeriod(k==='days'?7:10);}}/>)}</View><View style={{flexDirection:'row',gap:4,marginVertical:6,height:36}}>{(filterMode==='days'?[7,30,90,0]:[10,20,50,100,0]).map(d=><Button key={d} label={d?String(d):t('ALL','VŠETKO')} selected={period===d} onPress={()=>setPeriod(d)}/>)}</View>
    <Text style={s.sub}>{periodLabel} • {rows.length} {t('matches','zápasov')}</Text>
    <View style={{flexDirection:'row',gap:3,marginVertical:5}}>{[['heat',t('TARGETS','TERČE')],['stats',t('STATS','ŠTATISTIKY')],['graphs',t('GRAPHS','GRAFY')],['rivals',t('VS PLAYER','VS HRÁČ')]].map(([k,l])=><Button key={k} label={l} selected={tab===k} onPress={()=>setTab(k)}/>)}</View>
    {tab==='graphs'&&<>
    <View style={[s.panel,{alignItems:'center',padding:5}]}><Text style={s.title}>{t('3-DART AVERAGE','PRIEMER TROCH ŠÍPOK')}</Text><Animated.Text style={{opacity:pulse,color:'#FFE58A',fontSize:32,fontWeight:'900'}}>{totalDarts?(3*totalPoints/totalDarts).toFixed(2):'–'}</Animated.Text></View><ProgressChart values={progress} t={t} mode='none' label={t('PROGRESS','PROGRES')}/>
    {bestMatch && <TouchableOpacity disabled={!onBestMatch||preview} onPress={()=>onBestMatch(bestMatch.match,bestMatch.index)} style={{borderWidth:1,borderColor:G,borderRadius:7,paddingHorizontal:6,paddingVertical:2,marginTop:2}}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{color:G,fontSize:11,fontWeight:'900'}}>{t('BEST 3-DART AVG','NAJLEPŠÍ PRIEMER TROCH ŠÍPOK')}</Text><Animated.Text style={{color:'#FFE58A',fontSize:15,fontWeight:'900',opacity:pulse}}>♛ {bestMatch.value.toFixed(2)}</Animated.Text></View><View style={{flexDirection:'row',alignItems:'center',gap:5}}><Text style={{color:'#DDD',fontSize:10}}>{new Date(bestMatch.match.finishedAt).toLocaleDateString(t('en-GB','sk-SK'))}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{flex:1,color:'#FFE58A',fontSize:11,textAlign:'center'}}>{bestMatch.match.playerNames.length>1?'vs '+bestMatch.match.playerNames.filter((_,j)=>j!==bestMatch.index).join(' / '):t('Solo','Sólo')}</Text><Text style={{color:G,fontWeight:'900',fontSize:12}}>{[bestMatch.match.legs[bestMatch.index],...bestMatch.match.legs.filter((_,j)=>j!==bestMatch.index)].join(':')}</Text></View></TouchableOpacity>}
    </>}
    </>}
    {(!elite||tab==='heat')&&<>
    <Text style={{color:G,fontWeight:'bold',textAlign:'center',fontSize:12}}>{t('HIT MAP','MAPA ZÁSAHOV')}</Text>
    <View style={{flexDirection:'row',gap:6,marginVertical:1}}>
      {[[t('MATCH HIT MAP','MAPA ZÁSAHOV ZÁPASU'),hits],...(elite?[[periodLabel,allHits]]:[])].map(([label,data],mapIndex)=><View key={label} style={[s.btn,{flex:1,minWidth:0,padding:2,borderBottomWidth:5,backgroundColor:'#171208'}]}>
        <Board hits={data} heat thermal={mapIndex===1} diffuse={mapIndex===1} size={mapSize}/>
        <View style={{height:mapIndex===1?15:0,width:'100%'}}>{mapIndex===1 && <><View style={{flexDirection:'row',height:5,borderRadius:3,overflow:'hidden'}}>{Array.from({length:40},(_,i)=><View key={i} style={{flex:1,backgroundColor:heatColor(i+1,40)}}/>)}</View><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:'#DDD',fontSize:8}}>1</Text><Text style={{color:'#DDD',fontSize:8}}>{heatMax(data)}</Text></View></>}</View>
        <Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFE58A',fontWeight:'900',fontSize:11,textAlign:'center',marginTop:1,width:'100%'}}>{label}</Text>
        <Text style={{color:'#FFE58A',fontSize:16,fontWeight:'900'}}>{data.length?Math.round(100*data.filter(h=>h.n>0).length/data.length)+' %':'–'}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{fontSize:10,textAlign:'center',width:'100%'}}><Text style={{color:'#42C76A'}}>{t('Hits','Zásahy')}: {data.filter(h=>h.n>0).length}</Text><Text style={{color:'#EF6666'}}> | {t('Misses','Minutia')}: {data.filter(h=>!h.n).length}</Text></Text>
      </View>)}
    </View>
    <Text style={{color:'#AAA',fontSize:9,textAlign:'center'}}>{t('Estimated segment positions','Približné pozície segmentov')}</Text>
    </>}
    {!elite && <ProgressChart compact values={turns.map((x,i)=>({label:String(i+1),value:x.points}))} t={t} label={t("MATCH PERFORMANCE","VÝKONNOSŤ V ZÁPASE")}/>}
    {!elite && <PointDistribution turns={turns} t={t}/>}
    {elite && tab!=='graphs' && <EliteAnalytics rows={rows} t={t} width={width} preview={preview} tab={tab}/>}
  </View>;
}

function demoEliteMatches(){
  const now=new Date();
  return Array.from({length:5},(_,i)=>{
    const turns=Array.from({length:6},(_,j)=>{const hits=[{n:20,m:j%2?3:1},{n:19,m:1},{n: j===5?16:20,m:j===5?2:1}];return {player:0,leg:1,hits,points:hits.reduce((a,h)=>a+h.n*h.m,0)};});
    const stat={points:turns.reduce((a,x)=>a+x.points,0),darts:18,maximums:0,best:99};
    const other={points:301,darts:21,maximums:0,best:80};
    const date=new Date(now.getFullYear(),now.getMonth(),Math.max(1,now.getDate()-4+i),12);
    return {id:'demo-'+i,finishedAt:date.getTime(),gameMode:501,playerNames:['Demo A','Demo B'],stats:[stat,other],turns,legs:[i%2?0:1,i%2?1:0],scores:[0,80],winner:i%2?1:0,legsToWin:1,highestCheckout:[32,40],legStats:[{leg:1,winner:i%2?1:0,stats:[stat,other]}]};
  });
}
function InteractiveEliteDemo({t,width,onExit,onFunny}) {
  const [records]=useState(demoEliteMatches);
  const [record,setRecord]=useState(()=>records[records.length-1]);
  const [index,setIndex]=useState(0);
  const [day,setDay]=useState(null);
  const [month,setMonth]=useState(()=>({year:new Date().getFullYear(),month:new Date().getMonth()}));
  return <View style={{gap:10}}>
    <Text style={{color:'#FFE58A',fontSize:22,fontWeight:'900',textAlign:'center'}}>♛ ELITE DEMO</Text>
    <Text style={s.sub}>{t('Interactive sample data only. Your matches and purchases are unchanged.','Interaktívne ukážkové údaje. Tvoje zápasy a nákupy zostávajú nezmenené.')}</Text>
    <View style={{height:44}}><Button label={t('EXIT DEMO','UKONČIŤ DEMO')} onPress={onExit}/></View>
    <Text style={s.title}>{t('FUNNY COMMENTATOR – TRY IT','FUNNY KOMENTÁTOR – UKÁŽKY')}</Text>
    <View style={{height:44,flexDirection:'row',gap:6}}>{[0,20,39].map(points=><Button key={points} label={`▶ ${points}`} onPress={()=>onFunny(points)}/>)}</View>
    <Text style={s.title}>{t('MATCH HISTORY','HISTÓRIA ZÁPASOV')}</Text>
    <MatchCalendar archive={records} t={t} selected={day} setSelected={setDay} month={month} setMonth={setMonth} onMatch={m=>{setRecord(m);setIndex(0);}}/>
    <View style={{height:44,flexDirection:'row',gap:6}}>{record.playerNames.map((name,i)=><Button key={i} label={name} selected={index===i} onPress={()=>setIndex(i)}/>)}</View>
    <PlayerDetail key={record.id+'-'+index} record={record} index={index} t={t} width={width} archive={records} bodyHeight={600} elite/>
    <View style={{height:44}}><Button label={t('EXIT DEMO','UKONČIŤ DEMO')} onPress={onExit}/></View>
  </View>;
}
function LockedElite({children,t,onUnlock}){
  return <View style={{position:'relative',borderWidth:1,borderColor:G,borderRadius:10,overflow:'hidden'}}><View pointerEvents="none" style={{opacity:.58}}>{children}</View><TouchableOpacity accessibilityRole="button" accessibilityLabel={t('Unlock Elite','Odomknúť Elite')} activeOpacity={.85} onPress={onUnlock} style={{...StyleSheet.absoluteFillObject,backgroundColor:'#00000018',justifyContent:'space-around',alignItems:'center'}}>{Array.from({length:4},(_,i)=><View key={i} style={{backgroundColor:'#090909B0',borderWidth:1,borderColor:G,borderRadius:12,padding:8}}><Text style={{color:'#FFE58A',fontSize:24,textAlign:'center'}}>🔒</Text></View>)}</TouchableOpacity></View>;
}

function rankingRows(archive,period,now=Date.now()) {
  const map=new Map();
  const cutoff=now-period*86400000;
  for(const m of archive){
    if(m.winner==null||!m.finishedAt||(period&&Number(m.finishedAt)<cutoff))continue;
    m.playerNames.forEach((name,i)=>{
      const stat=m.stats?.[i]; if(!stat||!completedPlayer(m,i))return;
      const key=name.trim().toLowerCase();
      if(!map.has(key))map.set(key,{key,name,points:0,darts:0,w:0,l:0,counts:[0,0,0],matches:[]});
      const r=map.get(key);r.points+=Number(stat.points)||0;r.darts+=Number(stat.darts)||0;
      r.w+=m.winner===i?1:0;r.l+=m.winner===i?0:1;r.matches.push({m,i,stat});
      const turns=Array.isArray(m.turns)?m.turns.filter(x=>x.player===i&&!x.bust):null;
      [180,140,120].forEach((n,j)=>{if(turns)r.counts[j]+=turns.filter(x=>x.points===n).length;else if(j===0)r.counts[j]+=Number(stat.maximums)||0;else r.counts[j]=NaN;});
    });
  }
  return [...map.values()].map(r=>({...r,avg:r.darts?3*r.points/r.darts:0,bestAvg:Math.max(0,...r.matches.map(({stat})=>stat.darts?3*stat.points/stat.darts:0)),high:Math.max(0,...r.matches.map(({m,i,stat})=>m.highestScore?.[i]??stat.best??0)),matches:r.matches.sort((a,b)=>b.m.finishedAt-a.m.finishedAt)})).sort((a,b)=>b.bestAvg-a.bestAvg||b.avg-a.avg||b.w-a.w||a.name.localeCompare(b.name));
}
function lastVisit(match,i){const v=(match.turns||[]).filter(x=>x.player===i).slice(-1)[0];return v?(v.bust?0:v.points):'–';}
// A placement finish is not a new leg. Rebuild remaining points from the committed leg ledger.
function placementScores(match, ledger=match.currentLegStats, placements=match.placements||[]) {
  return match.scores.map((score,i)=>placements.includes(i)?0:Math.max(0,Number(match.gameMode)-Number(ledger[i].points)));
}
function BoardTurnPanel({label,value,height,side,outerWidth}) {
  return <View style={[lux.frame,{height,width:'100%',padding:0,justifyContent:'center',alignItems:side==='left'?'flex-start':'flex-end'}]}><View style={{width:outerWidth,alignItems:'center',justifyContent:'center',paddingHorizontal:2}}><Text numberOfLines={2} adjustsFontSizeToFit style={{color:'#FFE58A',fontSize:10,fontWeight:'900',textAlign:'center'}}>{label}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFF0A0',fontSize:Math.min(34,height*.42),fontWeight:'900',textShadowColor:'#FFB900',textShadowRadius:8}}>{value}</Text></View></View>;
}
function TurnBox({label,value,height}){return <View style={[lux.frame,{height,padding:1,justifyContent:'center',alignItems:'center'}]}><Text numberOfLines={2} adjustsFontSizeToFit style={{color:'#FFE58A',fontSize:9,fontWeight:'900',textAlign:'center'}}>{label}</Text><Text style={{color:'#FFF0A0',fontSize:Math.min(23,(height||55)*.43),fontWeight:'900',textShadowColor:'#FFB900',textShadowRadius:8}}>{value}</Text></View>;}
function RemainingPulse({value,size=64,checkout=false,success=false}) {
 const a=useRef(new Animated.Value(1)).current;
 useEffect(()=>{a.setValue(1);const step=(v,d)=>Animated.timing(a,{toValue:v,duration:d,useNativeDriver:true,isInteraction:false});const loop=Animated.loop(Animated.sequence(success||checkout?[step(.65,130),step(1,130),step(.65,130),step(1,130),Animated.delay(420)]:[step(.65,1000),step(1,1000)]));loop.start();return()=>loop.stop();},[a,checkout,success]);
 return <View style={{flex:1,minWidth:0,justifyContent:'center',alignItems:'center'}}><Animated.Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.45} style={{width:'100%',textAlign:'center',fontSize:size,fontWeight:'900',color:success?'#A5FFB0':'#FFF0A0',textShadowColor:success?'#00FF40':'#FFB900',textShadowRadius:20,opacity:a,includeFontPadding:false}}>{value}</Animated.Text>{success&&<Text style={{color:'#55FF77',fontWeight:'900',fontSize:10}}>CHECKOUT!</Text>}</View>;
}
function PulseNumber({value,size=11,color='#FFE58A',align='center'}){const a=useRef(new Animated.Value(1)).current;useEffect(()=>{const l=Animated.loop(Animated.sequence([Animated.timing(a,{toValue:.45,duration:650,useNativeDriver:true}),Animated.timing(a,{toValue:1,duration:650,useNativeDriver:true})]));l.start();return()=>l.stop();},[a]);return <Animated.Text numberOfLines={1} adjustsFontSizeToFit style={{color,opacity:a,fontSize:size,fontWeight:'900',textAlign:align,textShadowColor:color,textShadowRadius:color==='#111'?0:8}}>{value}</Animated.Text>;}
function RankingScreen({archive,elite,t,onBack,onUnlock,onMatch,period,setPeriod,player,setPlayer}){
  const rows=elite?rankingRows(archive,period):[
    {key:'demo1',name:'Stanko',avg:68.42,w:12,l:4,counts:[4,8,12],matches:Array(16)},
    {key:'demo2',name:'Miška',avg:54.81,w:8,l:7,counts:[2,5,9],matches:Array(15)},
    {key:'demo3',name:'Peter',avg:48.36,w:5,l:7,counts:[1,3,7],matches:Array(12)},
    {key:'demo4',name:'Martin',avg:42.15,w:3,l:7,counts:[0,2,5],matches:Array(10)}];
  const selected=elite?rows.find(r=>r.key===player):null;
  const widths=[.06,.19,.12,.12,.07,.06,.06,.07,.07,.07,.10];
  const cell=(v,i,color=G)=> <Text key={i} numberOfLines={1} adjustsFontSizeToFit style={{flex:widths[i],minWidth:0,textAlign:i===1?'left':'center',color,fontSize:11,fontWeight:'800'}}>{v}</Text>;
  const counts=r=>r.counts.map(n=>Number.isFinite(n)?n:'–');
  const table=<View style={{gap:4}}><View style={{flexDirection:'row',alignItems:'center',paddingVertical:9,backgroundColor:'#211B0D',borderWidth:1,borderColor:'#705923',borderRadius:7}}>{['#',t('PLAYER','HRÁČ'),'BEST 3-DART AVG','TOTAL 3-DART AVG','MP','W','L','180','140','120',t('HIGHEST TURN','NAJVYŠŠÍ NÁHOD')].map((v,i)=>i===2||i===3||i===10?<View key={i} style={{flex:widths[i],minWidth:0,alignItems:'center',justifyContent:'center'}}>{(i===10?[t('HIGHEST','NAJVYŠŠÍ'),t('TURN','NÁHOD')]:[i===2?'BEST':'TOTAL','3-DART','AVG']).map(line=><Text key={line} numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',textAlign:'center',color:i===2?'#FFE58A':G,fontSize:10,fontWeight:'900',lineHeight:13}}>{line}</Text>)}</View>:cell(v,i))}</View>{rows.map((r,j)=><TouchableOpacity key={r.key} disabled={!elite} onPress={()=>setPlayer(r.key)} style={{flexDirection:'row',alignItems:'center',paddingVertical:13,backgroundColor:j===0?'#302719':'#191919',borderRadius:7,borderWidth:1,borderColor:G}}>{[j===0?'♛':j+1,r.name,(r.bestAvg??r.avg).toFixed(2),r.avg.toFixed(2),r.matches.length,r.w,r.l,...counts(r),r.high??'–'].map((v,i)=>i===2&&elite?<TouchableOpacity key={i} style={{flex:widths[i],minWidth:0}} onPress={()=>{const best=r.matches.reduce((a,b)=>!a||3*b.stat.points/Math.max(1,b.stat.darts)>3*a.stat.points/Math.max(1,a.stat.darts)?b:a,null);if(best)onMatch(best.m,best.i);}}><PulseNumber value={v}/></TouchableOpacity>:cell(v,i,i===5?'#69D68B':i===6?'#EF7777':i===2||j===0?'#FFE58A':'#EEEEEE'))}</TouchableOpacity>)}</View>;
  return <View style={{flex:1,minHeight:0,padding:8,gap:8,backgroundColor:'#080808B0'}}>
    <Glow glowing style={[lux.frame,{padding:10}]}><PulseNumber value={selected?selected.name:'♛ RANKING'} size={28}/></Glow>
    <Text style={s.sub}>ELITE EXCLUSIVE</Text>
    <View style={{flexDirection:'row',height:36,gap:4}}>{[7,30,90,0].map(n=><Button key={n} label={n?`${n} ${t('DAYS','DNÍ')}`:t('ALL','VŠETKO')} selected={period===n} onPress={()=>setPeriod(n)}/>)}</View>
    <ScrollView style={{flex:1}} contentContainerStyle={{gap:8,paddingBottom:16}}>
      {!elite?<><Text style={s.sub}>{t('DEMO DATA • LOCKED PREVIEW','UKÁŽKOVÉ ÚDAJE • ZAMKNUTÝ NÁHĽAD')}</Text><View style={{position:'relative',borderWidth:1,borderColor:G,borderRadius:10,padding:4}}><View pointerEvents="none" style={{opacity:.35}}>{table}</View><TouchableOpacity onPress={onUnlock} style={{...StyleSheet.absoluteFillObject,alignItems:'center',justifyContent:'center',backgroundColor:'#FFD7000D'}}><Text style={{fontSize:42}}>🔒</Text><Text style={{color:'#FFE58A',fontWeight:'900',fontSize:19}}>ELITE EXCLUSIVE</Text></TouchableOpacity></View><View style={{height:48}}><Button label={t('♛ UNLOCK ELITE','♛ ODOMKNÚŤ ELITE')} selected onPress={onUnlock}/></View></>:selected?<><View style={{flexDirection:'row',flexWrap:'wrap',gap:5}}>{[['BEST 3-DART AVG',selected.bestAvg.toFixed(2)],['TOTAL 3-DART AVG',selected.avg.toFixed(2)],['HIGHEST SCORE',selected.high],['MP',selected.matches.length],['W',selected.w],['L',selected.l],...counts(selected).map((n,j)=>[[180,140,120][j],n])].map(([label,v])=><View key={label} style={{flexGrow:1,minWidth:'22%',backgroundColor:'#211B0D',borderWidth:1,borderColor:G,borderRadius:8,padding:8,alignItems:'center'}}><Text style={s.sub}>{label}</Text><Text style={{fontSize:21,fontWeight:'900',color:label==='W'?'#69D68B':label==='L'?'#EF7777':'#FFE58A'}}>{v}</Text></View>)}</View><Text style={s.title}>{t('MATCH HISTORY','HISTÓRIA ZÁPASOV')}</Text>{selected.matches.map(({m,i,stat})=><TouchableOpacity key={m.id+'-'+i} onPress={()=>onMatch(m,i)} style={[s.panel,{padding:10,gap:5}]}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={s.sub}>{new Date(m.finishedAt).toLocaleDateString()}</Text><Text style={{color:m.winner===i?'#69D68B':'#EF7777',fontWeight:'900'}}>{m.winner===i?t('WIN','VÝHRA'):t('LOSS','PREHRA')}</Text></View><View style={{flexDirection:'row',alignItems:'center',gap:6}}><Text style={{flex:1,color:'#EEE',fontWeight:'bold'}}>{m.playerNames.filter((_,j)=>j!==i).join(' / ')||t('Solo','Sólo')}</Text><Text style={{color:G,fontWeight:'900',fontSize:18}}>{[m.legs[i],...m.legs.filter((_,j)=>j!==i)].join(' : ')} ›</Text></View><Text style={s.sub}>AVG: {(3*stat.points/Math.max(1,stat.darts)).toFixed(2)}</Text></TouchableOpacity>)}</>:<>{table}{!rows.length&&<Text style={s.sub}>{t('No completed matches in this period','Žiadne dokončené zápasy v tomto období')}</Text>}</>}
      <Text style={s.sub}>{t('MP – Matches • W – Wins • L – Losses','MP – Zápasy • W – Výhry • L – Prehry')}</Text><Text style={s.sub}>{t('BEST 3-DART AVG – best match average • TOTAL 3-DART AVG – overall average • 180 / 140 / 120 – exact visit counts • HIGHEST TURN – highest single visit score','BEST 3-DART AVG – najlepší priemer zápasu • TOTAL 3-DART AVG – celkový priemer • 180 / 140 / 120 – počty presných náhodov • NAJVYŠŠÍ NÁHOD – najviac bodov za jedno kolo')}</Text><Text style={s.sub}>{t('Sorted by BEST 3-DART AVG','Zoradené podľa najlepšieho priemeru troch šípok')}</Text>
    </ScrollView><View style={{height:48}}><Button label={t("‹ BACK","‹ SPÄŤ")} selected steady onPress={()=>selected?setPlayer(null):onBack()}/></View>
  </View>;
}

export default function App() {
  const audioModeReady = useRef(false);
  const queueRef = useRef(Promise.resolve());
  const generation = useRef(0);
  const activeCancel = useRef(null);
  const playerRef = useRef(null);
  const pendingAudio = useRef(0);
  const cancelAudio = () => {
    generation.current++;
    pendingAudio.current = 0;
    const previous = activeCancel.current;
    activeCancel.current = null;
    audioModeReady.current = false;
    // Keep the existing queue barrier until native cancellation completes.
    previous?.();
    releasePlayer();
    const stop = Promise.resolve().then(() => Speech.stop()).catch(console.warn);
    queueRef.current = Promise.race([stop, new Promise(r=>setTimeout(r,350))]);
  };
  const [muted, setMuted] = useState(false);
const mutedRef = useRef(false);

const toggleMute = () => {
  const next = !mutedRef.current;
  mutedRef.current = next;
  setMuted(next);

  cancelAudio();
  if (!next) enqueue(async token => { if(validAudio(token)) { await setAudioModeAsync({playsInSilentMode:true, interruptionMode:"mixWithOthers"}); if(validAudio(token)) audioModeReady.current=true; } });

  AsyncStorage.setItem(
    'thinkDARTS_muted',
    String(next)
  ).catch(console.warn);
};
  const [startAnimation, setStartAnimation] = useState(true);
  const animationChanged = useRef(false);
  useEffect(() => {
    AsyncStorage.getItem('thinkDARTS_startAnimation').then(v => {
      // Startup image is always enabled now; the old animation toggle is retired.
    }).catch(console.warn);
  }, []);
  const controlFace = (enabled, children) => (
    <View style={{width:40,height:40,borderRadius:10,backgroundColor:enabled?'#3B290B':'#101010',borderWidth:2,borderTopColor:'#FFF2A4',borderLeftColor:'#E9C45B',borderRightColor:'#A16B12',borderBottomColor:'#80510A',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
      <View pointerEvents="none" style={{position:'absolute',top:2,left:5,right:5,height:12,borderRadius:12,backgroundColor:'#FFFFFF20'}}/>
      {children}
      {!enabled && <View pointerEvents="none" style={{position:'absolute',top:17,left:5,width:28,height:2.5,backgroundColor:'#FFE58A',transform:[{rotate:'-45deg'}]}}/>}
    </View>
  );
  const controlStyle = (right, left) => ({position:'absolute',top:(Platform.OS==='android'?(StatusBar.currentHeight||0):0)+4,right,left,zIndex:9999,elevation:20,backgroundColor:'#94600C',borderColor:'#FFE58A',borderWidth:1,borderRadius:12,width:44,height:46,alignItems:'center',justifyContent:'flex-start',paddingTop:1});
  const muteButton = () => (
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={muted?'Enable sound':'Mute sound'} accessibilityState={{checked:!muted}} onPress={toggleMute} style={controlStyle(undefined,12)}>
      {controlFace(!muted,<><View style={{width:26,height:22,justifyContent:'center'}}>
      <View style={{position:'absolute',left:1,top:8,width:7,height:8,backgroundColor:'#FFE58A',borderRadius:1}}/>
      <View style={{position:'absolute',left:6,top:3,width:0,height:0,borderTopWidth:9,borderBottomWidth:9,borderRightWidth:10,borderTopColor:'transparent',borderBottomColor:'transparent',borderRightColor:G}}/>
      {!muted && <><View style={{position:'absolute',right:4,top:6,width:8,height:12,borderRightWidth:2,borderColor:G,borderRadius:7}}/><View style={{position:'absolute',right:0,top:2,width:10,height:20,borderRightWidth:2,borderColor:G,borderRadius:10}}/></>}
      </View><Text style={{color:G,fontSize:7,fontWeight:'900'}}>SOUND</Text></>)}
    </TouchableOpacity>
  );
  useEffect(() => {
  AsyncStorage.getItem('thinkDARTS_muted')
    .then(value => {
      const next = value === 'true';
      mutedRef.current = next;
      setMuted(next);
    })
    .catch(console.warn);
}, []);
const latestComment = useRef(0);
const enqueue = (job, optional = false, commentary = false) => {
  if (mutedRef.current) return Promise.resolve();
  const revision = commentary ? ++latestComment.current : 0;
  if (optional && pendingAudio.current > 0) return Promise.resolve();
  pendingAudio.current++;
  const token = generation.current;
  const run = async () => {
    try { if (token !== generation.current || mutedRef.current || (commentary && revision !== latestComment.current)) return; await job(token); } catch (e) { audioLog('job failed', e); releasePlayer(); audioModeReady.current = false; } finally { if(token===generation.current) pendingAudio.current = Math.max(0,pendingAudio.current-1); }
  };
  queueRef.current = queueRef.current.then(run, run).catch(console.warn);
  return queueRef.current;
};
const audioLog = (event, detail) => console.warn('[thinkDARTS audio]', event, detail ?? '');
const validAudio = token => token === generation.current && !mutedRef.current;
const releasePlayer = () => {
  const player = playerRef.current;
  playerRef.current = null;
  try { player?.pause(); } catch (e) { audioLog('pause', e); }
  try { player?.remove(); } catch (e) { audioLog('remove', e); }
};
const playAttempt = (source, token, speed, volume = 1) => new Promise(resolve => {
  if (source == null || !validAudio(token)) return resolve('cancelled');
  let player, subscription, timer, finished = false, started = false, requested = false;
  let lastProgress = Date.now(), lastPosition = 0;
  const finish = result => {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    if (activeCancel.current === cancel) activeCancel.current = null;
    try { subscription?.remove(); } catch (e) { audioLog('listener', e); }
    if (playerRef.current === player) playerRef.current = null;
    try { player?.pause(); } catch (e) { audioLog('pause', e); }
    try { player?.remove(); } catch (e) { audioLog('remove', e); }
    resolve(result);
  };
  const cancel = () => finish('cancelled');
  activeCancel.current = cancel;
  const observe = status => {
    if (finished || !status) return;
    if (status.didJustFinish) return finish('ok');
    const pos = Number(status.currentTime) || 0;
    if (status.playing || pos > 0) started = true;
    if (pos > lastPosition + 0.001) { lastPosition = pos; lastProgress = Date.now(); }
    if (started && status.duration > 0 && pos >= status.duration - 0.035 && !status.playing) return finish('ok');
    if (!requested && status.isLoaded) {
      requested = true; lastProgress = Date.now();
      try { if (speed !== 1) player.setPlaybackRate(speed); player.play(); } catch(e) { audioLog('start',e); finish('failed'); }
    }
  };
  try {
    releasePlayer();
    player = createAudioPlayer(source, {updateInterval:100});
    playerRef.current = player;
    player.volume = volume;
    subscription = player.addListener('playbackStatusUpdate', observe);
    if (finished) { subscription?.remove(); return; }
    if (finished) return;
    timer = setInterval(() => {
      if (!validAudio(token)) return cancel();
      try { observe(player.currentStatus); } catch(e) { audioLog('status',e); }
      if (!finished && Date.now() - lastProgress > (started ? 1500 : 900)) finish('failed');
    }, 100);
    observe(player.currentStatus);
  } catch (e) { audioLog('play', e); finish('failed'); }
});
const playClip = async (source, token, speed = 1, volume = 1) => {
  if (source == null || !validAudio(token)) return 'cancelled';
  for (let attempt=0; attempt<(source===score180?2:1) && validAudio(token); attempt++) {
    try { if (!audioModeReady.current || attempt > 0) { await setAudioModeAsync({playsInSilentMode:true, interruptionMode:'mixWithOthers'}); audioModeReady.current = true; } } catch(e) { audioLog('audio mode',e); }
    if (!validAudio(token)) return 'cancelled';
    const result = await playAttempt(source, token, speed, volume);
    if (result !== 'failed') return result;
    audioModeReady.current = false;
    audioLog('retry', {source,attempt});
    await new Promise(resolve => setTimeout(resolve, 80));
  }
  return validAudio(token) ? 'failed' : 'cancelled';
};
const speakPoints = (points, token) => new Promise(resolve => {
  if (!validAudio(token)) return resolve();
  let done = false, stopping = false, timer;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    if (activeCancel.current === cancel) activeCancel.current = null;
    resolve();
  };
  const cancel = () => {
    if (done || stopping) return;
    stopping = true;
    clearTimeout(timer);
    const guard=setTimeout(()=>{audioModeReady.current=false;finish();},350);
    Promise.resolve().then(() => Speech.stop()).catch(console.warn).finally(()=>{clearTimeout(guard);finish();});
  };
  activeCancel.current = cancel;
  timer = setTimeout(cancel, Math.max(5500, Math.min(22000, 2500 + String(points).length * 100)));
  try {
    Speech.speak(String(points), {
      language: language === 'sk' ? 'sk-SK' : 'en-GB',
      rate: 0.95,
      onDone: () => { if (!stopping) finish(); }, onStopped: () => { if (!stopping) finish(); }, onError: () => { if (!stopping) finish(); }
    });
  } catch (e) { audioLog('speech', e); finish(); }
});
const playFunnyDemo = points => {
  if (![0,20,39].includes(points)) return;
  if (mutedRef.current) { Alert.alert(t('Sound is off','Zvuk je vypnutý'),t('Enable sound to hear the demo.','Zapni zvuk, aby si počul ukážku.')); return; }
  const line = funnyLines[points]?.[language]?.[0];
  if (!line) return;
  cancelAudio();
  return enqueue(token=>speakPoints((points===0||points===20||points===50||points===60) ? line : `${points}. ${line}`,token));
};
const announcePoints = async (points, token, checkout = false) => {
  if (!validAudio(token) || commentator==='off') return;
  if (points === 180) { if(await playClip(score180,token)==='failed') await speakPoints(180,token); return; }
  let line=String(points);
  if(commentator==='funny' && isElite && !(checkout && points>=2 && points<=49)) {const choices=funnyLines[points]?.[language]; if(choices) line=((points===0||points===20||points===50||points===60) ? "" : `${points}. `)+choices[Math.floor(Math.random()*choices.length)];}
  return speakPoints(line,token);
};
const announceWinner = (player, result, legs, average, darts, highestScore, scorePoints) => {
  ++latestComment.current;
  return enqueue(async token => {
    await announcePoints(scorePoints, token, true);
    if(validAudio(token)&&commentator!=='off') await speakPoints(language==='sk'?'Dámy a páni, máme víťaza!':'Ladies and gentlemen, we have a winner!',token);
  });
};
useEffect(() => () => { cancelAudio(); releasePlayer(); }, []);
  const [game, setGame] = useState(501);
  const [players, setPlayers] = useState(2);
  const [names, setNames] = useState(['', '', '', '', '', '']);
  const [match, setMatch] = useState(null);
  const [history, setHistory] = useState([]);
  const [archive, setArchive] = useState([]);
  const [rankPeriod,setRankPeriod]=useState(7);
  const [rankPlayer,setRankPlayer]=useState(null);
  const [archiveReady, setArchiveReady] = useState(false);
  const [detail, setDetail] = useState(null);
  const [detailIndex, setDetailIndex] = useState(0);
  const [elitePlayerKey,setElitePlayerKey]=useState(null);
  useEffect(()=>{setElitePlayerKey(null);},[detail,detailIndex]);
  const [detailOrigin,setDetailOrigin]=useState("stats");
  const [rankingIndex,setRankingIndex]=useState(0);
  const [calendarDay,setCalendarDay]=useState(null);
  const [calendarMonth,setCalendarMonth]=useState(()=>({year:new Date().getFullYear(),month:new Date().getMonth()}));
  useEffect(()=>{AsyncStorage.getItem('thinkDARTS_archive_v1').then(v=>{if(v){const a=JSON.parse(v);if(Array.isArray(a))setArchive(a.filter(m=>!m.abandoned&&m.winner!=null&&m.playerNames.some((_,i)=>completedPlayer(m,i))));}}).catch(console.warn).finally(()=>setArchiveReady(true));},[]);
  useEffect(()=>{if(archiveReady)AsyncStorage.setItem('thinkDARTS_archive_v1',JSON.stringify(archive)).catch(console.warn);},[archive,archiveReady]);
  useEffect(()=>{if(!archiveReady||!match?.id)return;setArchive(old=>{const rest=old.filter(x=>x.id!==match.id);return match.winner!==null&&!match.placementPending&&!match.placementPlay&&match.playerNames.some((_,i)=>completedPlayer(match,i))?[{...match,finishedAt:match.finishedAt||Date.now()},...rest]:rest.length===old.length?old:rest;});},[match,archiveReady]);
  const [mult, setMult] = useState(1);

  const [page, setPage] = useState('game');
  const [setup,setSetup]=useState(false);
  const [expandedResult,setExpandedResult]=useState(null);
  useEffect(()=>{if(page==='stats')setExpandedResult(null);if(page==='archive'){const latest=archive.slice().sort((a,b)=>b.finishedAt-a.finishedAt)[0];if(latest){const d=new Date(latest.finishedAt);setCalendarMonth({year:d.getFullYear(),month:d.getMonth()});setCalendarDay(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);}}},[page]);
  const [elitePreview,setElitePreview]=useState(false);
  // Preview only: replace with verified Play Billing entitlements before release.
  const [tier,setTier]=useState('free');
  const [showStore,setShowStore]=useState(false);
  const [interactiveDemo,setInteractiveDemo]=useState(false);
  const isElite=tier==='elite';
  const requireElite=()=>{if(isElite)return true;setShowStore(true);return false;};
  const [loaded, setLoaded] = useState(false);
const [commentator, setCommentator] = useState('funny');
  const [legsToWin, setLegsToWin] = useState(1);
  const [showVictory, setShowVictory] = useState(false);
const victoryAnim = useRef(new Animated.Value(0)).current;
const victoryPulse = useRef(new Animated.Value(1)).current;
const victoryFall = useRef(new Animated.Value(0)).current;
useEffect(()=>{if(match?.winner==null || match.placementPlay)return;victoryFall.setValue(0);const loop=Animated.loop(Animated.timing(victoryFall,{toValue:1,duration:3400,useNativeDriver:true,isInteraction:false}));loop.start();return()=>loop.stop();},[match?.winner,match?.placementPlay,victoryFall]);
const [language, setLanguage] = useState('en');
const t = (en, sk) => language === 'sk' ? sk : en;
const updateChecked=useRef(false);
const openPlay=()=>Linking.openURL('https://play.google.com/store/apps/details?id=com.theboss.thinkdarts').catch(()=>Alert.alert('Google Play',t('Unable to open store.','Obchod sa nepodarilo otvoriť.')));
const checkPlayUpdate=async(manual=false)=>{
 try {
  if(Platform.OS!=='android'||!NativeModules.PlayUpdate)throw new Error('Unavailable');
  const result=await NativeModules.PlayUpdate.check();
  if(result.availability===2||result.availability===3){Alert.alert(t('Update available','Dostupná aktualizácia'),t('A new version is available in Google Play.','V Google Play je dostupná nová verzia.'),[{text:t('LATER','NESKÔR'),style:'cancel'},{text:t('UPDATE NOW','AKTUALIZOVAŤ'),onPress:openPlay}]);}
  else if(manual)Alert.alert('thinkDARTS',result.availability===1?t('You have the latest available version.','Máš najnovšiu dostupnú verziu.'):t('Update status unknown.','Stav aktualizácie neznámy.'));
 }catch(e){if(manual)Alert.alert('Google Play',t('Could not check for updates.','Aktualizácie sa nepodarilo skontrolovať.'),[{text:'OK'},{text:'Google Play',onPress:openPlay}]);}
};
useEffect(()=>{if(!loaded||updateChecked.current)return;const timer=setTimeout(()=>{updateChecked.current=true;checkPlayUpdate();},1500);return()=>clearTimeout(timer);},[loaded,language]);
const showAbout=async()=>{let version='1.0.0',status=t('Update status unknown.','Stav aktualizácie neznámy.');try{const v=await NativeModules.PlayUpdate.version();version=`${v.name} (${v.code})`;const r=await NativeModules.PlayUpdate.check();if(r.availability===1)status=t('You have the latest available version.','Máš najnovšiu dostupnú verziu.');else if(r.availability===2||r.availability===3)status=t('Update available','Dostupná aktualizácia');}catch(e){}Alert.alert(t('VERSION & UPDATES','VERZIA A AKTUALIZÁCIE'),`thinkDARTS ${version}\n${status}\n${t('Automatic startup check: ON','Automatická kontrola pri spustení: ZAPNUTÁ')}`,[{text:t('Close','Zavrieť')},{text:t('Check updates','Skontrolovať aktualizácie'),onPress:()=>checkPlayUpdate(true)}]);};

const skuFor=id=>id==='pro'?'thinkdarts_pro':tier==='pro'?'thinkdarts_elite_upgrade':'thinkdarts_elite';
const skus=['thinkdarts_pro','thinkdarts_elite','thinkdarts_elite_upgrade'];
const productId=p=>p.id||p.productId;
const [products,setProducts]=useState([]);
const [billingReady,setBillingReady]=useState(false);
const billingLog=useRef({connection:'Not started',catalog:'Not queried',restore:'Not queried',purchase:'Not started'});
const describeBillingError=e=>`${e?.code || 'NO_CODE'}: ${e?.message || String(e)}`;
const showBillingDiagnostics=()=>Alert.alert('Google Play – diagnostics',`expo-iap 3.4.0\n${Object.entries(billingLog.current).map(([k,v])=>`${k}: ${v}`).join('\n')}\nRequested: ${skus.join(', ')}`);
const fetchBillingProducts=async()=>{
 try {const list=await IAP.fetchProducts({skus,type:'in-app'}); const items=Array.isArray(list)?list:[];
 billingLog.current.catalog=`${items.length} products; ${items.map(p=>`${productId(p)||'NO_ID'}: ${p.displayPrice||'NO_DISPLAY_PRICE'}`).join('; ') || 'EMPTY'}; response=${Array.isArray(list)?'array':typeof list}`;
 return items;}catch(e){billingLog.current.catalog=describeBillingError(e);throw e;}
};
const [ownedReady,setOwnedReady]=useState(false);
const [adsReady,setAdsReady]=useState(false);
const [privacyRequired,setPrivacyRequired]=useState(false);
// Test ads until the production release is ready. Production unit:
// ca-app-pub-1782909549689463/5285827989
const interstitialRef=useRef(null);
const interstitialLoaded=useRef(false);
const interstitialBusy=useRef(false);
const adContinuation=useRef(null);
const adReload=useRef(null);
const endAdMatch=useRef(null);
const adsAllowed=ownedReady&&tier==='free'&&adsReady;
useEffect(()=>{
 if(!adsAllowed)return;
 const ad=InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);
 interstitialRef.current=ad;
 let disposed=false, retry=null, delay=2000;
 const finish=()=>{interstitialBusy.current=false;const next=adContinuation.current;adContinuation.current=null;next?.();};
 const schedule=()=>{if(disposed||retry!==null)return;retry=setTimeout(()=>{retry=null;load();},delay);delay=Math.min(delay*2,60000);};
 const load=()=>{if(disposed)return;try{ad.load();}catch(e){schedule();}};
 adReload.current=schedule;
 const loaded=ad.addAdEventListener(AdEventType.LOADED,()=>{interstitialLoaded.current=true;delay=2000;if(retry!==null){clearTimeout(retry);retry=null;}});
 const closed=ad.addAdEventListener(AdEventType.CLOSED,()=>{interstitialLoaded.current=false;finish();load();});
 const error=ad.addAdEventListener(AdEventType.ERROR,()=>{interstitialLoaded.current=false;finish();schedule();});
 load();
 return()=>{disposed=true;if(retry!==null)clearTimeout(retry);loaded();closed();error();adReload.current=null;interstitialRef.current=null;interstitialLoaded.current=false;finish();};
},[adsAllowed]);
const showInterstitial=async()=>{
 if(!adsAllowed||!interstitialRef.current||!interstitialLoaded.current||interstitialBusy.current)return;
 interstitialBusy.current=true;interstitialLoaded.current=false;
 await new Promise(resolve=>{adContinuation.current=resolve;const fail=()=>{interstitialBusy.current=false;adContinuation.current=null;adReload.current?.();resolve();};try{Promise.resolve(interstitialRef.current.show()).catch(fail);}catch(e){fail();}});
};
const showEndInterstitial=async(id)=>{
 if(!id||endAdMatch.current===id)return;
 endAdMatch.current=id;
 await showInterstitial();
};

const [buying,setBuying]=useState(false);
const restore=async()=>{
 const purchases=await IAP.getAvailablePurchases();
 const valid=purchases.filter(p=>(p.purchaseState==='purchased'||p.purchaseState===1)&&skus.includes(p.productId)&&p.purchaseToken);
 const ids=valid.map(p=>p.productId);
 for(const p of valid) if(!p.isAcknowledgedAndroid) await IAP.finishTransaction({purchase:p,isConsumable:false});
 const next=ids.includes(skus[1])||(ids.includes(skus[0])&&ids.includes(skus[2]))?'elite':ids.includes(skus[0])?'pro':'free';
 setTier(next);setOwnedReady(true);if(next!=='elite')setCommentator(old=>old==='funny'?'normal':old);
};
useEffect(()=>{
 if(Platform.OS!=='android')return;
 let alive=true;
 const update=IAP.purchaseUpdatedListener(async p=>{try{if((p.purchaseState==='purchased'||p.purchaseState===1)&&skus.includes(p.productId))await restore();}catch(e){Alert.alert('Google Play',String(e.message||e));}finally{setBuying(false);}});
 const error=IAP.purchaseErrorListener(e=>{billingLog.current.purchase=describeBillingError(e);setBuying(false);if(e.code!=='user-cancelled')Alert.alert('Google Play',String(e.message||e));});
 (async()=>{try{billingLog.current.connection='Connecting';const connected=await IAP.initConnection();if(!alive)return;billingLog.current.connection=`initConnection returned ${String(connected)}`;setBillingReady(connected!==false);if(connected===false)return;await Promise.allSettled([restore().then(()=>{billingLog.current.restore='OK';}).catch(e=>{billingLog.current.restore=describeBillingError(e);}),fetchBillingProducts().then(list=>{if(alive)setProducts(list);})]);}catch(e){billingLog.current.connection=describeBillingError(e);console.warn(e);}})();
 return()=>{alive=false;update.remove();error.remove();IAP.endConnection().catch(()=>{});};
},[]);
useEffect(()=>{if(!ownedReady||tier!=='free')return;let alive=true;(async()=>{try{const info=await AdsConsent.gatherConsent();if(!alive)return;setPrivacyRequired(info.privacyOptionsRequirementStatus==='REQUIRED');if(info.canRequestAds){await mobileAds().initialize();if(alive)setAdsReady(true);}}catch(e){console.warn(e);}})();return()=>{alive=false;};},[ownedReady,tier]);
const privacyOptions=async()=>{try{setAdsReady(false);await AdsConsent.showPrivacyOptionsForm();const info=await AdsConsent.getConsentInfo();setAdsReady(info.canRequestAds);}catch(e){Alert.alert('Privacy',String(e.message||e));}};
const buy=async id=>{if(id==='free'||id===tier||tier==='elite')return;if(!billingReady){showBillingDiagnostics();return;}if(buying)return;setBuying(true);try{const sku=skuFor(id);billingLog.current.purchase=`Requested ${sku}`;if(!products.some(p=>productId(p)===sku)){const list=await fetchBillingProducts();setProducts(list);if(!list.some(p=>productId(p)===sku)){setBuying(false);billingLog.current.purchase=`Missing ${sku}`;showBillingDiagnostics();return;}}await IAP.requestPurchase({request:{google:{skus:[sku]}},type:'in-app'});}catch(e){setBuying(false);billingLog.current.purchase=describeBillingError(e);showBillingDiagnostics();}};
const restoreButton=async()=>{try{await restore();billingLog.current.restore='OK';}catch(e){billingLog.current.restore=describeBillingError(e);}try{setProducts(await fetchBillingProducts());}catch(e){}showBillingDiagnostics();};
const retryBillingDiagnostics=async()=>{if(buying)return;setBuying(true);try{if(!billingReady){const connected=await IAP.initConnection();billingLog.current.connection=`initConnection returned ${String(connected)}`;setBillingReady(connected!==false);if(connected===false)return;}await fetchBillingProducts().then(setProducts).catch(()=>{});}catch(e){billingLog.current.connection=describeBillingError(e);}finally{setBuying(false);showBillingDiagnostics();}};

const [savedPlayers, setSavedPlayers] = useState([]);
const [playersLoaded, setPlayersLoaded] = useState(false);
  const [showPlayers, setShowPlayers] = useState(false);
const [newPlayer, setNewPlayer] = useState('');
const [targetPlayer, setTargetPlayer] = useState(0);
const [showIntro, setShowIntro] = useState(true);
const introScale = useRef(new Animated.Value(0.7)).current;
const introOpacity = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const animation = Animated.parallel([
    Animated.timing(introOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true, isInteraction: false
    }),
    Animated.spring(introScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true, isInteraction: false
    })
  ]);

  animation.start();
  {
  enqueue(async token => { if (await playClip(require('./assets/svkend/final7.mp3'),token)==='failed') await speakPoints('Think Darts. Aim. Throw. Dominate.',token); });
  }
  const timer = setTimeout(() => {
    setShowIntro(false);
  }, 3000);

  return () => {
    clearTimeout(timer);
    animation.stop();
  };
}, []);
useEffect(() => {
  AsyncStorage.getItem('thinkDARTS_players')
    .then(data => {
      if (data) setSavedPlayers(JSON.parse(data));
    })
    .catch(console.warn)
    .finally(() => setPlayersLoaded(true));
}, []);

useEffect(() => {
  if (playersLoaded) {
    AsyncStorage.setItem(
      'thinkDARTS_players',
      JSON.stringify(savedPlayers)
    ).catch(console.warn);
  }
}, [savedPlayers, playersLoaded]);

const savePlayer = (n) => {
  const clean = n.trim();
  if (!clean || !playersLoaded) return;

  setSavedPlayers(old =>
    old.some(p => p.toLowerCase() === clean.toLowerCase())
      ? old
      : [...old, clean]
  );
};

const deletePlayer = (n) => {
  const key = n.trim().toLowerCase();
  const same = p => p.trim().toLowerCase() === key;
  const remove = () => { setSavedPlayers(old => old.filter(p => !same(p))); setNames(old => old.map(p => same(p) ? '' : p)); };
  Alert.alert(t('DELETE STATISTICS?', 'VYMAZAŤ ŠTATISTIKY?'), t('Deleting statistics removes entire saved matches involving this player, including opponents’ results.', 'Vymazanie štatistík odstráni celé uložené zápasy tohto hráča vrátane výsledkov súperov.'), [
    {text:t('Cancel','Zrušiť'),style:'cancel'},
    {text:t('Player only','Iba hráča'),onPress:remove},
    {text:t('Player + matches','Hráča + zápasy'),style:'destructive',onPress:()=>{remove();setArchive(old=>old.filter(m=>!m.playerNames.some(same)));setRankingIndex(0);setDetail(null);}}
  ]);
};

const resetBusy = useRef(false);
const resetAllData = () => {
  if (!archiveReady || !playersLoaded || !loaded || resetBusy.current) return;
  Alert.alert(t('DELETE EVERYTHING?', 'VYMAZAŤ VŠETKO?'),
    t('All players, matches and statistics will be permanently deleted. Settings and purchases are kept.', 'Všetci hráči, zápasy a štatistiky budú nenávratne vymazané. Nastavenia a nákupy zostanú zachované.'), [
    {text:t('Cancel','Zrušiť'),style:'cancel'},
    {text:t('Delete everything','Vymazať všetko'),style:'destructive',onPress:async()=>{
      if(resetBusy.current) return;
      resetBusy.current=true;
      try {
        // Clear all player data, not just records matching a name.
        await AsyncStorage.multiSet([
          ['thinkDARTS_archive_v1','[]'],
          ['thinkDARTS_players','[]'],
          ['thinkDARTS_names',JSON.stringify(['','','',''])]
        ]);
        cancelAudio();
        setMatch(null); setHistory([]); setArchive([]); setSavedPlayers([]);
        setNames(['','','','','','']); setNewPlayer(''); setTargetPlayer(0);
        setDetail(null); setDetailIndex(0); setRankingIndex(0); setCalendarDay(null);
        setCalendarMonth({year:new Date().getFullYear(),month:new Date().getMonth()});
         setMult(1); setShowVictory(false); setElitePreview(false);
        setPage('game'); setShowPlayers(false);
        Alert.alert(t('Done','Hotovo'),t('All player data deleted.','Všetky údaje hráčov boli vymazané.'));
      } catch(e) {
        console.warn(e);
        Alert.alert(t('Error','Chyba'),t('Could not clear storage. Please try again.','Úložisko sa nepodarilo vymazať. Skús znova.'));
      } finally {resetBusy.current=false;}
    }}]);
};

const selectPlayer = (n, i) => {
  setNames(old => old.map((x, j) => j === i ? n : x));
};

useEffect(() => {
  if (match?.winner == null || match.placementPlay) return;

  victoryPulse.setValue(1);

  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(victoryPulse, {
        toValue: 1.08,
        duration: 260,
        useNativeDriver: true, isInteraction: false
      }),
      Animated.timing(victoryPulse, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true, isInteraction: false
      })
    ])
  );

  loop.start();

  return () => loop.stop();
}, [match?.winner, match?.placementPlay, victoryPulse]);
useEffect(() => {
  if (match && match.winner !== null) {
    setShowVictory(true);
    victoryAnim.setValue(0);

    Animated.timing(victoryAnim, {
      toValue: 1,
      duration: 1800,
      useNativeDriver: true, isInteraction: false
    }).start();
  } else {
    setShowVictory(false);
    victoryAnim.setValue(0);
  }

  return () => victoryAnim.stopAnimation();
}, [match?.winner, victoryAnim]);
 useEffect(()=>{if(match?.winner!=null && !match.placementPlay && !match.placementPending && match.placements?.length>1){setShowVictory(true);victoryAnim.setValue(1);}},[match?.placementPlay]);
  useEffect(() => {
    AsyncStorage.getItem('thinkDARTS_names')
      .then(value => {
        if (value) {
          const saved = JSON.parse(value);
          if (Array.isArray(saved)) {
            setNames(
              Array.from({ length: 6 }, (_, i) =>
                typeof saved[i] === 'string' ? saved[i] : ''
              )
            );
          }
        }
      })
      .catch(console.warn)
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(
        'thinkDARTS_names',
        JSON.stringify(names)
      ).catch(console.warn);
    }
  }, [names, loaded]);
  const { height, width } = useWindowDimensions();
const [drawing, setDrawing] = useState(false);
const [starting, setStarting] = useState(false);
const startingRef = useRef(false);
const [drawPlayer, setDrawPlayer] = useState(0);
const [drawFinished, setDrawFinished] = useState(false);
const [drawReveal,setDrawReveal]=useState(0);
const [drawStarter,setDrawStarter]=useState(0);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.07,
          duration: 650,
          useNativeDriver: true, isInteraction: false
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true, isInteraction: false
        })
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [pulse]);

  const name = i =>
    (names[i]||'').trim() || `PLAYER ${i + 1}`;

  const start = async () => {
    if (startingRef.current || drawing) return;

cancelAudio();
releasePlayer();
startingRef.current = true;
setStarting(true);
await showInterstitial();

    const starter = Math.floor(Math.random() * players);

if (players > 1) {
  setDrawReveal(0);
  setDrawing(true);
  setDrawFinished(false);
  enqueue(token => playClip(require('./assets/dice_roll.wav'), token));

  for (let i = 0; i < 15; i++) {
    setDrawPlayer(i % players);
    await new Promise(resolve =>
      setTimeout(resolve, 70 + i * 18)
    );
  }

  cancelAudio();
  setDrawStarter(starter);
  setDrawPlayer(starter);
  setDrawFinished(true);

  for(let i=1;i<=players;i++){
    setDrawReveal(i);
    enqueue(token => playClip(require('./assets/dice_click.wav'), token));
    await new Promise(resolve=>setTimeout(resolve,220));
  }
  await new Promise(resolve=>setTimeout(resolve,1500));

  cancelAudio();
  setDrawing(false);
  setDrawFinished(false);
}

if(startAnimation){ if(!mutedRef.current) await enqueue(token=>playClip(score180,token,1,.5)); else await new Promise(resolve=>setTimeout(resolve,1500)); }
setMatch({
  id: `${Date.now()}-${Math.random()}`, playerNames: Array.from({length:players},(_,i)=>name(i)), namedPlayers: Array.from({length:players},(_,i)=>!!(names[i]||'').trim()), gameMode:game, turns: [],
  legs: Array(players).fill(0),
  legsToWin: legsToWin,
  legNumber: 1,
  legStarter: starter,
  initialStarter: starter,
  legStats: [],
  currentLegStats: Array.from(
    { length: players },
    () => ({ points: 0, darts: 0 })
  ),
  highestCheckout: Array(players).fill(0),
  highestScore: Array(players).fill(0),
  scores: Array(players).fill(game),
  stats: Array.from({ length: players }, fresh),
  active: starter,
  hits: [],
  last: null,
  winner: null
});

    setHistory([]);
    setSetup(false);
    setMult(1);
    setPage('game');
    setStarting(false);
startingRef.current = false;
  };

  const total = match?.hits.reduce(
    (a, h) => a + h.n * h.m, 0
  ) || 0;

  const hit = (n, m = mult) => {

    if (interstitialBusy.current || !match || (match.winner !== null && !match.placementPlay)) return;

    const hits = [...match.hits, { n, m }];
    
    const earned = total + n * m;

    const remaining =
      match.scores[match.active] - earned;

    const bust =
      remaining < 0 ||
      remaining === 1 ||
      (remaining === 0 && m !== 2);

    const win = !bust && remaining === 0;
    if (bust) enqueue(token => playClip(require('./assets/bust.wav'), token), true);

    setHistory(h => [...h, match]);
    setMult(1);

    if (hits.length === 3 || bust || win) {
if (!mutedRef.current) {
  const points = bust ? 0 : earned;

if (
  win && match.winner === null &&
  match.legs[match.active] + 1 >= match.legsToWin
) {
  const i = match.active;
  const legs = [...match.legs];
  legs[i] += 1;

  const darts = match.stats[i].darts + hits.length;

  const average = (
    3 * (match.stats[i].points + earned) / darts
  ).toFixed(2);

  announceWinner(
    name(i),
    legs.join(' : '),
    legs[i],
    language === 'sk' ? average.replace('.', ',') : average,
    darts,
    Math.max(match.highestScore[i], earned),
    points
  ).catch(console.warn);

 } else if (!bust) {
  enqueue(token => announcePoints(points, token, win), false, points !== 180);
}
}
      const scores = [...match.scores];
      const stats = match.stats.map(x => ({ ...x }));
      const i = match.active;
      const p = bust ? 0 : earned;

      scores[i] -= p;
      stats[i].points += p;
      stats[i].darts += hits.length;
      stats[i].maximums += p === 180 ? 1 : 0;
      stats[i].best = Math.max(stats[i].best, p);

      const legs = [...match.legs];

if (win) legs[i] += 1;

const placing = match.winner !== null || !!match.placementPlay;
const qualified = win && (placing || legs[i] >= match.legsToWin);
const matchWon = qualified && match.winner === null;
const placements = qualified ? [...(match.placements||[]),i] : (match.placements||[]);
const placementDone = placing && placements.length >= players;
const pending = matchWon && players>1;
// A new leg is legal only before the match has a winner.
const nextLeg = win && match.winner === null && !matchWon && !match.placementPlay;
const nextEligible = from => {for(let k=1;k<=players;k++){const j=(from+k)%players;if(!placements.includes(j))return j;}return from;};
const nextStarter = nextEligible(match.legStarter);

const currentLegStats = match.currentLegStats.map(x => ({ ...x }));

currentLegStats[i].points += p;
currentLegStats[i].darts += hits.length;

const highestCheckout = [...match.highestCheckout];

if (win) {
  highestCheckout[i] = Math.max(highestCheckout[i], p);
}

const highestScore = [...match.highestScore];

if (!bust) {
  highestScore[i] = Math.max(highestScore[i], p);
}

const legStats = win
  ? [...match.legStats, {
      leg: match.legNumber,
      winner: i,
      stats: currentLegStats
    }]
  : match.legStats;

setMatch({
  ...match,
  turns: [...(match.turns||[]), {player:i, leg:match.legNumber, startScore:match.scores[i], checkout:win, hits, points:p, bust}],
  finishedAt: (matchWon&&!pending)||placementDone ? Date.now() : null,
  placements, placementPending: pending, placementPlay: placing&&!placementDone,
  legStats,
  highestCheckout,
highestScore,
  currentLegStats: nextLeg
    ? Array.from({ length: players },
        () => ({ points: 0, darts: 0 }))
    : currentLegStats,
  legs,
  scores: placing || matchWon ? placementScores({...match,scores},currentLegStats,placements) : nextLeg ? scores.map(()=>match.gameMode) : scores,
  stats,
  hits: [],
  last: nextLeg ? null : {
    hits,
    player: i,
    total: earned,
    bust
  },
  legNumber: match.legNumber + (nextLeg ? 1 : 0),
  legStarter: nextLeg ? nextStarter : match.legStarter,
  active: nextLeg ? nextStarter : placing && qualified && !placementDone ? nextEligible(i) : win ? i : nextEligible(i),
  winner: matchWon ? i : match.winner
});

// Natural break after a completed leg, never during a visit.
if (nextLeg) void showInterstitial();

    } else {
      setMatch({ ...match, hits });
    }
  };

  const undo = () => {
    
    if (!history.length) return;
    const previous = history[history.length - 1];
    // Only invalidate commentary if undo crosses a completed turn.
    cancelAudio();

    setMatch(previous);
    setHistory(h => h.slice(0, -1));
    setMult(1);
  };

  const avg = x => x.darts
    ? (3 * x.points / x.darts).toFixed(2)
    : '0.00';

  const shown = match?.hits.length
    ? match.hits
    : match?.last?.hits || [];
const checkout = (() => {
  if (!match || (match.winner !== null && !match.placementPlay)) return [];

  const left = match.scores[match.active] - total;
  const darts = 3 - match.hits.length;

  if (left < 2 || left > 170) return [];

  const doubles = [20, 16, 18, 12, 10, 8, 25,
    4, 2, 1, 6, 14, 15, 17, 19, 13, 11, 9, 7, 5, 3
  ].map(n => ({ v: n * 2, t: `D${n}` }));

  const shots = [
    ...Array.from({ length: 20 }, (_, i) => ({
      v: (20 - i) * 3, t: `T${20 - i}`
    })),
    { v: 50, t: 'D25' },
    ...Array.from({ length: 20 }, (_, i) => ({
      v: 20 - i, t: `S${20 - i}`
    })),
    { v: 25, t: 'S25' },
    ...doubles
  ];

  const routes=[];
  const find=(score,count,path=[])=>{if(count===1){const d=doubles.find(x=>x.v===score);if(d)routes.push([...path,d.t]);return;}for(const shot of shots){if(shot.v<score)find(score-shot.v,count-1,[...path,shot.t]);}};
  for(let n=1;n<=darts;n++)find(left,n);
  const cost=r=>[r.length,r.filter(x=>x[0]==='T').length,r.slice(0,-1).filter(x=>x[0]==='D').length,doubles.findIndex(d=>d.t===r[r.length-1])];
  routes.sort((a,b)=>{const x=cost(a),y=cost(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]-y[i];return 0;});
  if(routes.length)return routes[0];
  return [];
})();
  const elitePlayerRows = (()=>{
    if(!detail) return [];
    const keyOf=n=>n.trim().toLowerCase();
    const names=new Map();
    const add=(n)=>{if(typeof n==='string'&&n.trim()) names.set(keyOf(n),n);};
    savedPlayers.forEach(add);
    detail.playerNames.forEach((n,i)=>{if(namedPlayer(detail,i))add(n);});
    archive.forEach(m=>m.playerNames.forEach((n,i)=>{if(completedPlayer(m,i))add(n);}));
    const records=[detail,...archive.slice().sort((a,b)=>b.finishedAt-a.finishedAt)];
    return [...names].map(([key,name])=>{
      const record=records.find(m=>m.playerNames.some((n,i)=>keyOf(n)===key&&completedPlayer(m,i)));
      if(record)return {key,name,record,index:record.playerNames.findIndex((n,i)=>keyOf(n)===key&&completedPlayer(record,i))};
      return {key,name,record:null,index:0};
    });
  })();
  const initialEliteKey=detail?.playerNames[resultOrder(detail)[detailIndex]]?.trim().toLowerCase();
  const elitePosition=Math.max(0,elitePlayerRows.findIndex(r=>r.key===(elitePlayerKey||initialEliteKey)));
  const eliteSelected=elitePlayerRows[elitePosition];
  const cycleElite=step=>{if(elitePlayerRows.length)setElitePlayerKey(elitePlayerRows[(elitePosition+step+elitePlayerRows.length)%elitePlayerRows.length].key);};
  const cycleMatch=step=>setDetailIndex(i=>(i+step+detail.playerNames.length)%detail.playerNames.length);
  const compact = height < 750;
  const [gameHeight, setGameHeight] = useState(0);
  const [detailHeight,setDetailHeight]=useState(0);
  const topInset=Platform.OS==='android'?Math.max(0,StatusBar.currentHeight||0):0;
  const available = gameHeight || height - topInset - 100;
  const rowCount=match?.winner!=null&&!match.placementPlay&&!match.placementPending?9:8;
  // Allocate the measured game viewport once; checkout never changes its geometry.
  const gameSpace=Math.max(1,available-5-(rowCount+2)*2);
  const cardHeight=Math.floor(gameSpace*.19);
  const boardHeight=Math.floor(gameSpace*.25);
  const dartHeight=Math.floor(gameSpace*.06);
  const bh=Math.floor((gameSpace-cardHeight-boardHeight-dartHeight)/rowCount);
  const boardSize=Math.min(width*.46,boardHeight);
  const opponentWidth=Math.floor(Math.min(42,(width-18)*.105));
  const activeWidth=width-18-(players-1)*(opponentWidth+3);


  return (
    <SafeAreaView style={[s.safe,{paddingTop:topInset,paddingBottom:Platform.OS==='android'?24:0}]}>
    {muteButton()}
    {match && page==='game' && <View pointerEvents="none" style={[controlStyle(12),{backgroundColor:'#211B0D',justifyContent:'center',paddingTop:0}]}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFE58A',fontSize:8,fontWeight:'900',width:'100%',textAlign:'center'}}>{({normal:'NORMAL',funny:'FUNNY',pro:'PRO',off:'OFF'})[commentator]||String(commentator).toUpperCase()}</Text><Text style={{color:'#FFE58A',fontSize:19,fontWeight:'900'}}>{game}</Text></View>}


    {page==='archive' && <View style={{position:'absolute',top:topInset+4,left:9,zIndex:10000,elevation:25,width:78,height:36}}><Button label={t('‹ BACK','‹ SPÄŤ')} selected steady onPress={()=>setPage(match?'stats':'game')}/></View>}
    <Modal
  visible={startAnimation && starting && !drawing}
  animationType="fade"
  transparent={false}
  statusBarTranslucent
  onRequestClose={() => {}}
>
  <View style={{
    flex: 1,
    backgroundColor: '#080808',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#D4AF37'
  }}>

    <Image source={require('./assets/luxury_intro_180.jpg')} resizeMode="contain" style={[StyleSheet.absoluteFillObject,{width:'100%',height:'100%'}]} />
{muteButton()}
  </View>
</Modal>
    <Modal
  visible={showIntro}
  animationType="fade"
  transparent={false}
  statusBarTranslucent
  onRequestClose={() => {}}
>
  <View style={{
    flex: 1,
    backgroundColor: '#080808',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#D4AF37'
  }}>
    {muteButton()}
    <Image
      source={require('./assets/intro_180.jpg')}
      resizeMode="cover"
      style={{
        ...StyleSheet.absoluteFillObject,
        width: "100%", height: "100%", opacity: page==='game'?1:0.65
      }}
    />

    <Animated.View style={{
      alignItems: 'center',
      opacity: introOpacity,
      transform: [{ scale: introScale }]
    }}>
      <Text style={{
        color: '#FFD700',
        fontSize: 70,
        textShadowColor: '#FFD700',
        textShadowRadius: 25
      }}>
        ♛
      </Text>

      <Text style={{
        color: '#FFE58A',
        fontSize: 48,
        fontWeight: '900',
        textShadowColor: '#D4AF37',
        textShadowRadius: 25
      }}>
        thinkDARTS
      </Text>

      <Text style={{
        color: '#D4AF37',
        fontSize: 13,
        letterSpacing: 3,
        fontWeight: '900',
        marginTop: 20
      }}>
        AIM. THROW. DOMINATE.
      </Text>

      <View style={{
        width: 220,
        height: 3,
        backgroundColor: '#FFD700',
        marginTop: 35,
        borderRadius: 5
      }} />
    </Animated.View>
  </View>
</Modal>
    {!match && (
  <Image
    source={(page==='game'||page==='ranking')?require('./assets/luxury_menu.png'):require('./assets/background.png')}
    resizeMode={page==='game'?"stretch":"cover"}
    pointerEvents="none"
    style={{
      ...StyleSheet.absoluteFillObject,
      width: '100%',
      height: '100%',
      opacity: 0.65
    }}
  />
)}

      <StatusBar
        barStyle="light-content"
      />

{!match && (page==='game'||page==='ranking') ? (!setup || page==='ranking' ? <View style={{height:92,alignItems:'center',justifyContent:'center',marginHorizontal:55}}><Image source={require('./assets/luxury_logo.png')} resizeMode="contain" style={{width:'100%',height:90}}/></View>:null) : (<View style={[
  s.header,
  {
    paddingTop: 4,
    paddingBottom: 5, flexShrink: 0, minHeight:match && page==='game'?50:0
  }
]}>

  {!match && page!=='archive' && (
    <Animated.Text style={{
      color: '#FFE28A',
      fontSize: 32,
      textAlign: 'center',
      textShadowColor: '#FFD700',
      textShadowRadius: 22,
      textShadowOffset: { width: 0, height: 2 },
      transform: [{ scale: pulse }]
    }}>
      ♛
    </Animated.Text>
  )}

  <Animated.Text style={[
    s.logo,
    {
      fontSize: page==='archive' ? 21 : match ? Math.min(21,(width-120)/5.5) : 32,
      color: '#FFE28A',
      fontWeight: '900',
      textShadowColor: '#D4AF37',
      textShadowRadius: 24,
      textShadowOffset: { width: 0, height: 3 },
      transform: [{ scale: pulse }]
    }
  ]}>
    thinkDARTS
  </Animated.Text>

  <Text style={[
    s.sub,
    { letterSpacing: 2, marginTop: 2 }
  ]}>
    AIM. THROW. DOMINATE.
  </Text>

</View>)}

      {page === 'ranking' ? (
        <RankingScreen period={rankPeriod} setPeriod={setRankPeriod} player={rankPlayer} setPlayer={setRankPlayer} archive={archive} elite={isElite} t={t} onBack={()=>setPage('game')} onUnlock={()=>setShowStore(true)} onMatch={(m,i)=>{setDetailOrigin('ranking');setDetail(m);setDetailIndex(resultOrder(m).indexOf(i));setElitePreview(false);setPage('detail');}} />
      ) : page === 'archive' ? (
        <View style={{flex:1,minHeight:0}}>
          <ScrollView style={{flex:1,overflow:'hidden',minHeight:0}} contentContainerStyle={[s.pad,{paddingBottom:4}]}>
          <Text style={[s.title,{fontSize:14,marginVertical:3}]}>{t('MATCH HISTORY','HISTÓRIA ZÁPASOV')}</Text>
          {!archive.length&&<Text style={s.sub}>{t('No completed matches yet.','Zatiaľ žiadne dokončené zápasy.')}</Text>}
          <MatchCalendar locked={!isElite} cellHeight={Math.max(20,Math.min(32,Math.floor((height-topInset-360)/6)))} archive={archive} t={t} selected={calendarDay} setSelected={setCalendarDay} month={calendarMonth} setMonth={setCalendarMonth} onMatch={m=>{if(!isElite){setShowStore(true);return;}setDetailOrigin('archive');setElitePreview(false);setDetailIndex(0);setDetail(m);setPage('detail');}}/>
        </ScrollView>
        </View>
      ) : page === 'detail' && detail ? (
        <Modal visible transparent={false} onRequestClose={()=>setPage(detailOrigin)}>
          <SafeAreaView style={{flex:1,backgroundColor:'#080808',paddingTop:topInset,paddingBottom:Platform.OS==='android'?24:0}}>
          <Text style={{color:G,textAlign:'center',fontWeight:'900',fontSize:15,paddingVertical:5}}>{elitePreview?t('♛ ELITE – DETAILED STATISTICS','♛ ELITE – DETAILNÉ ŠTATISTIKY'):t('LAST MATCH','POSLEDNÝ ZÁPAS')}</Text>
          <View style={{flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:8,height:42}}><View style={{width:44,height:36}}><Button label="‹" onPress={()=>isElite&&(elitePreview?cycleElite(-1):cycleMatch(-1))}/></View><Animated.Text style={{flex:1,color:'#FFE58A',fontSize:24,fontWeight:'900',textAlign:'center',opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.45,1]})}}>{elitePreview&&isElite?eliteSelected?.name:detail.playerNames[resultOrder(detail)[detailIndex]]}</Animated.Text><View style={{width:44,height:36}}><Button label="›" onPress={()=>isElite&&(elitePreview?cycleElite(1):cycleMatch(1))}/></View></View>
          <View style={{flexDirection:'row',gap:5,paddingHorizontal:8,paddingBottom:4,height:46,flexShrink:0,backgroundColor:'#080808',zIndex:2,elevation:2}}><Button label={`${isElite?'':'🔒 '}${t('LAST MATCH','POSLEDNÝ ZÁPAS')} (DETAIL STATS)`} selected={!elitePreview} onPress={()=>setElitePreview(false)}/><Button label={isElite?'♛ ELITE STATS':'🔒 ELITE STATS'} selected={elitePreview} onPress={()=>setElitePreview(true)}/></View>
          <View style={{flex:1,minHeight:0,overflow:"hidden",marginVertical:8,backgroundColor:"#080808"}}>{elitePreview?<ScrollView key={`elite-${eliteSelected?.key||detailIndex}`}  style={{flex:1}} contentContainerStyle={{paddingTop:6,paddingBottom:4}}>{isElite?(eliteSelected?.record?<PlayerDetail record={eliteSelected.record} index={eliteSelected.index} t={t} width={width} archive={archive} bodyHeight={detailHeight||height-130} elite hideName onBestMatch={(m,i)=>{setDetail(m);setDetailIndex(resultOrder(m).indexOf(i));setElitePreview(false);}}/>:<View style={{padding:12,gap:12}}><View style={{flexDirection:'row',alignItems:'center',gap:8}}><View style={{width:44,height:36}}><Button label="‹" selected onPress={()=>cycleElite(-1)}/></View><Text style={{flex:1,color:G,fontSize:19,fontWeight:'900',textAlign:'center'}}>{eliteSelected?.name}</Text><View style={{width:44,height:36}}><Button label="›" selected onPress={()=>cycleElite(1)}/></View></View><Text style={s.sub}>{t('No matches yet','Zatiaľ žiadne zápasy')}</Text></View>):<><Text style={{color:G,textAlign:'center',padding:8,fontWeight:'bold'}}>{t('DEMO DATA • LOCKED PREVIEW','UKÁŽKOVÉ ÚDAJE • ZAMKNUTÝ NÁHĽAD')}</Text><LockedElite t={t} onUnlock={()=>setShowStore(true)}>{(()=>{const demo=demoEliteMatches();return <PlayerDetail record={demo[demo.length-1]} index={0} t={t} width={width} archive={demo} bodyHeight={detailHeight||height-130} elite preview hideName/>;})()}</LockedElite></>}</ScrollView>:!isElite?<ScrollView><Text style={s.sub}>{t('DEMO DATA • LOCKED PREVIEW','UKÁŽKOVÉ ÚDAJE • ZAMKNUTÝ NÁHĽAD')}</Text><LockedElite t={t} onUnlock={()=>setShowStore(true)}>{(()=>{const demo=demoEliteMatches();return <PlayerDetail record={demo[0]} index={0} t={t} width={width} archive={demo} bodyHeight={height-180} elite={false} hideName/>;})()}</LockedElite></ScrollView>:<View style={{flex:1}} onLayout={e=>setDetailHeight(e.nativeEvent.layout.height)}><FitMatch key={detailIndex} height={detailHeight||height-130} width={width}><PlayerDetail record={detail} index={resultOrder(detail)[detailIndex]} t={t} width={width} archive={archive} bodyHeight={detailHeight||height-130} elite={false} hideName/></FitMatch></View>}</View>
          {!isElite&&<View style={{height:46,marginHorizontal:8,flexShrink:0}}><Button label={tier==='pro'?t('♛ UPGRADE ELITE – 2.00 €','♛ UPGRADE ELITE – 2,00 €'):t('♛ UNLOCK ELITE','♛ ODOMKNÚŤ ELITE')} selected onPress={()=>setShowStore(true)}/></View>}
          <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:8,paddingVertical:4,gap:5,height:46,flexShrink:0,backgroundColor:'#080808',zIndex:2,elevation:2}}>
            <Button label={t('BACK','SPÄŤ')} selected glowing onPress={()=>setPage(detailOrigin)}/>
          </View>
        {showStore&&(<Modal visible={showStore} animationType="slide" onRequestClose={()=>{if(interactiveDemo){cancelAudio();setInteractiveDemo(false);}else {cancelAudio();setShowStore(false);}}}><SafeAreaView style={{flex:1,backgroundColor:'#090909',paddingTop:topInset,paddingHorizontal:12}}><ScrollView contentContainerStyle={{gap:10,paddingBottom:16}}>{interactiveDemo?<InteractiveEliteDemo t={t} width={width-24} onExit={()=>{cancelAudio();setInteractiveDemo(false);}} onFunny={playFunnyDemo}/>:<><View style={{height:44}}><Button label={t('TRY INTERACTIVE ELITE DEMO','VYSKÚŠAŤ INTERAKTÍVNE ELITE DEMO')} selected onPress={()=>setInteractiveDemo(true)}/></View><Text style={{color:'#FFE58A',fontSize:28,fontWeight:'900',textAlign:'center'}}>♛ thinkDARTS</Text><Text style={{color:G,textAlign:'center',letterSpacing:2}}>AIM. THROW. DOMINATE.</Text>{[
['free','FREE','0 €',t('Basic version','Základná verzia'),t('301/501, 1–6 players, saved players, NORMAL commentator, match statistics, ranking and progress','301/501, 1–6 hráči, ukladanie hráčov, NORMAL komentátor, štatistiky zápasu, rebríček a progres')],
['pro','PRO','3,99 €',t('Ad-free • lifetime','Bez reklám • doživotne'),t('All FREE features without ads or monthly fees','Všetky funkcie FREE bez reklám a mesačných poplatkov')],
['elite','♛ ELITE','4,99 €',t('All features • lifetime','Všetky funkcie • doživotne'),t('All PRO features, FUNNY commentator, detailed statistics, history, heat maps, advanced charts, filters, head-to-head and overall scoring breakdown','Všetky funkcie PRO, FUNNY komentátor, detailné štatistiky, história, tepelné mapy, grafy, filtre, štatistiky proti súperom a celkové bodové rozloženie')]
].map(([id,title,price,subtitle,description])=><View key={id} style={{backgroundColor:id==='elite'?'#241C0B':'#15130E',borderColor:G,borderWidth:2,borderBottomWidth:5,borderRadius:14,padding:12,gap:5}}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:G,fontSize:23,fontWeight:'900'}}>{title}</Text><Text style={{color:'#FFE58A',fontSize:23,fontWeight:'900'}}>{id==='free'?price:products.find(p=>productId(p)===skuFor(id))?.displayPrice||t('Unavailable','Nedostupné')}</Text></View><Text style={{color:'#E0E0E0',fontSize:16,fontWeight:'700'}}>{subtitle}</Text><Text style={{color:'#AAAAAA',fontSize:13}}>({description})</Text>{id==='elite'&&<><Text style={s.title}>{t('FUNNY COMMENTATOR – TRY IT','FUNNY KOMENTÁTOR – UKÁŽKY')}</Text><View style={{height:44,flexDirection:'row',gap:6}}>{[0,20,39].map(points=><Button key={points} label={`▶ ${points}`} onPress={()=>playFunnyDemo(points)}/>)}</View></>}{id==='free'&&<Text style={{color:'#EF6666'}}>{t('Contains ads','Obsahuje reklamy')}</Text>}<View style={{height:36}}><Button selected={tier===id} label={tier===id?t('ACTIVE','AKTÍVNE'):id==='free'||tier==='elite'?t('INCLUDED','ZAHRNUTÉ'):buying?t('PLEASE WAIT','ČAKAJTE'):t('BUY','KÚPIŤ')} onPress={()=>buy(id)}/></View></View>)}{!isElite&&<Text style={{color:'#E0E0E0',textAlign:'center'}}>{t('PRO → ELITE upgrade: 2,00 €','Prechod PRO → ELITE: 2,00 €')}</Text>}<View style={{height:44}}><Button label={t('RESTORE PURCHASES','OBNOVIŤ NÁKUPY')} onPress={restoreButton}/></View><View style={{height:44}}><Button label={t('BILLING DIAGNOSTICS','DIAGNOSTIKA NÁKUPOV')} onPress={retryBillingDiagnostics}/></View>{privacyRequired&&<View style={{height:44}}><Button label={t('PRIVACY OPTIONS','OCHRANA SÚKROMIA')} onPress={privacyOptions}/></View>}<View style={{height:44}}><Button label={t('BACK','SPÄŤ')} onPress={()=>{cancelAudio();setShowStore(false);}}/></View></>}</ScrollView></SafeAreaView></Modal>)}
        </SafeAreaView></Modal>
      ) : !match && !setup ? (
        <ScrollView style={{flex:1}} contentContainerStyle={{paddingHorizontal:16,paddingTop:4,gap:9,paddingBottom:Math.max(100,height*.18)}}>
          <View style={{height:40,flexDirection:'row',gap:6}}><LuxuryChoice label="🇸🇰 SLOVENČINA" selected={language==='sk'} onPress={()=>setLanguage('sk')}/><LuxuryChoice label="🇬🇧 ENGLISH" selected={language==='en'} onPress={()=>setLanguage('en')}/></View>
          <LuxuryMenuRow icon={require('./assets/luxury_start.png')} label={t('START GAME','ZAČAŤ HRU')} sub={t('SELECT GAME','VYBRAŤ HRU')} primary pulseLabel onPress={()=>setSetup(true)}/>
          <LuxuryMenuRow icon={require('./assets/luxury_players.png')} label={t('MY PLAYERS','MOJI HRÁČI')} sub={t('MANAGE PLAYERS','SPRÁVA HRÁČOV')} onPress={()=>setShowPlayers(true)}/>
          <LuxuryMenuRow icon={require('./assets/luxury_crown.png')} label="RANKING" pulseLabel onPress={()=>{setRankPlayer(null);setPage('ranking');}}/>
          <LuxuryMenuRow icon={require('./assets/luxury_stats.png')} label={t('STATS','ŠTATISTIKY')} sub={t('DETAILED RESULTS','DETAILNÉ VÝSLEDKY')} onPress={()=>{const m=(isElite?archive:demoEliteMatches()).slice().sort((a,b)=>b.finishedAt-a.finishedAt)[0];if(!m){Alert.alert('ELITE STATS',t('Complete a match first.','Najprv dokonči zápas.'));return;}setDetailOrigin('game');setDetail(m);setDetailIndex(0);setElitePreview(true);setPage('detail');}}/>
          <LuxuryMenuRow icon={require('./assets/luxury_history.png')} label={t('HISTORY','HISTÓRIA')} sub={t('SAVED MATCHES','ULOŽENÉ ZÁPASY')} onPress={()=>setPage('archive')}/>
          <LuxuryMenuRow icon={require('./assets/luxury_about.png')} label={t('ABOUT','O APLIKÁCII')} sub={t('VERSION AND UPDATES','VERZIA A AKTUALIZÁCIE')} onPress={showAbout}/>
          {!isElite&&<LuxuryMenuRow label="FREE / PRO / ELITE" sub={t('CHOOSE YOUR VERSION','VYBER SI SVOJU VERZIU')} onPress={()=>setShowStore(true)} wide/>}
        </ScrollView>
      ) : !match ? (
        <ScrollView
  style={{ flex: 1 ,overflow:'hidden',minHeight:0}}
  contentContainerStyle={[
    s.pad,
    {
      flexGrow: 0,
      justifyContent: 'flex-start',
      gap: 3,
      paddingBottom: 8
    }
  ]}
  keyboardShouldPersistTaps="handled"
>
<View style={{height:58,flexDirection:'row',alignItems:'center',paddingLeft:46,gap:5}}>
  <Image source={require('./assets/luxury_logo.png')} resizeMode="contain" style={{flex:1,height:56}}/>
  <View style={[lux.frame,{width:78,height:48,padding:2}]}><Text style={{color:'#FFE58A',fontSize:12,textAlign:'center'}}>◎</Text><View style={{flex:1,flexDirection:'row',gap:2}}><LuxuryChoice label="SK" selected={language==='sk'} onPress={()=>setLanguage('sk')}/><LuxuryChoice label="EN" selected={language==='en'} onPress={()=>setLanguage('en')}/></View></View>
</View>
<View style={[lux.frame,{backgroundColor:'#E9B91E',borderWidth:2,borderRadius:8}]}><Text style={[lux.heading,{color:'#171208',fontSize:19}]}>♛ {t('GAME SETUP','HRA')} ♛</Text></View>
<View style={[s.row,{height:44,flexShrink:0}]}>{[501,301].map(g=><LuxuryChoice key={g} label={g} selected={game===g} onPress={()=>setGame(g)}/>)}</View>
<View style={{flexDirection:'row',gap:7}}>
  <View style={{flex:1,minWidth:0}}><Text numberOfLines={1} adjustsFontSizeToFit style={[lux.heading,{fontSize:13}]}>♟ {t('PLAYERS','POČET HRÁČOV')}</Text><View style={{height:44,flexDirection:'row',gap:3}}><LuxuryChoice label="−" onPress={()=>{setPlayers(n=>Math.max(1,n-1));setTargetPlayer(0);}}/><View style={[lux.frame,{flex:1,backgroundColor:'#E9B91E',alignItems:'center',justifyContent:'center'}]}><Text style={{color:'#111',fontSize:24,fontWeight:'900'}}>{players}</Text></View><LuxuryChoice label="+" onPress={()=>setPlayers(n=>Math.min(6,n+1))}/></View></View>
  <View style={{width:1,backgroundColor:'#D4AF37',marginVertical:5}}/>
  <View style={{flex:1,minWidth:0}}><Text numberOfLines={1} adjustsFontSizeToFit style={[lux.heading,{fontSize:13}]}>♜ {t('LEGS TO WIN','LEGY NA VÝHRU')}</Text><View style={{height:44,flexDirection:'row',gap:3}}><LuxuryChoice label="−" onPress={()=>setLegsToWin(n=>Math.max(1,n-1))}/><View style={[lux.frame,{flex:1,backgroundColor:'#E9B91E',alignItems:'center',justifyContent:'center'}]}><Text style={{color:'#111',fontSize:24,fontWeight:'900'}}>{legsToWin}</Text></View><LuxuryChoice label="+" onPress={()=>setLegsToWin(n=>Math.min(9,n+1))}/></View></View>
</View>
<TouchableOpacity onPress={()=>{const empty=names.slice(0,players).findIndex(n=>!n?.trim());if(empty>=0)setTargetPlayer(empty);setShowPlayers(true);}} style={[lux.frame,{height:42,marginHorizontal:12,marginVertical:4,borderWidth:3,borderRadius:9,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,elevation:5}]}><Text style={{color:'#FFE58A',fontSize:20,fontWeight:'900'}}>♟+</Text><Text style={{color:'#FFE58A',fontSize:17,fontWeight:'900'}}>{t('ADD PLAYER','PRIDAŤ HRÁČA')}</Text><Text style={{color:'#D4AF37',fontSize:21}}>›</Text></TouchableOpacity>

          <View style={{ gap: 4, flexDirection: players > 2 ? 'row' : 'column', flexWrap: players > 2 ? 'wrap' : 'nowrap' }}>
  {Array.from({ length: players }, (_, i) => (
    <TouchableOpacity
      key={i}
      onPress={() => {
        setTargetPlayer(i);
        setShowPlayers(true);
      }}
      style={[lux.frame, {
        height: 60,
        width: players > 2 ? '48.8%' : '100%',
        padding: 3,
        justifyContent: 'center',
        backgroundColor: '#171208',
        borderColor: '#D4AF37',
        borderWidth: 2,
        elevation: 4,
        opacity: 1
      }]}
    >
      <Text numberOfLines={1} adjustsFontSizeToFit style={{
        color: '#FFE58A',
        fontSize: players > 2 ? 13 : 17,
        fontWeight: '900',
        textAlign: 'center'
      }}>
        {i + 1}. {names[i]?.trim() || t('SELECT PLAYER', 'VYBER HRÁČA')}  ✎
      </Text>{(()=>{const rr=rankingRows(archive,0);const a=names[i]?.trim()?rr.find(x=>x.name.trim().toLowerCase()===names[i].trim().toLowerCase()):undefined;return <Text numberOfLines={2} style={{color:'#FFF',fontSize:10,textAlign:'center'}}>RANKING {a?`#${rr.indexOf(a)+1}`:'–'} • BEST 3-DART AVG: {a?.bestAvg?.toFixed(2)??'–'}</Text>;})()}
    </TouchableOpacity>
  ))}
</View>
        <Text style={lux.heading}>♫ {t('COMMENTATOR', 'KOMENTÁTOR')}</Text>

<View style={[s.row,{height:48,flexShrink:0,overflow:'hidden'}]}>
  {['off', 'normal', 'funny'].map(mode => (
    <LuxuryChoice
      key={mode}
      icon={{normal:'🎙',funny:'😄',off:'🔇'}[mode]}
      label={mode==='funny'&&!isElite?'🔒 FUNNY':t(mode.toUpperCase(), {
  off: 'OFF', normal: 'NORMAL',
  funny: 'FUNNY'
}[mode])}
      selected={commentator === mode}
      onPress={() => { if(mode==='funny'&&!requireElite())return; if(mode!==commentator) { cancelAudio(); setCommentator(mode); } }}
    />
  ))}
</View>
          {drawing ? (
  <Modal
  visible={drawing}
  animationType="fade"
  transparent={false}
  statusBarTranslucent
  onRequestClose={() => {}}
>
  <View style={{
    flex: 1,
    backgroundColor: '#080808',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 0
  }}>
    <Image pointerEvents="none" source={require('./assets/luxury_menu.png')} resizeMode="cover" style={{...StyleSheet.absoluteFillObject,width:undefined,height:undefined,opacity:.45}}/>
    {muteButton()}
    <Image source={require('./assets/luxury_logo.png')} resizeMode="contain" style={{width:'80%',height:Math.min(100,height*.14),marginBottom:12}}/>
    <View style={{borderWidth:1.5,borderColor:G,borderRadius:10,backgroundColor:'#100D08',paddingHorizontal:16,paddingVertical:6,marginBottom:14}}>
      <Text style={{color:G,fontSize:14,fontWeight:'900',textAlign:'center'}}>{drawFinished?t('PLAYER ORDER','PORADIE HRÁČOV'):t('DRAWING...','LOSUJEME...')}</Text>
    </View>
    <View style={{width:'90%',maxWidth:440,gap:7}}>
      {Array.from({length:players},(_,i)=>{
        const revealed=drawFinished&&drawReveal>i;
        const first=i===0;
        const active=first&&revealed;
        return <View key={i} style={{height:Math.max(46,Math.min(78,(height-250)/players)),borderWidth:active?3:1.5,borderColor:active?'#FFE58A':G,borderRadius:14,backgroundColor:'#100D08',flexDirection:'row',alignItems:'center',paddingHorizontal:10,gap:10,elevation:active?8:2,shadowColor:'#FFD700'}}>
          {active&&<Animated.View pointerEvents="none" style={[StyleSheet.absoluteFillObject,{borderRadius:11,borderWidth:3,borderColor:'#FFD700',opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.2,1]})}]}/>}
          <View style={{width:36,height:36,borderWidth:1.5,borderColor:G,borderRadius:8,alignItems:'center',justifyContent:'center'}}><Text style={{color:G,fontSize:22,fontWeight:'900'}}>{i+1}.</Text></View>
          <Text numberOfLines={1} adjustsFontSizeToFit style={{flex:1,color:active?'#FFE58A':'#FFF8E8',fontSize:28,fontWeight:'900'}}>{revealed?name((drawStarter+i)%players):first&&!drawFinished?name(drawPlayer):'—'}</Text>
          {active&&<View style={{alignItems:'center',maxWidth:'30%'}}><Text style={{color:G,fontSize:22}}>♛</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{color:G,fontSize:10,fontWeight:'900'}}>{t('STARTS THE GAME','ZAČÍNA HRU')}</Text></View>}
        </View>;
      })}
    </View>
    <View style={{flexDirection:'row',alignSelf:'center',alignItems:'stretch',gap:8,marginTop:16}}>
      <View style={{borderWidth:2,borderColor:G,borderRadius:10,paddingHorizontal:14,paddingVertical:9,backgroundColor:'#100D08'}}><Text style={{color:'#FFE58A',fontWeight:'900',textAlign:'center'}}>{t(({funny:'FUNNY MODE',normal:'NORMAL MODE',off:'COMMENTATOR OFF'})[commentator],({funny:'ZÁBAVNÝ MÓD',normal:'NORMAL MÓD',off:'BEZ KOMENTÁTORA'})[commentator])}</Text></View>
      <View style={{borderWidth:2,borderColor:G,borderRadius:10,paddingHorizontal:18,paddingVertical:7,backgroundColor:G,justifyContent:'center'}}><Text style={{color:'#080808',fontSize:20,fontWeight:'900',textAlign:'center'}}>{game}</Text></View>
    </View>
  </View>
</Modal>
) : (
  <View style={{
    height: 50,
    flexShrink: 0,
    marginTop: 2,
    marginBottom: 2,
    borderRadius: 18,
    backgroundColor: '#B8860B',
    elevation: 12,
    shadowColor: '#FFD700'
  }}>
    <Button
      label={t('START MATCH', 'SPUSTIŤ ZÁPAS')} icon="▶" large
      selected
      glowing
      onPress={start}
    />
  </View>
)}

<View style={{height:44}}><LuxuryChoice label={t('‹ BACK','‹ SPÄŤ')} onPress={()=>setSetup(false)}/></View>
        </ScrollView>

      ) : page === 'info' ? (

  <ScrollView style={{flex:1,minHeight:0,overflow:"hidden"}} contentContainerStyle={s.pad}>

    <Text style={s.title}>
  {t('HOW TO PLAY', 'AKO HRAŤ')}
</Text>

<View style={s.panel}>
  <Text style={s.title}>301 / 501</Text>

  <Text style={s.bt}>
    {t('Each player throws up to 3 darts per turn.', 'Každý hráč hádže maximálne 3 šípky za kolo.')}
  </Text>

  <Text style={s.bt}>
    {t('SINGLE = x1', 'JEDNODUCHÝ = x1')}
  </Text>

  <Text style={s.bt}>
    {t('DOUBLE = x2', 'DVOJITÝ = x2')}
  </Text>

  <Text style={s.bt}>
    {t('TRIPLE = x3', 'TROJITÝ = x3')}
  </Text>

  <Text style={s.bt}>
    {t('0 = MISS', '0 = MINUTIE')}
  </Text>

  <Text style={s.bt}>
    {t('DOUBLE 25 = BULL 50', 'DVOJITÁ 25 = STRED 50')}
  </Text>

  <Text style={s.bt}>
    {t('Finish exactly on zero with a DOUBLE.', 'Hru ukonči presne na nule dvojitým zásahom.')}
  </Text>

  <Text style={s.bt}>
    {t('BUST cancels the entire turn.', 'BUST ruší celé kolo hodov.')}
  </Text>

  <Text style={s.bt}>
    {t('UNDO corrects your last dart.', 'SPÄŤ opraví posledný hod.')}
  </Text>
</View>

    <Button
      label={t('BACK TO GAME', 'SPÄŤ DO HRY')}
      selected
      onPress={() => setPage('game')}
    />

  </ScrollView>

) : page === 'stats' ? (

        <ScrollView style={{flex:1,overflow:'hidden',minHeight:0}} contentContainerStyle={[s.pad,{flexGrow:1,paddingBottom:10,gap:6}]}>
          <Text style={[s.title,{fontSize:19,marginVertical:3}]}>{t('MATCH STATISTICS','ŠTATISTIKY ZÁPASU')}</Text>
          <View style={[s.row,{height:44}]}>
            <Button label={isElite?'ELITE STATS':'🔒 ELITE STATS'} selected glowing onPress={()=>{setDetailOrigin('stats');setElitePreview(true);setDetailIndex(0);setDetail(match);setPage('detail');}}/>
            <Button label={t('HISTORY','HISTÓRIA')} onPress={()=>setPage('archive')}/>
          </View>
          {(()=>{const finished=match.winner!==null&&!match.placementPlay&&!match.placementPending;
          const medals=[require('./assets/medal_1.png'),require('./assets/medal_2.png'),require('./assets/medal_3.png'),require('./assets/medal_4.png')];
          const art=[require('./assets/podium_darts_1.png'),require('./assets/podium_darts_2.png'),require('./assets/podium_darts_3.png'),require('./assets/podium_darts_4.png')];
          const rows=finished?resultOrder(match):match.stats.map((_,i)=>i);
          return rows.map((i,rank)=>{const x=match.stats[i], win=finished&&rank===0, podium=finished&&rank<4;
          const color=finished?(['#FFE58A','#D9DEE5','#D99A60','#B9A77D'][rank]||G):G;
          if(finished&&(expandedResult??rows[0])!==i)return <TouchableOpacity key={i} onPress={()=>setExpandedResult(i)} style={{borderWidth:2,borderColor:color,borderRadius:10,padding:12,flexDirection:'row',alignItems:'center',gap:8,backgroundColor:'#171208'}}>{rank<4?<Image source={medals[rank]} style={{width:36,height:36}} resizeMode="contain"/>:<Text style={{color:G,fontWeight:'900'}}>{rank+1}.</Text>}<Text style={{flex:1,color,fontSize:18,fontWeight:'900'}}>{rank+1}. {match.playerNames[i]}</Text><Text style={{color}}>▼</Text></TouchableOpacity>;
          const small=false, fs=rows.length===4?9:small?10:13; const solo=rows.length===1;
          const line={color:'#F0E9D9',fontSize:fs,fontWeight:'500'};
          return <View key={i} style={{flexGrow:solo?0:1,minHeight:solo?260:small?220:260,borderWidth:win?3:1.5,borderColor:color,borderRadius:13,backgroundColor:finished?(['#211704','#17191D','#21150E','#101010'][rank]||'#101010'):'#101010',overflow:'hidden',flexDirection:'row',alignItems:'center',padding:small?3:6,elevation:win?8:2}}>
            {podium&&<Image pointerEvents="none" source={art[rank]} resizeMode="contain" style={{position:'absolute',right:0,bottom:0,width:width*.25,height:'100%',opacity:.15}}/>}
            {win&&<Animated.View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,borderWidth:3,borderColor:'#FFF2A0',borderRadius:12,opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.12,.95]})}}/>}
            {finished&&<Animated.View style={{width:width*.22,alignItems:'center',borderRightWidth:1,borderRightColor:color,paddingRight:4,opacity:win?pulse.interpolate({inputRange:[1,1.07],outputRange:[.45,1]}):1}}>{rank<4?<Image source={medals[rank]} resizeMode="contain" style={{width:'100%',height:small?62:125}}/>:<Text style={{color:G,fontSize:28,fontWeight:'900'}}>{rank+1}.</Text>}<Text style={{color,fontSize:9,fontWeight:'900'}}>{t(['WINNER','2ND PLACE','3RD PLACE','4TH PLACE','5TH PLACE','6TH PLACE'][rank],['VÍŤAZ','2. MIESTO','3. MIESTO','4. MIESTO','5. MIESTO','6. MIESTO'][rank])}</Text></Animated.View>}
            <View style={{flex:1,minWidth:0,paddingLeft:7,paddingRight:0,gap:3}}>
              <Animated.Text numberOfLines={1} adjustsFontSizeToFit style={{color,fontSize:rows.length===4?16:small?21:28,fontWeight:'900',textShadowColor:color,textShadowRadius:win?14:3,opacity:win?pulse.interpolate({inputRange:[1,1.07],outputRange:[.35,1]}):1}}>{win?'♛ ':''}{match.playerNames[i].toUpperCase()}</Animated.Text>
              {(()=>{const turns=(match.turns||[]).filter(v=>v.player===i), complete=turns.reduce((n,v)=>n+(v.hits||[]).length,0)===x.darts;const {chances,finishes}=recordedCheckout(turns,match.gameMode);const first=firstNineAverages(turns);const firstAvg=complete&&first.length?(first.reduce((a,v)=>a+v,0)/first.length).toFixed(2):'–';const count=n=>complete?turns.filter(v=>!v.bust&&v.points>=n).length:'–';const cc=finished?(finishes>0?'#55E878':'#FF6565'):G;const tiles=[[t('FIRST 9 AVG','PRIEMER PRVÝCH 9 ŠÍPOK'),firstAvg],[t('HIGHEST CHECKOUT','NAJVYŠŠIE ZAVRETIE'),match.highestCheckout[i]],[t('LEGS WON','VYHRATÉ LEGY'),`${match.legs[i]} / ${match.legsToWin}`],[t('DARTS THROWN','HODENÉ ŠÍPKY'),x.darts],['180s',x.maximums],['140+',count(140)],['100+',count(100)],[t('BEST SCORE','NAJLEPŠÍ HOD'),x.best]];return <><View style={{borderWidth:2,borderColor:'#D4AF37',borderRadius:8,backgroundColor:'#171208',alignItems:'center',padding:3}}><Text style={{color:'#FFE58A',fontSize:small?9:11,fontWeight:'900'}}>{t('3-DART AVERAGE','PRIEMER NA 3 ŠÍPKY')}</Text><Animated.Text style={{color:'#FFE58A',fontSize:small?23:34,fontWeight:'900',textShadowColor:'#D4AF37',textShadowRadius:9,opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.45,1]})}}>{avg(x)}</Animated.Text></View><View style={{flexDirection:'row',flexWrap:'wrap',gap:3}}>{tiles.map(([label,value])=><View key={label} style={{flexBasis:'48%',flexGrow:1,borderWidth:1,borderBottomWidth:2,borderColor:'#80652A',borderRadius:5,backgroundColor:'#100E09',padding:2,alignItems:'center'}}><Text style={{color:'#E8C86B',fontSize:small?8:9,fontWeight:'700',textAlign:'center'}}>{label}</Text><Text style={{color:'#FFF0C0',fontSize:small?12:16,fontWeight:'900'}}>{value}</Text></View>)}</View><View style={{borderWidth:2,borderColor:cc,borderRadius:7,backgroundColor:finished?(finishes>0?'#102819':'#321416'):'#211B0D',alignItems:'center',padding:3}}><Text style={{color:cc,fontSize:small?9:11,fontWeight:'900'}}>{t('CHECKOUT SUCCESS','ÚSPEŠNOSŤ ZAVRETIA')}</Text><Text style={{color:cc,fontSize:small?18:24,fontWeight:'900'}}>{complete&&chances?(100*finishes/chances).toFixed(1)+'%':'–'}</Text><Text style={{color:cc,fontSize:10}}>{complete?`${finishes} / ${chances}`:'–'}</Text></View></>})()}
            </View>
          </View>});})()}
          <View style={[s.row,{height:48}]}>
            <Button label={t('BACK TO GAME','SPÄŤ DO HRY')} onPress={()=>setPage('game')}/>
            <Button label={t('NEW GAME','NOVÁ HRA')} selected glowing onPress={()=>Alert.alert(t('NEW GAME','NOVÁ HRA'),t('Are you sure?','Naozaj chceš začať novú hru?'),[{text:t('CANCEL','ZRUŠIŤ'),style:'cancel'},{text:t('YES','ÁNO'),onPress:()=>{cancelAudio();setMatch(null);setPage('game');}}])}/>
          </View>
        </ScrollView>

      ) : (

        <View onLayout={e=>setGameHeight(e.nativeEvent.layout.height)} style={{flex:1,minHeight:0,paddingHorizontal:9,paddingBottom:3,gap:2}}>
          <View style={{flex:1,minHeight:0,gap:2,justifyContent:'space-between'}}>
<View style={{flexDirection:'row',height:cardHeight,gap:3,alignItems:'stretch'}}>
<View style={[lux.frame,{flex:1,minWidth:0,padding:3,backgroundColor:'#211B0D',alignItems:'center',justifyContent:'space-between'}]}>
<Animated.View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,borderWidth:3,borderColor:'#FFF2A0',borderRadius:10,opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.18,1]})}}/>
<Animated.Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',textAlign:'center',color:'#FFE58A',fontSize:Math.min(20,cardHeight*.18),fontWeight:'900',textShadowColor:'#D4AF37',textShadowRadius:9,opacity:pulse.interpolate({inputRange:[1,1.07],outputRange:[.40,1]})}}>{name(match.active)}</Animated.Text>
<View style={{flex:1,minHeight:0,width:'100%',flexDirection:'row',alignItems:'center'}}>
<View style={{width:'24%',alignItems:'center'}}><Text style={{color:G,fontSize:9,fontWeight:'900'}}>AVG</Text><PulseNumber value={avg(match.stats[match.active])} size={Math.min(15,activeWidth*.075)}/></View>
<RemainingPulse value={match.scores[match.active]-total} checkout={checkout.length>0} success={match.scores[match.active]===0} size={Math.min(cardHeight*.58,activeWidth*.32)}/>
<View style={{width:'24%',alignItems:'center'}}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFE58A',fontSize:Math.min(20,activeWidth*.10),fontWeight:'900'}}>{match.stats[match.active].darts+match.hits.length}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',textAlign:'center',color:G,fontSize:9,fontWeight:'900'}}>{t('DARTS','ŠÍPKY')}</Text></View></View>
<Text style={{color:G,fontSize:Math.min(12,cardHeight*.12),fontWeight:'900'}}>LEGS {match.legs[match.active]}/{match.legsToWin}</Text></View>
{Array.from({length:players-1},(_,j)=>(match.active+j+1)%players).map(i=>{
 const rank=(match.placements||[]).indexOf(i);
 const done=rank>=0;
 const dnf=!done&&match.winner!=null&&!match.placementPlay&&!match.placementPending;
 const color=rank===0?'#FFD700':rank===1?'#D5D9DF':rank===2?'#CD9158':G;
 const high=match.highestScore?.[i]??0;
 const leader=high>0&&high===Math.max(0,...(match.highestScore||[]));
 const glow=pulse.interpolate({inputRange:[1,1.07],outputRange:[.45,1]});
 return <View key={i} style={{width:opponentWidth,justifyContent:'space-evenly',alignItems:'center',borderWidth:rank===0?2:1,borderColor:color,borderRadius:8,padding:2,backgroundColor:'#171208'}}>
 {rank===0&&<Animated.View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,borderWidth:2,borderColor:'#FFF2A0',borderRadius:7,opacity:glow}}/>}
 <Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',color,fontWeight:'bold',fontSize:10,textAlign:'center'}}>{name(i)}</Text>
 <Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',color:done?'#70ED88':'#FFE58A',fontSize:19,fontWeight:'900',textAlign:'center'}}>{done?0:match.scores[i]}</Text>
 <Animated.View style={{backgroundColor:'#FFD329',borderRadius:4,padding:2,maxWidth:'100%',opacity:leader?glow:1}}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#111',fontWeight:'900',fontSize:12}}>{high||'–'}</Text></Animated.View>
 <Animated.Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',textAlign:'center',color:dnf?'#FF6565':color,fontWeight:'900',fontSize:10,opacity:rank===0?glow:1}}>{done?`${rank+1}.`:dnf?'DNF':'⌛'}</Animated.Text>
 {rank===0&&<Animated.Text numberOfLines={1} adjustsFontSizeToFit style={{width:'100%',textAlign:'center',color,fontWeight:'900',fontSize:8,opacity:glow}}>{t('WINNER','VÍŤAZ')}</Animated.Text>}
 </View>;
})}
</View>
<View style={{height:boardHeight,flexShrink:0,justifyContent:'center'}}>
<View style={{height:boardSize,flexDirection:'row',gap:2}}>
<View style={{flex:1,gap:2}}>{[[t('CURRENT TURN','AKTUÁLNY HOD'),total],...(checkout.length?[[t('HIGHEST TURN','NAJVYŠŠÍ NÁHOD'),match.highestScore?.[match.active]??0]]:[]),[t('LAST TURN','POSLEDNÝ NÁHOD'),lastVisit(match,match.active)]].map(([label,value])=><BoardTurnPanel key={label} label={label} value={value} height={(boardSize-(checkout.length?4:2))/(checkout.length?3:2)} side="left" outerWidth={(width-18-boardSize)/2-3}/>)}</View>
<View style={{flex:1,justifyContent:'center'}}>{checkout.length?<View style={[lux.frame,{height:boardSize,alignItems:'flex-end',justifyContent:'center',padding:0}]}><View style={{width:(width-18-boardSize)/2-3}}><CheckoutHint shots={checkout} t={t} height={boardSize}/></View></View>:<BoardTurnPanel label={t('HIGHEST TURN','NAJVYŠŠÍ NÁHOD')} value={match.highestScore?.[match.active]??0} height={boardSize} side="right" outerWidth={(width-18-boardSize)/2-3}/>}</View>
<View pointerEvents="none" style={{position:'absolute',left:'50%',marginLeft:-(boardSize+4)/2,top:-2,width:boardSize+4,height:boardSize+4,borderRadius:(boardSize+4)/2,borderWidth:2,borderColor:'#D4AF37',backgroundColor:'#080808',alignItems:'center',justifyContent:'center',zIndex:5,elevation:6}}><Board hits={shown} size={boardSize}/></View>
</View></View>
          <View style={[s.row,{flexShrink:0,gap:3,height:dartHeight}]}>

           {[0, 1, 2].map(i => (
  <Glow
    key={i}
    glowing={
      match.hits.length === i &&
      (match.winner === null || match.placementPlay)
    }
    style={[
      s.player, {padding:1},
      match.hits.length === i &&
      (match.winner === null || match.placementPlay) &&
      s.active
    ]}
  >
    <Text style={s.sub}>
      {t('DART', 'ŠÍPKA')} {i + 1}
    </Text>

    <Text style={[s.dart,{fontSize:15}]}>
      {match.hits[i]
        ? match.hits[i].n * match.hits[i].m
        : '–'}
    </Text>
  </Glow>
))} 

          </View>

          <View style={[s.row,{flexShrink:0,gap:3,height:bh}]}>
  <Button
  label={language === 'sk' ? '↶ SPÄŤ' : '↶ UNDO'}
  onPress={undo}
  steady
  selected
  style={{ height: bh, minHeight: bh, borderBottomWidth:4 }}
  flex={1.6}
/>
  <Button
  label="Double"
  steady
  selected={mult === 2}
    
  onPress={() => setMult(2)}
  style={{ height: bh, minHeight: bh, borderBottomWidth:4 }}
/>
<Button
  label="Triple"
  steady
  selected={mult === 3}
    
  onPress={() => setMult(3)}
  style={{ height: bh, minHeight: bh, borderBottomWidth:4 }}
/>
</View>

          {[0, 1, 2, 3].map(r => (
            <View key={r} style={[s.row,{flexShrink:0,gap:3,height:bh}]}>

              {Array.from(
                { length: 5 },
                (_, i) => r * 5 + i + 1
              ).map(n => (
                <Button
  key={n}
  label={n}
  hitFlash
  onPress={() => hit(n)}
  
  style={{ height: bh, minHeight: bh, borderBottomWidth:4 }}
/>
              ))}

            </View>
          ))}

          <View style={[s.row,{flexShrink:0,gap:3,height:bh}]}>

            <Button
  style={{height:bh,minHeight:bh,borderBottomWidth:4}}
  label="0"
  hitFlash
  onPress={() => hit(0, 1)}
/>

<Button
  style={{height:bh,minHeight:bh,borderBottomWidth:4}}
  label="25"
  hitFlash
  
  onPress={() => {
    if (mult !== 3) hit(25, mult);
  }}
/>
    
          </View>

          <View style={[s.row,{flexShrink:0,gap:3,height:bh}]}>

          

         <Button
  style={{height:bh,minHeight:bh,borderBottomWidth:4}}
  label="ⓘ INFO"
  onPress={() => setPage('info')}
/>   <Button
              style={{height:bh,minHeight:bh,borderBottomWidth:4}}
              label={language === 'sk' ? 'ŠTATISTIKY' : 'STATS'}
              onPress={() => setPage('stats')}
            />

          </View>
</View>
<View style={{height:bh,flexShrink:0}}>
<Button
  style={{height:bh,minHeight:bh,borderBottomWidth:4}}
  label={language === 'sk' ? 'SPÄŤ DO MENU' : 'BACK TO MENU'}
  selected
  onPress={() => {
    if(match.placementPlay){setMatch({...match,placementPlay:false,finishedAt:Date.now()});setShowVictory(true);return;}
    if (match.winner !== null && !match.placementPlay) {
      cancelAudio(); setMatch(null);
      setPage('game');
      return;
    }

    Alert.alert(
      language === 'sk' ? 'SPÄŤ DO MENU' : 'BACK TO MENU',
language === 'sk' ? 'Ukončiť aktuálnu hru?' : 'End the current game?',
[
  {
    text: language === 'sk' ? 'ZRUŠIŤ' : 'CANCEL',
    style: 'cancel'
  },
  {
    text: language === 'sk' ? 'ÁNO' : 'YES',
    onPress: () => {
      // Abandoned games are never archived.
      cancelAudio(); setMatch(null);
      setPage('game');
    }
  }
]
    );
  }}
/>
</View>
          {match.winner !== null && !match.placementPlay && !match.placementPending && (
            <View style={{height:bh,flexShrink:0}}><Button
              style={{height:bh,minHeight:bh}}
              label={language === 'sk' ? 'KONEČNÉ ŠTATISTIKY' : 'FINAL STATISTICS'}
              selected
              onPress={() => setPage('stats')}
            /></View>
          )}

        </View>

      )}
{showVictory && match && match.winner !== null && (
  <Modal visible={true} transparent={false} statusBarTranslucent onRequestClose={()=>{if(!match.placementPending){setShowVictory(false);setPage('stats');cancelAudio();void showEndInterstitial(match.id);}}}>
  <View style={{flex:1,backgroundColor:'#080808'}}>
  <ScrollView style={{flex:1,backgroundColor:'#080808',overflow:'hidden',minHeight:0}} contentContainerStyle={{
    flexGrow:1,
    backgroundColor: '#080808',
    zIndex: 999,
    elevation: 30,
    justifyContent: 'center',
    padding: 12, paddingTop: 32, paddingBottom: 16,
    overflow: 'hidden'
  }}>

    <Animated.View style={{
      alignItems: 'center',
backgroundColor: '#E8B92E', overflow:'hidden',
borderWidth: 3,
borderColor: '#FFD700',
borderTopColor: '#FFF8D0',
borderBottomColor: '#8B6000',
borderBottomWidth: 8,
borderRadius: 28,
padding: 10,
marginBottom: 8,
elevation: 15,
shadowColor: '#FFD700',
      transform: [{
  scale: Animated.multiply(
    victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[1,1.015]}),
    victoryAnim.interpolate({
      inputRange: [0, 0.4, 0.7, 1],
      outputRange: [0.75, 1.025, 0.99, 1]
    })
  )
}]
    }}>

      <Animated.View pointerEvents="none" style={{...StyleSheet.absoluteFillObject,backgroundColor:'#FFF2A0',opacity:victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[.05,.48]})}}/>
      <Animated.View pointerEvents="none" style={{position:'absolute',top:-80,bottom:-80,width:65,backgroundColor:'#FFF8D0',opacity:.45,transform:[{translateX:victoryFall.interpolate({inputRange:[0,.65,1],outputRange:[-width,width,width]})},{rotate:'25deg'}]}}/>
      <Text style={{
        fontSize: Math.min(34,height*.045),
color: '#211600',
textShadowColor: '#FFF3A0',
textShadowRadius: 28,
textShadowOffset: { width: 0, height: 3 },
marginBottom: 8
      }}>♛</Text>

      <Animated.Text style={{
        opacity: victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[.18,1]}),
        color: '#090700',
        fontSize: Math.min(28,height*.038),
        fontWeight: '900',
        textShadowColor: '#FFF3A0',
        textShadowRadius: 3,
        textShadowOffset: { width: 0, height: 0 }
      }}>{t('WINNER', 'VÍŤAZ')}</Animated.Text>

      <Animated.Text adjustsFontSizeToFit numberOfLines={1}
        style={{
          opacity: victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[.18,1]}),
          color: '#161000',
          fontSize: Math.min(24,height*.035),
          fontWeight: '900',
          textAlign: 'center',
          width: '100%',
          textShadowColor: '#FFF3A0',
          textShadowRadius: 3,
          textShadowOffset: { width: 0, height: 0 }
        }}>
        {name(match.winner).toUpperCase()}
      </Animated.Text>



    </Animated.View>

 {[
  [t('LEGS WON', 'VYHRATÉ LEGY'),
    `${match.legs[match.winner]} / ${match.legsToWin}`],
  [t('AVERAGE SCORE', 'PRIEMERNÉ SKÓRE'),
    avg(match.stats[match.winner])],
  [t('DARTS THROWN', 'POČET HODENÝCH ŠÍPOK'),
    match.stats[match.winner].darts],
  [t('HIGHEST SCORE', 'NAJVYŠŠIE SKÓRE'),
  match.highestScore[match.winner]],
].map(([label, value], i) => (
      <Animated.View key={label} style={{
        borderWidth: 1.5,
        borderColor: '#D4AF37',
        backgroundColor: '#21190B',
        borderRadius: 12,
        padding: 4,
        marginTop: 5,
        opacity: victoryAnim.interpolate({
          inputRange: [0, 0.25 + i * 0.15, 0.4 + i * 0.15, 1],
          outputRange: [0, 0, 1, 1]
        }),
        transform: [{
          translateY: victoryAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [40, 0]
          })
        }]
      }}>
        <Text style={{
          color: '#D4AF37',
          fontSize: 12,
          fontWeight: '900',
          textAlign: 'center'
        }}>{label}</Text>

        <Text style={{
          color: '#FFE7A0',
          fontSize: Math.min(24,height*.035),
          fontWeight: '900',
          textAlign: 'center'
        }}>{value}</Text>
      </Animated.View>
    ))}

    <View style={{gap:3,marginTop:5}}>{resultOrder(match).map((j,k)=><View key={j} style={{flexDirection:'row',alignItems:'center',borderWidth:1,borderColor:(['#D4AF37','#C0C0C0','#CD7F32','#555'][k]||'#555'),borderRadius:7,padding:4}}><Animated.Text style={{color:(['#FFE58A','#C0C0C0','#CD7F32','#DDD'][k]||'#DDD'),fontWeight:'900',opacity:k===0?victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[.65,1]}):1}}>{k===0?'♛ ':''}{k+1}. </Animated.Text><Animated.Text numberOfLines={1} style={{flex:1,color:'#FFE58A',fontWeight:'bold',opacity:k===0?victoryPulse.interpolate({inputRange:[1,1.08],outputRange:[.35,1]}):1}}>{match.playerNames[j]}</Animated.Text><Text style={{color:G}}>{match.placements?.includes(j)?`${match.legs[j]} LEG`:`${match.scores[j]} ${t('pts','bodov')}`}</Text></View>)}</View>
    {match.placementPending ? <View style={{gap:5,marginTop:6}}><Text style={s.title}>{t('Play for remaining places?','Dohrať o ďalšie umiestnenia?')}</Text><Text style={[s.sub,{fontSize:11}]}>{t('(If not, remaining places are ranked by points left. Fewer points means a better place.)','(Ak nie, ďalšie miesta sa určia podľa zostávajúcich bodov. Menej bodov znamená lepšie umiestnenie.)')}</Text><View style={s.row}><Button selected label={t('YES','ÁNO')} onPress={()=>{const active=(match.winner+1)%players;setMatch({...match,placementPending:false,placementPlay:true,active,scores:placementScores(match),finishedAt:null});setHistory([]);setShowVictory(false);setPage('game');}}/><Button label={t('NO','NIE')} onPress={()=>setMatch({...match,placementPending:false,finishedAt:Date.now()})}/></View></View>:<>
    <TouchableOpacity
      onPress={async () => {
        setShowVictory(false);
        setPage('stats');
        cancelAudio(); await showEndInterstitial(match.id);
      }}
      style={{
        backgroundColor: '#D4AF37',
        borderRadius: 12,
        padding: 10,
        marginTop: 8
      }}>
      <Text style={{
        color: '#080808',
        fontWeight: '900',
        textAlign: 'center'
      }}>{t('FINAL STATISTICS', 'KONEČNÉ ŠTATISTIKY')}</Text>
    </TouchableOpacity>
<Button
  label={t('NEW GAME', 'NOVÁ HRA')}
  selected
  glowing
  flex={0}
style={{ marginTop: 8, flex: 0, minHeight: 40 }}
  onPress={async () => {
    setShowVictory(false);
    cancelAudio(); setMatch(null);
    setPage('game'); setSetup(true);
    await showEndInterstitial(match.id);
  }}
/>
<View style={{height:46,marginTop:8}}><Button label={t('BACK TO MENU','SPÄŤ DO MENU')} steady onPress={async()=>{setShowVictory(false);cancelAudio();setMatch(null);setSetup(false);setPage('game');await showEndInterstitial(match.id);}}/></View>
    </> }
    <View style={{flexShrink:0,alignItems:'center',marginTop:16,paddingBottom:8,gap:4}}>
      <Text style={[s.logo,{textAlign:'center'}]}>thinkDARTS</Text>
      <Text style={{color:'#FFE58A',fontSize:11,letterSpacing:2,textAlign:'center'}}>AIM. THROW. DOMINATE.</Text>
    </View>

</ScrollView>
<VictoryConfetti height={height}/>
</View>
</Modal>
)}
{showPlayers && (
  <View style={{...StyleSheet.absoluteFillObject,backgroundColor:'#080808',zIndex:1000,elevation:40,paddingHorizontal:14,paddingTop:Math.max(topInset,12)+8,paddingBottom:16,gap:10}}>
    <Image source={require('./assets/luxury_menu.png')} resizeMode="cover" pointerEvents="none" style={[StyleSheet.absoluteFillObject,{width:'100%',height:'100%',opacity:.35}]}/>
    <Image source={require('./assets/luxury_logo.png')} resizeMode="contain" style={{width:'100%',height:75}}/>
    <View style={[lux.frame,{padding:10,elevation:6}]}><Text style={[lux.heading,{fontSize:24,textShadowColor:'#FFB900',textShadowRadius:10}]}>♛ {t('MY PLAYERS','MOJI HRÁČI')} ♛</Text></View>
    <View style={[s.row,{height:46,flexShrink:0}]}>
      <TextInput value={newPlayer} onChangeText={setNewPlayer} placeholder={t('Player name','Meno hráča')} placeholderTextColor="#8B7950" style={[s.input,{flex:2,marginVertical:0}]} maxLength={20}/>
      <Button label={t('+ ADD','+ PRIDAŤ')} selected steady onPress={()=>{if(!newPlayer.trim()||!playersLoaded)return;savePlayer(newPlayer);setNewPlayer('');}}/>
    </View>
    <Text style={s.title}>{t('SELECT POSITION','VYBER POZÍCIU')}</Text>
    <View style={[s.row,{height:42,flexShrink:0}]}><LuxuryChoice label='−' onPress={()=>setTargetPlayer(i=>Math.max(0,i-1))}/><LuxuryChoice label={String(Math.min(targetPlayer,players-1)+1)} selected/><LuxuryChoice label='+' onPress={()=>setTargetPlayer(i=>Math.min(players-1,i+1))}/></View>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:6,minHeight:38,flexShrink:0,borderTopWidth:1,borderColor:'#80652A',paddingTop:6}}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{flex:1,color:G,fontWeight:'900',fontSize:13}}>{t('SAVED PLAYERS','ULOŽENÍ HRÁČI')} ({savedPlayers.length})</Text>
      <TouchableOpacity onPress={resetAllData} style={{padding:8}}><Text style={{color:'#EF6666',fontWeight:'900',fontSize:11}}>🗑 {t('DELETE ALL','VYMAZAŤ VŠETKO')}</Text></TouchableOpacity>
    </View>
    <ScrollView style={{flex:1,minHeight:0}} contentContainerStyle={{gap:7,paddingBottom:8}} keyboardShouldPersistTaps="handled">
      {savedPlayers.map(n=><View key={n} style={[lux.frame,{flexDirection:'row',alignItems:'center',gap:6,minHeight:58,padding:6,elevation:4}]}>
        <Text style={{color:G,fontSize:22}}>♟</Text><View style={{flex:1,minWidth:0}}><Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFE58A',fontSize:18,fontWeight:'900'}}>{n}</Text>{(()=>{const rr=rankingRows(archive,0);const a=rr.find(x=>x.name.trim().toLowerCase()===n.trim().toLowerCase());return <Text numberOfLines={1} adjustsFontSizeToFit style={{color:'#FFF3D1',fontSize:10,fontWeight:'700'}}>RANKING {a?'#'+(rr.indexOf(a)+1):'–'} | BEST AVG: {a?.bestAvg?.toFixed(2)??'–'}</Text>})()}</View>
        <View style={{width:86,height:38}}><Button label={t('+ PLAY','+ DO HRY')} selected glowing onPress={()=>{selectPlayer(n,Math.min(targetPlayer,players-1));setShowPlayers(false);}}/></View>
        <TouchableOpacity accessibilityLabel={t('DELETE PLAYER','VYMAZAŤ HRÁČA')} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}} onPress={()=>Alert.alert(t('DELETE PLAYER','VYMAZAŤ HRÁČA'),n,[{text:t('CANCEL','ZRUŠIŤ'),style:'cancel'},{text:t('YES','ÁNO'),onPress:()=>deletePlayer(n)}])}><Text style={{color:'#EF6666',fontSize:21}}>🗑</Text></TouchableOpacity>
      </View>)}
    </ScrollView>
    <View style={{height:52,flexShrink:0}}><Button label={t('BACK TO MENU','SPÄŤ DO MENU')} steady onPress={()=>setShowPlayers(false)}/></View>
  </View>
)}
    {page!=='detail'&&showStore&&(<Modal visible={showStore} animationType="slide" onRequestClose={()=>{if(interactiveDemo){cancelAudio();setInteractiveDemo(false);}else {cancelAudio();setShowStore(false);}}}><SafeAreaView style={{flex:1,backgroundColor:'#090909',paddingTop:topInset,paddingHorizontal:12}}><ScrollView contentContainerStyle={{gap:10,paddingBottom:16}}>{interactiveDemo?<InteractiveEliteDemo t={t} width={width-24} onExit={()=>{cancelAudio();setInteractiveDemo(false);}} onFunny={playFunnyDemo}/>:<><View style={{height:44}}><Button label={t('TRY INTERACTIVE ELITE DEMO','VYSKÚŠAŤ INTERAKTÍVNE ELITE DEMO')} selected onPress={()=>setInteractiveDemo(true)}/></View><Text style={{color:'#FFE58A',fontSize:28,fontWeight:'900',textAlign:'center'}}>♛ thinkDARTS</Text><Text style={{color:G,textAlign:'center',letterSpacing:2}}>AIM. THROW. DOMINATE.</Text>{[
['free','FREE','0 €',t('Basic version','Základná verzia'),t('301/501, 1–6 players, saved players, NORMAL commentator, match statistics, ranking and progress','301/501, 1–6 hráči, ukladanie hráčov, NORMAL komentátor, štatistiky zápasu, rebríček a progres')],
['pro','PRO','3,99 €',t('Ad-free • lifetime','Bez reklám • doživotne'),t('All FREE features without ads or monthly fees','Všetky funkcie FREE bez reklám a mesačných poplatkov')],
['elite','♛ ELITE','4,99 €',t('All features • lifetime','Všetky funkcie • doživotne'),t('All PRO features, FUNNY commentator, detailed statistics, history, heat maps, advanced charts, filters, head-to-head and overall scoring breakdown','Všetky funkcie PRO, FUNNY komentátor, detailné štatistiky, história, tepelné mapy, grafy, filtre, štatistiky proti súperom a celkové bodové rozloženie')]
].map(([id,title,price,subtitle,description])=><View key={id} style={{backgroundColor:id==='elite'?'#241C0B':'#15130E',borderColor:G,borderWidth:2,borderBottomWidth:5,borderRadius:14,padding:12,gap:5}}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:G,fontSize:23,fontWeight:'900'}}>{title}</Text><Text style={{color:'#FFE58A',fontSize:23,fontWeight:'900'}}>{id==='free'?price:products.find(p=>productId(p)===skuFor(id))?.displayPrice||t('Unavailable','Nedostupné')}</Text></View><Text style={{color:'#E0E0E0',fontSize:16,fontWeight:'700'}}>{subtitle}</Text><Text style={{color:'#AAAAAA',fontSize:13}}>({description})</Text>{id==='elite'&&<><Text style={s.title}>{t('FUNNY COMMENTATOR – TRY IT','FUNNY KOMENTÁTOR – UKÁŽKY')}</Text><View style={{height:44,flexDirection:'row',gap:6}}>{[0,20,39].map(points=><Button key={points} label={`▶ ${points}`} onPress={()=>playFunnyDemo(points)}/>)}</View></>}{id==='free'&&<Text style={{color:'#EF6666'}}>{t('Contains ads','Obsahuje reklamy')}</Text>}<View style={{height:36}}><Button selected={tier===id} label={tier===id?t('ACTIVE','AKTÍVNE'):id==='free'||tier==='elite'?t('INCLUDED','ZAHRNUTÉ'):buying?t('PLEASE WAIT','ČAKAJTE'):t('BUY','KÚPIŤ')} onPress={()=>buy(id)}/></View></View>)}{!isElite&&<Text style={{color:'#E0E0E0',textAlign:'center'}}>{t('PRO → ELITE upgrade: 2,00 €','Prechod PRO → ELITE: 2,00 €')}</Text>}<View style={{height:44}}><Button label={t('RESTORE PURCHASES','OBNOVIŤ NÁKUPY')} onPress={restoreButton}/></View><View style={{height:44}}><Button label={t('BILLING DIAGNOSTICS','DIAGNOSTIKA NÁKUPOV')} onPress={retryBillingDiagnostics}/></View>{privacyRequired&&<View style={{height:44}}><Button label={t('PRIVACY OPTIONS','OCHRANA SÚKROMIA')} onPress={privacyOptions}/></View>}<View style={{height:44}}><Button label={t('BACK','SPÄŤ')} onPress={()=>{cancelAudio();setShowStore(false);}}/></View></>}</ScrollView></SafeAreaView></Modal>)}
    {match?.winner != null && !match.placementPlay && (page==='game' || page==='stats') && !showVictory && <VictoryConfetti height={height}/>}
    </SafeAreaView>
  );
}

const lux=StyleSheet.create({heading:{textAlign:'center',color:'#FFE58A',fontSize:15,fontWeight:'900',paddingVertical:4},frame:{borderWidth:2,borderTopColor:'#FFF2A4',borderLeftColor:'#E9C45B',borderRightColor:'#D49A19',borderBottomColor:'#A16B12',borderRadius:13,backgroundColor:'#100D08',overflow:'hidden'}});
function LuxuryChoice({label,selected,onPress,icon}){return <TouchableOpacity onPress={onPress} style={[lux.frame,{flex:1,minWidth:0,alignItems:'center',justifyContent:'center',backgroundColor:selected?'#E9B91E':'#100D08'}]}><View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height:'40%',backgroundColor:'#FFFFFF16'}}/>{icon&&<Text style={{color:selected?'#111':G,fontSize:16}}>{icon}</Text>}<Text numberOfLines={1} adjustsFontSizeToFit style={{color:selected?'#111':'#FFF3D1',fontWeight:'900',fontSize:14,textAlign:'center'}}>{label}</Text></TouchableOpacity>}
function LuxuryMenuRow({label,sub,icon,primary,wide,onPress,pulseLabel}){return <TouchableOpacity onPress={onPress} style={[lux.frame,{height:primary?68:wide?58:54,width:'100%',flexDirection:'row',alignItems:'center',paddingHorizontal:9,gap:8,backgroundColor:primary?'#E9B91E':'#100D08',elevation:primary?9:3}]}><View pointerEvents="none" style={{position:'absolute',top:0,left:0,right:0,height:'42%',backgroundColor:'#FFFFFF15'}}/>{icon&&<Image source={icon} resizeMode="contain" style={{width:42,height:40,borderRadius:5}}/>}<View style={{flex:1}}>{pulseLabel?<PulseNumber value={label} size={primary?22:18} color={primary?'#111':'#FFE58A'} align="left"/>:<Text numberOfLines={1} adjustsFontSizeToFit style={{fontWeight:'900',fontSize:primary?22:wide?22:18,color:primary?'#111':wide?'#FFE58A':'#FFF8E8',textAlign:wide?'center':'left'}}>{label}</Text>}{!!sub&&<Text numberOfLines={1} adjustsFontSizeToFit style={{fontSize:10,fontWeight:'700',color:primary?'#171208':'#E9DFC8',textAlign:wide?'center':'left'}}>{sub}</Text>}</View>{!wide&&<Text style={{color:primary?'#111':G,fontSize:25}}>›</Text>}</TouchableOpacity>}
const s = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: '#080808'
  },

  header: {
    alignItems: 'center',
    paddingVertical: 2
  },

  logo: {
    color: G,
    fontSize: 24,
    fontWeight: '900',
    textShadowColor: G,
    textShadowRadius: 9,
    textShadowOffset: { width: 0, height: 1 }
  },

  sub: {
    color: '#D9C58A',
    fontSize: 10,
    textAlign: 'center'
  },

    pad: {
    paddingHorizontal: 9,
    paddingBottom: 4,
    gap: 3
  },

  row: {
    flexDirection: 'row',
    gap: 5
  },

  btn: {
    flex: 1,
    minHeight: 28,
    backgroundColor: '#19150D',
    borderColor: '#B8860B',
    borderWidth: 2,
    borderTopColor: '#FFE9A0',
    borderBottomColor: '#795000',
    borderBottomWidth: 6,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
    elevation: 6
  },

  sel: {
    backgroundColor: '#E8B923',
    borderColor: '#FFD700',
    borderTopColor: '#FFF8D0',
    borderBottomColor: '#A87500',
    borderBottomWidth: 6,
    shadowColor: '#FFD700',
    shadowOpacity: 0.9,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 9
  },

  bt: {
    color: G,
    fontSize: 12,
    fontWeight: '900'
  },

  player: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#171717',
    borderColor: '#67542B',
    borderWidth: 1,
    borderRadius: 9,
    padding: 3,
    alignItems: 'center'
  },

  active: {
    backgroundColor: '#392B12',
    borderColor: '#FFE49B',
    borderWidth: 2,
    elevation: 4
  },

  score: {
    color: G,
    fontSize: 30,
    fontWeight: '900'
  },

  dart: {
    color: G,
    fontSize: 20,
    fontWeight: '900'
  },

  total: {
    color: '#FFE49B',
    fontSize: 49,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: G,
    textShadowRadius: 12,
    textShadowOffset: { width: 0, height: 0 }
  },

  title: {
    color: G,
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
    marginVertical: 8
  },

  input: {
  color: '#E8E8E8',
  fontWeight: '900',
  fontSize: 17,
  textShadowColor: '#FFFFFF',
  textShadowRadius: 8,
  textShadowOffset: { width: 0, height: 0 },
  borderColor: G,
  borderWidth: 1,
  borderRadius: 9,
  padding: 8
},

  panel: {
    backgroundColor: '#151109',
    padding: 12,
    borderColor: G,
    borderWidth: 1,
    borderRadius: 14,
    borderTopColor: '#FFE9A0',
    borderBottomWidth: 3,
    elevation: 4,
    gap: 8
  }

});
