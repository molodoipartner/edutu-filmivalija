const films = [
  {
    "id": "10_things_i",
    "title": "10 Things I Hate About You",
    "year": 1999,
    "genre": "Romantiline komöödia",
    "moods": ["romantiline", "naljakas"],
    "tags": ["keskkool", "õed"],
    "description": "Cameron tahaks Biancaga kohtama minna, aga isa lubab seda alles siis, kui ka vanem õde Kat kellegagi välja läheb. Nii üritab Cameron leida kaaslase ainsale tüdrukule koolis, kes kohtingutest midagi kuulda ei taha.",
    "source": "https://en.wikipedia.org/wiki/10_Things_I_Hate_About_You"
  },
  {
    "id": "13-going-on-30-reboot-remake-fan-casting-poster-522293-large",
    "title": "13 Going on 30",
    "year": 2004,
    "genre": "Fantaasiakomöödia",
    "moods": ["helge", "romantiline"],
    "tags": ["ajas rändamine", "sõprus"],
    "description": "Pärast piinlikku sünnipäevapidu soovib 13-aastane Jenna, et ta oleks juba kolmkümmend. Hommikul ongi tal New Yorgis korter ja töö moeajakirjas, kuid parima sõbra Mattiga pole ta aastaid rääkinud.",
    "source": "https://en.wikipedia.org/wiki/13_Going_on_30"
  },
  {
    "id": "a_walk",
    "title": "A Walk to Remember",
    "year": 2002,
    "genre": "Romantiline draama",
    "moods": ["romantiline", "liigutav"],
    "tags": ["esimene armastus", "kooliteater"],
    "description": "Kui Landoni ja ta sõprade vemp lõpeb koolikaaslase vigastusega, peab ta muu hulgas koolinäidendis kaasa lööma. Osatäitmist harjutades läheneb ta pastori tütrele Jamiele, keda ta tunneb juba lasteaiast.",
    "source": "https://en.wikipedia.org/wiki/A_Walk_to_Remember"
  },
  {
    "id": "after_sun",
    "title": "Aftersun",
    "year": 2022,
    "genre": "Draama",
    "moods": ["liigutav", "mõtlemapanev"],
    "tags": ["mälestused", "isa ja tütar"],
    "description": "Sophie meenutab puhkust, mille ta veetis üheteistkümneaastaselt isaga Türgis. Vanad videokaadrid toovad tagasi ühised naljad, kuid täiskasvanuna otsib ta neist ka märke isa varjatud kurbusest.",
    "source": "https://a24films.com/films/aftersun"
  },
  {
    "id": "all_the_bright",
    "title": "All the Bright Places",
    "year": 2020,
    "genre": "Noortedraama",
    "moods": ["liigutav", "romantiline"],
    "tags": ["lein", "vaimne tervis", "kooliprojekt"],
    "description": "Violet leinab autoõnnetuses hukkunud õde. Kui ta hakkab koos klassikaaslase Finchiga koolitöö jaoks Indiana vähetuntud paiku avastama, tekib nende vahel lähedus, kuigi Finch varjab oma muresid.",
    "source": "https://en.wikipedia.org/wiki/All_the_Bright_Places_(film)"
  },
  {
    "id": "anyone_but_you",
    "title": "Anyone But You",
    "year": 2023,
    "genre": "Romantiline komöödia",
    "moods": ["romantiline", "naljakas"],
    "tags": ["pulmad", "teeseldud suhe"],
    "description": "Bea ja Beni esimene kohting läheb suurepäraselt, kuid järgmisel hommikul kuuldud märkus rikub kõik. Kui nad Austraalias pulmas uuesti kohtuvad, on mõlemal põhjust teeselda, et nad on paar.",
    "source": "https://www.sonypictures.com/movies/anyonebutyou"
  },
  {
    "id": "atonement",
    "title": "Atonement",
    "year": 2007,
    "genre": "Ajastudraama",
    "moods": ["liigutav", "romantiline"],
    "tags": ["sõda", "süütunne"],
    "description": "1935. aasta Inglismaal näeb 13-aastane Briony läbi akna oma õde Ceciliat ja majapidajanna poega Robbiet. Ta tõlgendab nähtut valesti ning tema hilisem süüdistus lahutab kaks armunut aastateks.",
    "source": "https://en.wikipedia.org/wiki/Atonement_(2007_film)"
  },
  {
    "id": "barbie",
    "title": "Barbie",
    "year": 2023,
    "genre": "Fantaasiakomöödia",
    "moods": ["helge", "naljakas"],
    "tags": ["eneseteostus", "satiir"],
    "description": "Barbie täiuslik argipäev läheb sassi, kui teda hakkavad vaevama ootamatud küsimused. Koos Keniga suundub ta vastuseid otsima inimeste maailma.",
    "source": "https://en.wikipedia.org/wiki/Barbie_(film)"
  },
  {
    "id": "blackmirror",
    "title": "Black Mirror: Bandersnatch",
    "year": 2018,
    "genre": "Interaktiivne ulmepõnevik",
    "moods": ["mõistatuslik", "mõtlemapanev"],
    "tags": ["videomängud", "vaba tahe"],
    "description": "1984. aastal püüab noor programmeerija Stefan muuta hargneva süžeega fantaasiaraamatu videomänguks. Mida rohkem valikuid ta mängijale loob, seda rohkem hakkab ta kahtlema, kes tema enda otsuseid juhib.",
    "source": "https://en.wikipedia.org/wiki/Black_Mirror:_Bandersnatch"
  },
  {
    "id": "blackswan",
    "title": "Black Swan",
    "year": 2010,
    "genre": "Psühholoogiline õudusdraama",
    "moods": ["pingeline", "mõtlemapanev"],
    "tags": ["ballett", "rivaalitsemine", "täiuslikkuse surve"],
    "description": "New Yorgi baleriin Nina saab „Luikede järves“ kaksikrolli. Valge luige täpsus tuleb tal loomulikult, kuid musta luige mängimiseks peab ta kontrollist loobuma, samal ajal kui uus tantsija Lily tema enesekindlust kõigutab.",
    "source": "https://en.wikipedia.org/wiki/Black_Swan_(film)"
  },
  {
    "id": "bottoms",
    "title": "Bottoms",
    "year": 2023,
    "genre": "Satiiriline noortekomöödia",
    "moods": ["naljakas", "pingeline"],
    "tags": ["sõprus", "armumine", "enesekaitseklubi"],
    "description": "Kaks ebapopulaarset sõbrannat, PJ ja Josie, asutavad enesekaitseklubi, et neile meeldivate ergutustüdrukutega lähemalt tuttavaks saada. Nende üllatuseks tahavad klubiga liitunud tüdrukud päriselt võitlema õppida.",
    "source": "https://en.wikipedia.org/wiki/Bottoms_(film)"
  },
  {
    "id": "brides",
    "title": "Bridesmaids",
    "year": 2011,
    "genre": "Komöödia",
    "moods": ["naljakas", "helge"],
    "tags": ["pulmad", "sõprus"],
    "description": "Pagaritöökoja kaotanud Annie saab oma parima sõbranna Lilliani peapruutneitsiks. Pulmaeelsetel üritustel püüab ta sammu pidada jõuka Heleniga ja kardab, et ka sõbranna elus on tema koht ohus.",
    "source": "https://en.wikipedia.org/wiki/Bridesmaids_(2011_film)"
  },
  {
    "id": "challengers",
    "title": "Challengers",
    "year": 2024,
    "genre": "Spordidraama",
    "moods": ["pingeline", "romantiline"],
    "tags": ["tennis", "armukolmnurk", "rivaalitsemine"],
    "description": "Endine tenniselootus Tashi treenib nüüd oma abikaasat Arti. Kui Art kohtub turniiri finaalis kunagise paarismängupartneri Patrickuga, kes on ka Tashi endine kallim, jõuab aastaid kestnud rivaalitsemine taas väljakule.",
    "source": "https://en.wikipedia.org/wiki/Challengers_(film)"
  },
  {
    "id": "clueless",
    "title": "Clueless",
    "year": 1995,
    "genre": "Noortekomöödia",
    "moods": ["helge", "naljakas"],
    "tags": ["mood", "kosjasobitus"],
    "description": "Beverly Hillsi koolitüdruk Cher arvab, et oskab kõigile sobiva kaaslase leida. Ta võtab uue õpilase Tai oma tiiva alla ja avastab, et teiste tundeid on palju lihtsam tõlgendada kui enda omi.",
    "source": "https://en.wikipedia.org/wiki/Clueless"
  },
  {
    "id": "dontworrydarling",
    "title": "Don't Worry Darling",
    "year": 2022,
    "genre": "Psühholoogiline põnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["saladused", "näiline idüll"],
    "description": "Alice ja Jack elavad kõrbelinnas, mille elanike heaolu sõltub salajasest Victory projektist. Kui Alice näeb asju, mis ei sobi linna laitmatu kuvandiga, hakkab ta uurima, kus Jack oma tööpäevad veedab.",
    "source": "https://en.wikipedia.org/wiki/Don't_Worry_Darling"
  },
  {
    "id": "easy_A",
    "title": "Easy A",
    "year": 2010,
    "genre": "Noortekomöödia",
    "moods": ["naljakas", "helge"],
    "tags": ["kuulujutud", "keskkool"],
    "description": "Olive mõtleb sõbrannale välja loo nädalavahetuse kohtingust. Kui nende vestlust kuuleb pealt klassiõde, hakkab kogu kool Olive'i eraelu üle arutlema ja väikesest valest kasvab ootamatu maine.",
    "source": "https://en.wikipedia.org/wiki/Easy_A"
  },
  {
    "id": "eternalsunshine",
    "title": "Eternal Sunshine of the Spotless Mind",
    "year": 2004,
    "genre": "Romantiline ulmedraama",
    "moods": ["romantiline", "mõtlemapanev"],
    "tags": ["mälu", "lahkuminek"],
    "description": "Joel laseb pärast lahkuminekut Clementine'i oma mälust kustutada. Kui ühised hetked ükshaaval kaovad, tahab ta mõnda neist siiski alles hoida.",
    "source": "https://en.wikipedia.org/wiki/Eternal_Sunshine_of_the_Spotless_Mind"
  },
  {
    "id": "fightclub",
    "title": "Fight Club",
    "year": 1999,
    "genre": "Psühholoogiline draama",
    "moods": ["pingeline", "mõtlemapanev"],
    "tags": ["identiteet", "tarbimiskultuur"],
    "description": "Unetu kontoritöötaja tutvub seebimüüja Tyler Durdeniga. Nende omavahelisest rusikavõitlusest saab salajane klubi, mille liikmetele ei piisa peagi enam keldris kohtumisest.",
    "source": "https://en.wikipedia.org/wiki/Fight_Club"
  },
  {
    "id": "fresh",
    "title": "Fresh",
    "year": 2022,
    "genre": "Õuduspõnevik",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["kohtingud", "must huumor"],
    "description": "Kohtinguäppidest tüdinud Noa tutvub toidupoes Steve'iga. Pärast mõnda toredat kohtingut võtab ta vastu kutse nädalalõpureisile, kuid juba enne ärasõitu saab selgeks, et Steve varjab tema eest midagi.",
    "source": "https://en.wikipedia.org/wiki/Fresh_(2022_film)"
  },
  {
    "id": "gonegirl",
    "title": "Gone Girl",
    "year": 2014,
    "genre": "Krimipõnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["abielu", "kadumine"],
    "description": "Amy kaob oma viiendal pulma-aastapäeval. Kui nii politsei kui ka telekaamerad pöörduvad tema mehe Nicki poole, hakkab paari laitmatu kuvand murenema.",
    "source": "https://en.wikipedia.org/wiki/Gone_Girl_(film)"
  },
  {
    "id": "hereditary",
    "title": "Hereditary",
    "year": 2018,
    "genre": "Õudusfilm",
    "moods": ["hirmutav", "mõistatuslik"],
    "tags": ["perekond", "lein"],
    "description": "Pärast ema matuseid püüab miniatuurikunstnik Annie mõista, miks oli ärasaatmisel nii palju võõraid. Samal ajal süvenevad pinged tema enda peres ja kodus hakkavad juhtuma seletamatud asjad.",
    "source": "https://en.wikipedia.org/wiki/Hereditary_(film)"
  },
  {
    "id": "how_to_lose_a_guy",
    "title": "How to Lose a Guy in 10 Days",
    "year": 2003,
    "genre": "Romantiline komöödia",
    "moods": ["romantiline", "naljakas"],
    "tags": ["kihlvedu", "ajakirjandus"],
    "description": "Andie kirjutab lugu sellest, kuidas kümne päevaga mehest lahti saada. Ta valib katseks just Beni, kes on kihla vedanud, et suudab naise endasse armuma panna.",
    "source": "https://en.wikipedia.org/wiki/How_to_Lose_a_Guy_in_10_Days"
  },
  {
    "id": "inception",
    "title": "Inception",
    "year": 2010,
    "genre": "Ulmemärul",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["unenäod", "aeg"],
    "description": "Cobb oskab hiilida magava inimese mõtetesse. Seekord tuleb tema meeskonnal ehitada mitu unenägu üksteise sisse, et istutada sinna üksainus idee.",
    "source": "https://en.wikipedia.org/wiki/Inception"
  },
  {
    "id": "it",
    "title": "It",
    "year": 2017,
    "genre": "Õudusfilm",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["lapsepõlv", "sõprus"],
    "description": "Pärast väikevenna Georgie kadumist hakkab Bill koos sõpradega Derry linna varasemaid kadumisi uurima. Jäljed viivad Pennywise’ini, kes ilmub lastele just sellisena, mida nad kõige rohkem kardavad.",
    "source": "https://en.wikipedia.org/wiki/It_(2017_film)"
  },
  {
    "id": "jump_street",
    "title": "21 Jump Street",
    "year": 2012,
    "genre": "Märulikomöödia",
    "moods": ["naljakas", "pingeline"],
    "tags": ["salapolitsei", "keskkool", "sõprus"],
    "description": "Algajad politseinikud Schmidt ja Jenko saadetakse õpilastena tagasi oma vanasse keskkooli, et leida uue sünteetilise uimasti levitaja. Salajase ülesande teeb keeruliseks see, et kumbki ei satu rolli, mida ta kooliajast mäletab.",
    "source": "https://www.sonypictures.com/movies/21jumpstreet"
  },
  {
    "id": "legally_blond",
    "title": "Legally Blonde",
    "year": 2001,
    "genre": "Komöödia",
    "moods": ["helge", "naljakas"],
    "tags": ["õigusteadus", "enesekindlus"],
    "description": "Elle Woods astub Harvardi õigusteaduskonda, et võita tagasi mees, kelle arvates ta pole piisavalt tõsiseltvõetav. Kui ta saab võimaluse kaitsemeeskonnas töötada, osutub moehuvist päriselt kohtuasjas kasu olevat.",
    "source": "https://en.wikipedia.org/wiki/Legally_Blonde"
  },
  {
    "id": "love_rosie",
    "title": "Love, Rosie",
    "year": 2014,
    "genre": "Romantiline komöödia",
    "moods": ["romantiline", "liigutav"],
    "tags": ["sõprus", "lahusolek"],
    "description": "Rosie ja Alex tunnevad teineteist lapsepõlvest peale. Iga kord, kui üks on valmis oma tunnetest rääkima, viivad eluplaanid nad jälle eri suundadesse.",
    "source": "https://en.wikipedia.org/wiki/Love,_Rosie_(film)"
  },
  {
    "id": "mamma_mia",
    "title": "Mamma Mia!",
    "year": 2008,
    "genre": "Muusikal",
    "moods": ["helge", "romantiline"],
    "tags": ["ABBA", "pulmad"],
    "description": "Sophie tahab, et isa saadaks ta pulmas altari ette. Ema vana päevikut lugedes leiab ta kolm võimalikku kandidaati ja kutsub nad kõik Kreeka saarele.",
    "source": "https://en.wikipedia.org/wiki/Mamma_Mia!_(film)"
  },
  {
    "id": "marieantoinette",
    "title": "Marie Antoinette",
    "year": 2006,
    "genre": "Ajastudraama",
    "moods": ["liigutav", "mõtlemapanev"],
    "tags": ["Versailles", "õukonnaelu"],
    "description": "14-aastane Austria ertshertsoginna saadetakse Versailles’sse, et ta abielluks Prantsuse troonipärijaga. Uues kodus jälgib õukond nii tema hommikust riietumist kui ka seda, millal sünnib troonipärija.",
    "source": "https://en.wikipedia.org/wiki/Marie_Antoinette_(2006_film)"
  },
  {
    "id": "me_before_you",
    "title": "Me Before You",
    "year": 2016,
    "genre": "Romantiline draama",
    "moods": ["romantiline", "liigutav"],
    "tags": ["hoolimine", "eluvalikud"],
    "description": "Lou saab tööd pärast õnnetust ratastooli kasutava Willi abilisena. Esialgu kohmetutest kohtumistest kasvab lähedus, mis sunnib mõlemat oma tulevikku kaaluma.",
    "source": "https://en.wikipedia.org/wiki/Me_Before_You_(film)"
  },
  {
    "id": "mean_girls",
    "title": "Mean Girls",
    "year": 2004,
    "genre": "Noortekomöödia",
    "moods": ["naljakas", "helge"],
    "tags": ["koolielu", "populaarsus"],
    "description": "Pärast aastaid koduõppel astub Cady Ameerika keskkooli, kus teda kutsub oma lauda Regina George. Sõprade õhutusel hakkab Cady Regina populaarsust õõnestama, kuid seltskonda kuulumine hakkab talle endalegi meeldima.",
    "source": "https://en.wikipedia.org/wiki/Mean_Girls"
  },
  {
    "id": "midnightinparis",
    "title": "Midnight in Paris",
    "year": 2011,
    "genre": "Romantiline fantaasia",
    "moods": ["romantiline", "mõtlemapanev"],
    "tags": ["Pariis", "nostalgia"],
    "description": "Stsenarist Gil püüab Pariisis oma esimest romaani lõpetada. Südaööl viib vana auto ta 1920. aastate kirjanike ja kunstnike seltskonda, kus ta saab oma käsikirjale ootamatu lugeja.",
    "source": "https://en.wikipedia.org/wiki/Midnight_in_Paris"
  },
  {
    "id": "midsommar",
    "title": "Midsommar",
    "year": 2019,
    "genre": "Rahvaõudus",
    "moods": ["hirmutav", "mõtlemapanev"],
    "tags": ["lein", "rahvakombed", "kesksuvi"],
    "description": "Perekonda leinav Dani sõidab koos poiss-sõbra ja tema sõpradega Rootsi külasse kesksuve tähistama. Valges öös algavad rituaalid, mille tähendust külalised liiga hilja mõistma hakkavad.",
    "source": "https://a24films.com/films/midsommar"
  },
  {
    "id": "parasite",
    "title": "Parasite",
    "year": 2019,
    "genre": "Satiiriline põnevik",
    "moods": ["pingeline", "mõtlemapanev"],
    "tags": ["klassivahed", "perekond", "pettus"],
    "description": "Kui poolkeldris elav Ki-woo saab jõuka Parki pere tütre inglise keele õpetajaks, näeb ta võimalust ka oma lähedastele. Peagi töötab samas majas kogu Kimi pere ja igaüks peab varjama, kuidas ta teisi tunneb.",
    "source": "https://en.wikipedia.org/wiki/Parasite_(2019_film)"
  },
  {
    "id": "poorthings",
    "title": "Poor Things",
    "year": 2023,
    "genre": "Must fantaasiakomöödia",
    "moods": ["mõtlemapanev", "mõistatuslik"],
    "tags": ["enesemääramine", "avastusretk"],
    "description": "Teadlane Godwin Baxter äratab ellu noore naise nimega Bella. Bella lahkub tema majast koos seiklushimulise advokaadiga ning avastab reisil, kui vähe sobivad teiste ootused kokku tema enda ettekujutusega vabadusest.",
    "source": "https://www.searchlightpictures.com/poor-things"
  },
  {
    "id": "priscilla",
    "title": "Priscilla",
    "year": 2023,
    "genre": "Eluloodraama",
    "moods": ["liigutav", "mõtlemapanev"],
    "tags": ["iseseisvumine", "kuulsus", "võimusuhted"],
    "description": "14-aastane Priscilla Beaulieu tutvub Lääne-Saksamaal sõjaväeteenistuses oleva Elvis Presleyga. Hiljem Gracelandis näeb ta kuulsuse teist poolt, kus isegi tema riietuse ja sõprade üle otsustab sageli keegi teine.",
    "source": "https://en.wikipedia.org/wiki/Priscilla_(film)"
  },
  {
    "id": "saltburn",
    "title": "Saltburn",
    "year": 2023,
    "genre": "Psühholoogiline põnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["kinnisidee", "klassivahed"],
    "description": "Oxfordi tudeng Oliver kutsutakse suveks jõuka kursusekaaslase peremõisa. Mida sügavamale ta pere ellu pääseb, seda tugevamaks muutub soov sinna kuuluda.",
    "source": "https://en.wikipedia.org/wiki/Saltburn_(film)"
  },
  {
    "id": "searchin",
    "title": "Searching",
    "year": 2018,
    "genre": "Krimipõnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["kadumine", "digijäljed"],
    "description": "Pärast 16-aastase Margoti kadumist otsib tema isa David vihjeid tütre sülearvutist. Vestlused, ülekanded ja videokõned näitavad, kui palju jäi isal pärast naise surma tütre elus märkamata.",
    "source": "https://en.wikipedia.org/wiki/Searching_(film)"
  },
  {
    "id": "shutter_island",
    "title": "Shutter Island",
    "year": 2010,
    "genre": "Psühholoogiline põnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["uurimine", "saar"],
    "description": "1954. aastal saabuvad föderaalametnik Teddy Daniels ja tema uus partner Bostoni lähedal asuvale saarele. Psühhiaatriahaiglast on kadunud patsient ning tormi lähenedes hakkab Teddy kahtlema ka selles, mida personal talle räägib.",
    "source": "https://en.wikipedia.org/wiki/Shutter_Island_(film)"
  },
  {
    "id": "sinners",
    "title": "Sinners",
    "year": 2025,
    "genre": "Õudusdraama",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["bluus", "kaksikud"],
    "description": "1932. aastal naasevad kaksikvennad Smoke ja Stack Mississippisse, et avada vanas saeveskis bluusiklubi. Avaõhtul kogunevad nende noore nõo kitarrimängu kuulama ka võõrad, kes ootavad ukse taga kutset sisse astuda.",
    "source": "https://en.wikipedia.org/wiki/Sinners_(2025_film)"
  },
  {
    "id": "smile",
    "title": "Smile",
    "year": 2022,
    "genre": "Psühholoogiline õudusfilm",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["needus", "taju"],
    "description": "Pärast patsiendi hirmutavat surma näeb dr Rose Cotter eri inimeste nägudel üht ja sama naeratust. Ta otsib varasemate juhtumite vahel seost, samal ajal kui lähedased tema kogemuses kahtlevad.",
    "source": "https://en.wikipedia.org/wiki/Smile_(2022_film)"
  },
  {
    "id": "superbad",
    "title": "Superbad",
    "year": 2007,
    "genre": "Noortekomöödia",
    "moods": ["naljakas", "helge"],
    "tags": ["sõprus", "koolipidu"],
    "description": "Kaks lahutamatut sõpra tahavad enne kooli lõppu peol muljet avaldada. Ühe õhtu kaootiliste plaanide taga peitub hirm, et ülikool viib nad lahku.",
    "source": "https://en.wikipedia.org/wiki/Superbad_(film)"
  },
  {
    "id": "talktome",
    "title": "Talk to Me",
    "year": 2022,
    "genre": "Õudusfilm",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["vaimud", "lein"],
    "description": "Sõpruskond kutsub palsameeritud käe abil vaime välja ja filmib seda telefoniga. Mia jaoks muutub mäng isiklikuks, kui ta loodab kuulda oma ema häält.",
    "source": "https://a24films.com/films/talk-to-me"
  },
  {
    "id": "the-hating-game-2021-01",
    "title": "The Hating Game",
    "year": 2021,
    "genre": "Romantiline komöödia",
    "moods": ["romantiline", "naljakas"],
    "tags": ["kontor", "rivaalitsemine"],
    "description": "Lucy ja Joshua istuvad kirjastuses vastamisi ning võistlevad sama ametikoha pärast. Nende igapäevaseid jõukatsumisi hakkab segama vastastikune tõmme.",
    "source": "https://www.rottentomatoes.com/m/the_hating_game"
  },
  {
    "id": "the_devil",
    "title": "The Devil Wears Prada",
    "year": 2006,
    "genre": "Komöödiadraama",
    "moods": ["helge", "naljakas"],
    "tags": ["mood", "karjäär"],
    "description": "Ajakirjanikuks pürgiv Andy asub tööle nõudliku moeajakirja peatoimetaja abina. Ta õpib küll võimatuid ülesandeid täitma, kuid töö nõuab aina rohkem tema eraelust.",
    "source": "https://en.wikipedia.org/wiki/The_Devil_Wears_Prada_(film)"
  },
  {
    "id": "the_fault_is_in",
    "title": "The Fault in Our Stars",
    "year": 2014,
    "genre": "Romantiline draama",
    "moods": ["liigutav", "romantiline"],
    "tags": ["esimene armastus", "raamatud"],
    "description": "Hazel tutvub vähihaigete noorte tugigrupis Augustusega ja laenab talle oma lemmikromaani. Raamatu lahtine lõpp viib nad Amsterdami, kus nad loodavad autorilt vastuseid saada.",
    "source": "https://en.wikipedia.org/wiki/The_Fault_in_Our_Stars_(film)"
  },
  {
    "id": "the_hangover",
    "title": "The Hangover",
    "year": 2009,
    "genre": "Komöödia",
    "moods": ["naljakas", "mõistatuslik"],
    "tags": ["Las Vegas", "mälulünk"],
    "description": "Kolm sõpra ärkavad pärast poissmeesteõhtut hotellitoas ega mäleta eelmisest ööst midagi. Peigmees on kadunud ja pulmadeni jääb üha vähem aega.",
    "source": "https://en.wikipedia.org/wiki/The_Hangover"
  },
  {
    "id": "the_idea_of_you",
    "title": "The Idea of You",
    "year": 2024,
    "genre": "Romantiline draama",
    "moods": ["romantiline", "liigutav"],
    "tags": ["muusika", "vanusevahe", "kuulsus"],
    "description": "40-aastane galerist Solène saadab oma tütre Coachella festivalile ja kohtub seal poistebändi August Moon laulja Hayesiga. Nende suhe peab vastu pidama nii erinevatele elurütmidele kui ka fännide tähelepanule.",
    "source": "https://en.wikipedia.org/wiki/The_Idea_of_You"
  },
  {
    "id": "the_last_song",
    "title": "The Last Song",
    "year": 2010,
    "genre": "Romantiline draama",
    "moods": ["liigutav", "romantiline"],
    "tags": ["muusika", "isa ja tütar"],
    "description": "Ronnie veedab koos väikevennaga suve isa juures mere ääres. Ta on pärast vanemate lahutust klaverist loobunud, kuid uus tutvus ja isa armastus muusika vastu toovad ta tasapisi mängimise juurde tagasi.",
    "source": "https://en.wikipedia.org/wiki/The_Last_Song_(2010_film)"
  },
  {
    "id": "the_notebook",
    "title": "The Notebook",
    "year": 2004,
    "genre": "Romantiline draama",
    "moods": ["romantiline", "liigutav"],
    "tags": ["suvearmastus", "mälu"],
    "description": "Noah ja Allie armuvad ühel suvel, kuigi nende pered ootavad neilt erinevat tulevikku. Aastaid hiljem kõlab nende lugu uuesti ühe märkmiku lehekülgedelt.",
    "source": "https://en.wikipedia.org/wiki/The_Notebook"
  },
  {
    "id": "the_princess",
    "title": "The Princess Diaries",
    "year": 2001,
    "genre": "Perekomöödia",
    "moods": ["helge", "naljakas"],
    "tags": ["kuningakoda", "enesekindlus"],
    "description": "Kohmetu koolitüdruk Mia saab vanaemalt teada, et ta on väikeriigi troonipärija. Nüüd tuleb tal tavalise koolipäeva kõrvale mahutada ka printsessitunnid.",
    "source": "https://en.wikipedia.org/wiki/The_Princess_Diaries_(film)"
  },
  {
    "id": "theconjuring",
    "title": "The Conjuring",
    "year": 2013,
    "genre": "Õudusfilm",
    "moods": ["hirmutav", "mõistatuslik"],
    "tags": ["kummitused", "perekond"],
    "description": "Roger ja Carolyn Perron kolivad viie tütrega Rhode Islandi vanasse talumajja. Kui kellad igal ööl samal ajal seiskuvad ja lastega juhtub hirmutavaid asju, kutsuvad vanemad appi paranähtuste uurijad Ed ja Lorraine Warreni.",
    "source": "https://en.wikipedia.org/wiki/The_Conjuring"
  },
  {
    "id": "thegreatgatsby",
    "title": "The Great Gatsby",
    "year": 2013,
    "genre": "Ajastudraama",
    "moods": ["romantiline", "liigutav"],
    "tags": ["igatsus", "klassivahed"],
    "description": "1922. aasta suvel üürib Nick Carraway maja Jay Gatsby häärberi kõrval. Naabri pillavate pidude taga on lootus kohtuda taas Nicki nõo Daisyga, kes on vahepeal teise mehega abiellunud.",
    "source": "https://en.wikipedia.org/wiki/The_Great_Gatsby_(2013_film)"
  },
  {
    "id": "thehousebunny",
    "title": "The House Bunny",
    "year": 2008,
    "genre": "Komöödia",
    "moods": ["helge", "naljakas"],
    "tags": ["sõprus", "ülikool"],
    "description": "Playboy häärberist lahkuma sunnitud Shelley saab majavanemaks üliõpilaskorporatsioonis, mis vajab maja säilitamiseks uusi liikmeid. Tüdrukutele seltskonnaelu õpetades peab ta ümber hindama ka oma arusaama populaarsusest.",
    "source": "https://en.wikipedia.org/wiki/The_House_Bunny"
  },
  {
    "id": "thehousemaid",
    "title": "The Housemaid",
    "year": 2025,
    "genre": "Psühholoogiline põnevik",
    "moods": ["mõistatuslik", "pingeline"],
    "tags": ["võimusuhted", "saladused", "uus algus"],
    "description": "Tingimisi vanglast vabanenud Millie saab elukohaga töö Nina Winchesteri koduabilisena. Pööningutoa ust saab lukustada väljastpoolt ja perenaise vastuolulised korraldused muudavad töö, millest Millie sõltub, järjest ebakindlamaks.",
    "source": "https://en.wikipedia.org/wiki/The_Housemaid_(2025_film)"
  },
  {
    "id": "theinvisibleman",
    "title": "The Invisible Man",
    "year": 2020,
    "genre": "Ulmeõudusfilm",
    "moods": ["hirmutav", "pingeline"],
    "tags": ["lähisuhtevägivald", "jälitamine", "tehnoloogia"],
    "description": "Cecilia põgeneb vägivaldse elukaaslase, optikainsener Adriani juurest. Ka pärast teadet mehe surmast tunneb Cecilia, et teda jälgitakse, ent teised peavad tema hirmu varasema vägivalla tagajärjeks.",
    "source": "https://en.wikipedia.org/wiki/The_Invisible_Man_(2020_film)"
  },
  {
    "id": "themenu",
    "title": "The Menu",
    "year": 2022,
    "genre": "Satiiriline õuduskomöödia",
    "moods": ["pingeline", "mõtlemapanev"],
    "tags": ["gurmeeköök", "satiir"],
    "description": "Tyler ja tema kaaslane Margot sõidavad saarele, et süüa kuulsa koka restoranis. Kui järjest isiklikumad road hakkavad külaliste saladusi paljastama, selgub, et Margot polnud algselt külaliste nimekirjas.",
    "source": "https://www.searchlightpictures.com/the-menu"
  },
  {
    "id": "theprestige",
    "title": "The Prestige",
    "year": 2006,
    "genre": "Ulmemüsteerium",
    "moods": ["mõistatuslik", "mõtlemapanev"],
    "tags": ["mustkunst", "rivaalitsemine"],
    "description": "Kaks Londoni mustkunstnikku püüavad teineteise lavatrikke üle trumbata. Kui üks esitab võimatuna näiva numbri, on teine valmis saladuse nimel kõik mängu panema.",
    "source": "https://en.wikipedia.org/wiki/The_Prestige_(film)"
  },
  {
    "id": "thesubstance",
    "title": "The Substance",
    "year": 2024,
    "genre": "Kehaõudus",
    "moods": ["hirmutav", "mõtlemapanev"],
    "tags": ["vananemine", "ilustandardid", "kuulsus"],
    "description": "50. sünnipäeval kaotab Elisabeth Sparkle töö aeroobikasaate juhina. Aine, mis loob temast noorema versiooni, seab ühe tingimuse: keha tuleb vahetada iga seitsme päeva järel.",
    "source": "https://en.wikipedia.org/wiki/The_Substance"
  },
  {
    "id": "thetrumanshow",
    "title": "The Truman Show",
    "year": 1998,
    "genre": "Satiiriline draama",
    "moods": ["mõistatuslik", "mõtlemapanev"],
    "tags": ["tõsielutelevisioon", "vabadus"],
    "description": "Truman elab linnas, kus naabrid teda alati rõõmsalt tervitavad. Üks taevast kukkunud valgusti paneb teda küsima, kes on tema argipäeva korraldanud.",
    "source": "https://en.wikipedia.org/wiki/The_Truman_Show"
  },
  {
    "id": "thevirgin",
    "title": "The Virgin Suicides",
    "year": 1999,
    "genre": "Draama",
    "moods": ["liigutav", "mõtlemapanev"],
    "tags": ["õed", "eraldatus", "mälestused"],
    "description": "Täiskasvanud mehed meenutavad viit Lisbonide õde, kes kasvasid nende naabruses range järelevalve all. Õdede kirjadest, muusikast ja põgusatest kohtumistest püüavad nad aastaid hiljem mõista tüdrukute eraldatust.",
    "source": "https://en.wikipedia.org/wiki/The_Virgin_Suicides_(film)"
  },
  {
    "id": "weapons",
    "title": "Weapons",
    "year": 2025,
    "genre": "Õudusmüsteerium",
    "moods": ["hirmutav", "mõistatuslik"],
    "tags": ["kadumine", "väikelinn", "kahtlustamine"],
    "description": "Ühel ööl kell 2.17 lahkub kodust ühe klassi seitseteist last. Kui ainult üks õpilane järgmisel päeval kooli tuleb, langeb kahtlus õpetaja Justine’ile ja üks isadest hakkab ise vastuseid otsima.",
    "source": "https://en.wikipedia.org/wiki/Weapons_(2025_film)"
  },
  {
    "id": "white_chicks",
    "title": "White Chicks",
    "year": 2004,
    "genre": "Komöödia",
    "moods": ["naljakas", "helge"],
    "tags": ["maskeering", "politsei"],
    "description": "FBI agentidest vennad Kevin ja Marcus peavad kaitsma kaht pärijannat võimalike röövijate eest. Kui õed keelduvad pärast väikest avariid seltskonnaüritusele minemast, ilmuvad vennad nende asemel kohale maskeeritult.",
    "source": "https://en.wikipedia.org/wiki/White_Chicks"
  }
];
