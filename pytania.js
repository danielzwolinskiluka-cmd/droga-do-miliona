/* ===========================================================================
   PLIK Z PYTANIAMI – edytuj go w Notatniku (prawy przycisk > Otwórz za pomocą > Notatnik)

   USTAWIENIA (poniżej) – możesz zmienić tytuł gry, to, czy odpowiedzi
   mają być losowo przestawiane (true = tak, false = nie), dźwięki,
   czas na odpowiedź w sekundach, muzykę i jej głośność oraz to, czy po
   każdej odpowiedzi pokazywać wyjaśnienie.

   PYTANIA wpisuj pomiędzy dwoma znakami ` (tzw. grawis) – na samym początku
   i na samym końcu listy. NIE usuwaj tych znaków i nie używaj ich w pytaniach.

   FORMAT:
     TEMAT: Nazwa tematu     – rozpoczyna nowy temat (można mieć kilka tematów,
                               gracz wybierze jeden na początku gry)
     MUZYKA: magia           – (opcjonalnie, zaraz pod TEMAT) muzyka w tle:
                                 teleturniej = napięcie jak w studiu
                                 magia       = baśniowa, tajemnicza
                                 polska      = mazurek, ludowa
                                 kosmos      = przestrzenna, spokojna
                                 swieta      = świąteczna, z dzwoneczkami sań
                                 szkola      = wesoła, szkolna, z ksylofonem
                                 retro       = syntezatory i perkusja w stylu lat 80.
                                 brak        = bez muzyki
                               Bez tej linii gra dobierze muzykę po nazwie tematu.
     POZIOM: 1               – poziom trudności kolejnych pytań (1–3):
                                 1 = łatwe   -> pytania 1–5   (do 1 000 zł)
                                 2 = średnie -> pytania 6–10  (do 32 000 zł)
                                 3 = trudne  -> pytania 11–15 (do 1 000 000 zł)
     P: treść pytania
     A: odpowiedź A
     B: odpowiedź B
     C: odpowiedź C
     D: odpowiedź D
     POPRAWNA: B             – litera poprawnej odpowiedzi
     W: wyjaśnienie          – (opcjonalnie) krótkie wyjaśnienie, pokazywane po
                               odpowiedzi, żeby gracz dowiedział się, dlaczego
                               tak jest (może być w kilku liniach W:)

   Każdy temat musi mieć co najmniej 15 pytań. Najlepiej po min. 5 na każdy
   poziom – im więcej pytań, tym bardziej różnorodne gry (pytania są losowane).
   Linie zaczynające się od # są komentarzami i są pomijane.
   Zapisuj plik z kodowaniem UTF-8 (domyślne w Notatniku).
   =========================================================================== */

var USTAWIENIA = {
  tytul: "Droga do Miliona",
  mieszajOdpowiedzi: true,
  dzwieki: true,
  czasNaOdpowiedz: 60,     // sekundy na odpowiedź; 0 = bez limitu czasu
  muzyka: true,            // muzyka w tle podczas gry (można ją też wyłączyć przyciskiem 🎵)
  glosnoscMuzyki: 0.6,     // głośność muzyki od 0 do 1
  wyjasnienia: true        // po każdej odpowiedzi pokazuj wyjaśnienie (true = tak, false = nie)
};

var PYTANIA = `

TEMAT: Polska – historia i geografia
MUZYKA: polska

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Jakie miasto jest stolicą Polski?
A: Kraków
B: Warszawa
C: Gdańsk
D: Poznań
POPRAWNA: B
W: Warszawa jest stolicą Polski od przełomu XVI i XVII wieku, kiedy przeniósł się do niej dwór króla Zygmunta III Wazy. Wcześniej stolicą był Kraków.

P: Która rzeka jest najdłuższą rzeką w Polsce?
A: Odra
B: Warta
C: Wisła
D: Bug
POPRAWNA: C
W: Wisła ma ok. 1047 km długości. Płynie od Beskidu Śląskiego (źródła na Baraniej Górze) aż do Morza Bałtyckiego.

P: Jaki ptak znajduje się w godle Polski?
A: Orzeł biały
B: Bocian
C: Sokół
D: Łabędź
POPRAWNA: A
W: W godle Polski jest biały orzeł w złotej koronie na czerwonym tle. Według legendy Lech zobaczył go w gnieździe i tam założył Gniezno.

P: Jakie kolory ma flaga Polski?
A: Biały i niebieski
B: Czerwony i zielony
C: Żółty i czerwony
D: Biały i czerwony
POPRAWNA: D
W: Flaga Polski ma dwa poziome pasy: biały u góry i czerwony na dole. Kolory pochodzą z godła: białego orła na czerwonym polu.

P: Nad jakim morzem leży Polska?
A: Północnym
B: Bałtyckim
C: Czarnym
D: Śródziemnym
POPRAWNA: B
W: Polska leży nad Morzem Bałtyckim. Wybrzeże ma ok. 500 km i ciągnie się od Świnoujścia do Mierzei Wiślanej.

P: Według legendy pod którym wzgórzem mieszkał smok pokonany przez szewczyka Skubę?
A: Wawel
B: Giewont
C: Jasna Góra
D: Łysa Góra
POPRAWNA: A
W: Smok mieszkał w jamie pod Wzgórzem Wawelskim w Krakowie. Szewczyk Skuba podrzucił mu barana wypchanego siarką i smok pękł od wypitej wody.

P: Kto jest autorem „Pana Tadeusza”?
A: Juliusz Słowacki
B: Henryk Sienkiewicz
C: Adam Mickiewicz
D: Bolesław Prus
POPRAWNA: C
W: „Pana Tadeusza” napisał Adam Mickiewicz i wydał w 1834 roku w Paryżu. To nasza epopeja narodowa, zaczynająca się słowami „Litwo! Ojczyzno moja!”.

P: Jak nazywa się najwyższy szczyt w Polsce?
A: Śnieżka
B: Rysy
C: Giewont
D: Kasprowy Wierch
POPRAWNA: B
W: Rysy w Tatrach mają 2499 m n.p.m. (najwyższy wierzchołek leży po stronie słowackiej). To najwyższy szczyt Polski.

P: W którym roku wybuchła II wojna światowa?
A: 1914
B: 1920
C: 1939
D: 1945
POPRAWNA: C
W: II wojna światowa wybuchła 1 września 1939 roku atakiem Niemiec na Polskę. 17 września od wschodu zaatakował też Związek Radziecki.

P: Kto był pierwszym historycznie potwierdzonym władcą Polski?
A: Mieszko I
B: Bolesław Chrobry
C: Kazimierz Wielki
D: Władysław Łokietek
POPRAWNA: A
W: Mieszko I z dynastii Piastów to pierwszy władca Polski potwierdzony w źródłach historycznych. Panował od ok. 960 do 992 roku.

P: Który kompozytor urodził się w Żelazowej Woli?
A: Stanisław Moniuszko
B: Karol Szymanowski
C: Krzysztof Penderecki
D: Fryderyk Chopin
POPRAWNA: D
W: Fryderyk Chopin urodził się w Żelazowej Woli koło Sochaczewa w 1810 roku. Był genialnym pianistą i kompozytorem.

P: Które miasto razem z Gdańskiem i Gdynią tworzy Trójmiasto?
A: Sopot
B: Elbląg
C: Hel
D: Władysławowo
POPRAWNA: A
W: Trójmiasto tworzą Gdańsk, Gdynia i Sopot. Sopot słynie z najdłuższego drewnianego mola w Europie.

# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: W którym roku przyjęto chrzest Polski?
A: 1000
B: 966
C: 1025
D: 1410
POPRAWNA: B
W: Chrzest Polski odbył się w 966 roku, gdy chrześcijaństwo przyjął Mieszko I. Uważa się go za początek państwa polskiego.

P: W którym roku odbyła się bitwa pod Grunwaldem?
A: 1385
B: 1466
C: 1525
D: 1410
POPRAWNA: D
W: Bitwa pod Grunwaldem odbyła się 15 lipca 1410 roku. Wojska Władysława Jagiełły pokonały Zakon Krzyżacki.

P: Która uczona jako jedyna Polka otrzymała dwukrotnie Nagrodę Nobla?
A: Maria Skłodowska-Curie
B: Wisława Szymborska
C: Olga Tokarczuk
D: Irena Sendlerowa
POPRAWNA: A
W: Maria Skłodowska-Curie dostała Nagrodę Nobla z fizyki w 1903 roku i z chemii w 1911 roku. Odkryła polon i rad.

P: Kto był pierwszym prezydentem III RP wybranym w wyborach powszechnych?
A: Wojciech Jaruzelski
B: Tadeusz Mazowiecki
C: Lech Wałęsa
D: Aleksander Kwaśniewski
POPRAWNA: C
W: Lech Wałęsa, przywódca „Solidarności”, wygrał pierwsze powszechne wybory prezydenckie w 1990 roku.

P: Jak nazywa się największe pod względem powierzchni jezioro w Polsce?
A: Mamry
B: Hańcza
C: Gopło
D: Śniardwy
POPRAWNA: D
W: Śniardwy na Mazurach mają ok. 113 km² i są największym jeziorem w Polsce. Najgłębsza jest Hańcza.

P: W którym roku uchwalono Konstytucję 3 Maja?
A: 1772
B: 1791
C: 1795
D: 1815
POPRAWNA: B
W: Konstytucję 3 Maja uchwalono w 1791 roku. Była pierwszą taką ustawą w Europie i drugą na świecie, po amerykańskiej.

P: Który król założył w 1364 roku Akademię Krakowską?
A: Kazimierz Wielki
B: Władysław Jagiełło
C: Bolesław Chrobry
D: Zygmunt Stary
POPRAWNA: A
W: Akademię Krakowską założył w 1364 roku Kazimierz Wielki. Dziś to Uniwersytet Jagielloński, najstarsza uczelnia w Polsce.

P: Jak nazywa się najgłębsze jezioro w Polsce?
A: Śniardwy
B: Morskie Oko
C: Hańcza
D: Drawsko
POPRAWNA: C
W: Hańcza na Suwalszczyźnie ma ok. 108 m głębokości. Jest najgłębszym jeziorem w Polsce.

P: W którym roku Polska wstąpiła do Unii Europejskiej?
A: 1999
B: 2001
C: 2007
D: 2004
POPRAWNA: D
W: Polska wstąpiła do Unii Europejskiej 1 maja 2004 roku, razem z dziewięcioma innymi krajami.

P: W którym mieście urodził się Mikołaj Kopernik?
A: Kraków
B: Toruń
C: Frombork
D: Olsztyn
POPRAWNA: B
W: Mikołaj Kopernik urodził się w Toruniu w 1473 roku. W jego domu rodzinnym jest dziś muzeum.

P: Kto był pierwszym koronowanym królem Polski?
A: Mieszko I
B: Mieszko II
C: Bolesław Chrobry
D: Kazimierz Odnowiciel
POPRAWNA: C
W: Bolesław Chrobry, syn Mieszka I, koronował się na króla w 1025 roku, krótko przed śmiercią.

P: Ile województw liczy Polska od reformy z 1999 roku?
A: 14
B: 16
C: 18
D: 49
POPRAWNA: B
W: Od reformy administracyjnej z 1999 roku Polska jest podzielona na 16 województw. Wcześniej było ich 49.

# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: W którym roku złożono hołd pruski na krakowskim Rynku?
A: 1466
B: 1525
C: 1569
D: 1410
POPRAWNA: B
W: Hołd pruski złożył w 1525 roku Albrecht Hohenzollern królowi Zygmuntowi Staremu. Scenę namalował Jan Matejko.

P: W którym roku zawarto unię lubelską?
A: 1385
B: 1413
C: 1569
D: 1596
POPRAWNA: C
W: Unię lubelską zawarto w 1569 roku za Zygmunta Augusta. Polska i Litwa połączyły się w Rzeczpospolitą Obojga Narodów.

P: Który władca przeniósł stolicę z Krakowa do Warszawy?
A: Stefan Batory
B: Jan III Sobieski
C: Władysław IV Waza
D: Zygmunt III Waza
POPRAWNA: D
W: Zygmunt III Waza przeniósł dwór do Warszawy na przełomie XVI i XVII wieku. Upamiętnia go Kolumna Zygmunta.

P: Jak nazywa się pierwszy Polak, który poleciał w kosmos?
A: Mirosław Hermaszewski
B: Sławosz Uznański
C: Jerzy Kukuczka
D: Marek Kamiński
POPRAWNA: A
W: Mirosław Hermaszewski poleciał w kosmos w 1978 roku na statku Sojuz 30. Jest jedynym Polakiem w kosmosie aż do lotu Sławosza Uznańskiego w 2025 roku.

P: Który polski pisarz otrzymał Nagrodę Nobla w 1905 roku?
A: Władysław Reymont
B: Stefan Żeromski
C: Czesław Miłosz
D: Henryk Sienkiewicz
POPRAWNA: D
W: Henryk Sienkiewicz dostał Nagrodę Nobla w 1905 roku, m.in. za „Quo vadis”. Napisał też „Trylogię” i „W pustyni i w puszczy”.

P: W którym roku odbyła się bitwa pod Wiedniem, w której wojskami dowodził Jan III Sobieski?
A: 1660
B: 1673
C: 1683
D: 1699
POPRAWNA: C
W: Bitwa pod Wiedniem odbyła się 12 września 1683 roku. Szarża husarii Jana III Sobieskiego rozbiła armię turecką.

TEMAT: Harry Potter – książki
MUZYKA: magia

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Jak nazywa się szkoła magii, do której uczęszcza Harry Potter?
A: Durmstrang
B: Hogwart
C: Beauxbatons
D: Akademia Merlina
POPRAWNA: B
W: Harry uczy się w Hogwarcie, Szkole Magii i Czarodziejstwa, ukrytej w szkockich górach. Mugole widzą w jej miejscu tylko ruiny.

P: Ile domów jest w Hogwarcie?
A: Trzy
B: Pięć
C: Cztery
D: Sześć
POPRAWNA: C
W: W Hogwarcie są cztery domy: Gryffindor, Hufflepuff, Ravenclaw i Slytherin. Nazwy pochodzą od czworga założycieli szkoły.

P: Do którego domu Tiara Przydziału przydziela Harry'ego?
A: Gryffindor
B: Slytherin
C: Ravenclaw
D: Hufflepuff
POPRAWNA: A
W: Tiara Przydziału wahała się, czy nie wysłać Harry'ego do Slytherinu. Harry poprosił w myślach, żeby tak się nie stało, i trafił do Gryffindoru.

P: Jak ma na imię najlepszy przyjaciel Harry'ego z rodziny Weasleyów?
A: Percy
B: Fred
C: Charlie
D: Ron
POPRAWNA: D
W: Ron Weasley poznaje Harry'ego w ekspresie do Hogwartu, gdy dosiada się do jego przedziału. Od tej chwili są najlepszymi przyjaciółmi.

P: Jak nazywa się sowa Harry'ego?
A: Errol
B: Hedwiga
C: Świstoświnka
D: Hermes
POPRAWNA: B
W: Śnieżnobiałą sowę Hedwigę Harry dostał od Hagrida na jedenaste urodziny. Imię znalazł w podręczniku do historii magii.

P: Kto jest dyrektorem Hogwartu przez większą część serii?
A: Severus Snape
B: Minerwa McGonagall
C: Albus Dumbledore
D: Korneliusz Knot
POPRAWNA: C
W: Albus Dumbledore jest dyrektorem Hogwartu przez prawie całą serię. Uchodzi za największego czarodzieja swoich czasów.

P: Jaki kształt ma blizna na czole Harry'ego?
A: Błyskawicy
B: Gwiazdy
C: Półksiężyca
D: Krzyżyka
POPRAWNA: A
W: Blizna w kształcie błyskawicy powstała, gdy Voldemort rzucił na małego Harry'ego zaklęcie uśmiercające. Zaklęcie odbiło się dzięki ofierze matki.

P: Jak nazywa się główny czarny charakter serii?
A: Gellert Grindelwald
B: Lucjusz Malfoy
C: Peter Pettigrew
D: Lord Voldemort
POPRAWNA: D
W: Lord Voldemort to najgroźniejszy czarnoksiężnik. Czarodzieje boją się wymawiać jego imię i mówią „Sam-Wiesz-Kto”.

P: U jakiej rodziny wychowywał się Harry po śmierci rodziców?
A: U Weasleyów
B: U Dursleyów
C: U Grangerów
D: U Longbottomów
POPRAWNA: B
W: Po śmierci rodziców Harry trafił do Dursleyów: ciotki Petunii, siostry Lily, jej męża Vernona i syna Dudleya.

P: Jak ma na imię kuzyn Harry'ego?
A: Dean
B: Draco
C: Dudley
D: Dennis
POPRAWNA: C
W: Dudley Dursley to rozpieszczony kuzyn Harry'ego, syn Petunii i Vernona. Przez lata dokuczał Harry'emu.

P: Gdzie spał Harry w domu Dursleyów, zanim dostał list z Hogwartu?
A: W komórce pod schodami
B: Na strychu
C: W garażu
D: W piwnicy
POPRAWNA: A
W: Harry spał w komórce pod schodami, wśród pająków. Dopiero gdy przyszły listy z Hogwartu, dostał drugi pokój Dudleya.

P: Jak czarodzieje nazywają ludzi, którzy nie potrafią czarować?
A: Charłakami
B: Goblinami
C: Skrzatami
D: Mugolami
POPRAWNA: D
W: Mugolami nazywa się ludzi bez magicznych zdolności. Czarodziej urodzony w rodzinie mugoli, jak Hermiona, to czarodziej mugolskiego pochodzenia.

P: Jak nazywa się sport czarodziejów rozgrywany na miotłach?
A: Gargulki
B: Quidditch
C: Eksplodujący dureń
D: Szachy czarodziejów
POPRAWNA: B
W: W quidditcha gra się na miotłach trzema rodzajami piłek: kaflem, dwoma tłuczkami i zniczem.

P: Na jakiej pozycji gra Harry w drużynie quidditcha?
A: Obrońcy
B: Pałkarza
C: Szukającego
D: Ścigającego
POPRAWNA: C
W: Harry gra na pozycji szukającego, a do drużyny trafił już na pierwszym roku. To wyjątek, bo pierwszoroczni zwykle nie grają.

P: Jak nazywa się mała, złota, skrzydlata piłeczka w quidditchu?
A: Znicz
B: Kafel
C: Tłuczek
D: Gargulek
POPRAWNA: A
W: Znicz to mała, złota, skrzydlata piłeczka. Jej złapanie daje drużynie 150 punktów i kończy mecz.

P: Kto jest gajowym i strażnikiem kluczy w Hogwarcie?
A: Argus Filch
B: Horacy Slughorn
C: Aberforth Dumbledore
D: Rubeus Hagrid
POPRAWNA: D
W: Rubeus Hagrid to półolbrzym, gajowy i strażnik kluczy w Hogwarcie. To on przyniósł Harry'emu wiadomość, że jest czarodziejem.

P: Z którego peronu odjeżdża ekspres do Hogwartu?
A: Z peronu siódmego i pół
B: Z peronu dziewiątego i trzy czwarte
C: Z peronu dziesiątego i ćwierć
D: Z peronu trzynastego
POPRAWNA: B
W: Na peron dziewiąty i trzy czwarte wchodzi się, przechodząc przez barierkę między peronami 9 i 10. Wyjaśnia to Harry'emu pani Weasley.

P: Z którego londyńskiego dworca odjeżdża ekspres do Hogwartu?
A: Paddington
B: Victoria
C: King's Cross
D: Waterloo
POPRAWNA: C
W: Ekspres Hogwart odjeżdża z dworca King's Cross w Londynie, zawsze 1 września o godzinie jedenastej.

P: Jak ma na imię przyjaciółka Harry'ego, najzdolniejsza uczennica na roku?
A: Hermiona
B: Ginny
C: Luna
D: Parvati
POPRAWNA: A
W: Hermiona Granger to najzdolniejsza uczennica na roku. Nauczyła się na pamięć podręczników jeszcze przed przyjazdem do szkoły.

P: Kto uczy eliksirów w pierwszych pięciu tomach?
A: Remus Lupin
B: Filius Flitwick
C: Gilderoy Lockhart
D: Severus Snape
POPRAWNA: D
W: Severus Snape uczy eliksirów przez pięć pierwszych tomów, w lochach Hogwartu. W szóstym tomie zostaje nauczycielem obrony przed czarną magią.

P: Jaki tytuł nosi pierwszy tom serii?
A: Harry Potter i Komnata Tajemnic
B: Harry Potter i Kamień Filozoficzny
C: Harry Potter i Czara Ognia
D: Harry Potter i Zakon Feniksa
POPRAWNA: B
W: Pierwszy tom to „Harry Potter i Kamień Filozoficzny”, wydany w 1997 roku. W Polsce ukazał się w 2000 roku w przekładzie Andrzeja Polkowskiego.

P: Ile tomów liczy główna seria o Harrym Potterze?
A: Pięć
B: Sześć
C: Siedem
D: Osiem
POPRAWNA: C
W: Główna seria liczy siedem tomów, po jednym na każdy rok nauki Harry'ego w Hogwarcie.

P: Kto jest autorką książek o Harrym Potterze?
A: J.K. Rowling
B: Agatha Christie
C: Astrid Lindgren
D: Ursula K. Le Guin
POPRAWNA: A
W: Autorką serii jest brytyjska pisarka J.K. Rowling. Pomysł na Harry'ego wpadł jej do głowy podczas podróży pociągiem.

P: Jak nazywa się czapka, która przydziela uczniów do domów?
A: Czapka Wyboru
B: Kapelusz Założycieli
C: Korona Hogwartu
D: Tiara Przydziału
POPRAWNA: D
W: Tiara Przydziału należała kiedyś do Godryka Gryffindora. Na powitalnej uczcie śpiewa piosenkę i przydziela pierwszorocznych do domów.

P: Jakie zwierzę jest symbolem Gryffindoru?
A: Orzeł
B: Lew
C: Borsuk
D: Wąż
POPRAWNA: B
W: Symbolem Gryffindoru jest lew, a barwami czerwień i złoto. Gryfoni słyną z odwagi.

P: Jakie zwierzę jest symbolem Slytherinu?
A: Lew
B: Borsuk
C: Wąż
D: Kruk
POPRAWNA: C
W: Symbolem Slytherinu jest wąż, a barwami zieleń i srebro. Ślizgoni słyną z ambicji i sprytu.

P: Do którego domu trafia Draco Malfoy?
A: Slytherin
B: Ravenclaw
C: Gryffindor
D: Hufflepuff
POPRAWNA: A
W: Draco Malfoy trafił do Slytherinu, tak jak cała jego czystokrwista rodzina.

P: Jak mają na imię bliźniacy Weasleyowie?
A: Bill i Charlie
B: Percy i Ron
C: Fred i Percy
D: Fred i George
POPRAWNA: D
W: Fred i George Weasleyowie to dowcipnisie i pałkarze Gryffindoru. Później zakładają sklep z magicznymi psikusami.

P: Jaki kolor włosów mają wszyscy Weasleyowie?
A: Czarny
B: Rudy
C: Blond
D: Brązowy
POPRAWNA: B
W: Wszyscy Weasleyowie mają rude włosy i piegi, więc łatwo ich rozpoznać.

P: Jak nazywa się szczur Rona?
A: Krzywołap
B: Kieł
C: Parszywek
D: Puszek
POPRAWNA: C
W: Parszywek wcześniej należał do Percy'ego. W trzecim tomie wychodzi na jaw, że to animag Peter Pettigrew.

P: Jak nazywa się kot Hermiony?
A: Krzywołap
B: Pani Norris
C: Parszywek
D: Zgredek
POPRAWNA: A
W: Krzywołap, rudy kot Hermiony, jest w połowie kuguchronem. Dlatego od razu wyczuł, że Parszywek nie jest zwykłym szczurem.

P: Jak nazywa się trójgłowy pies pilnujący Kamienia Filozoficznego?
A: Kieł
B: Norbert
C: Hardodziob
D: Puszek
POPRAWNA: D
W: Puszek należy do Hagrida. Zasypia, gdy usłyszy muzykę.

P: Jak nazywa się skrzat domowy, który w drugim tomie ostrzega Harry'ego przed powrotem do szkoły?
A: Stworek
B: Zgredek
C: Mrużka
D: Gryfek
POPRAWNA: B
W: Zgredek, skrzat Malfoyów, ostrzegał Harry'ego przed niebezpieczeństwem w Hogwarcie. Dlatego zablokował mu przejście na peron i zaczarował tłuczka.

P: Co musi dostać od swojego pana skrzat domowy, aby stać się wolnym?
A: Złotą monetę
B: Różdżkę
C: Część garderoby
D: List od ministra
POPRAWNA: C
W: Skrzat staje się wolny, gdy pan da mu część garderoby. Harry podstępem sprawił, że Lucjusz Malfoy dał Zgredkowi skarpetkę.

P: Jak nazywa się dziewczyna-duch, która nawiedza łazienkę w Hogwarcie?
A: Jęcząca Marta
B: Szara Dama
C: Gruba Dama
D: Pani Pince
POPRAWNA: A
W: Jęcząca Marta to duch uczennicy zabitej przez bazyliszka. W jej łazience jest wejście do Komnaty Tajemnic.

P: Które zaklęcie służy do rozbrojenia przeciwnika?
A: Lumos
B: Accio
C: Alohomora
D: Expelliarmus
POPRAWNA: D
W: Expelliarmus wytrąca różdżkę z ręki przeciwnika. To ulubione zaklęcie Harry'ego i stało się jego znakiem rozpoznawczym.

P: Które zaklęcie zapala światło na końcu różdżki?
A: Nox
B: Lumos
C: Incendio
D: Aguamenti
POPRAWNA: B
W: Lumos zapala światło na końcu różdżki, a Nox je gasi. Nazwa pochodzi od łacińskiego „lumen”, czyli światło.

P: Które zaklęcie otwiera zamknięte drzwi i zamki?
A: Accio
B: Reparo
C: Alohomora
D: Riddikulus
POPRAWNA: C
W: Alohomora otwiera zamki i drzwi. Hermiona użyła go w pierwszym tomie, gdy uciekali przed woźnym.

P: Jakim zaklęciem uczniowie na pierwszych zajęciach z zaklęć unoszą piórko w powietrze?
A: Wingardium Leviosa
B: Expecto Patronum
C: Petrificus Totalus
D: Lumos
POPRAWNA: A
W: Wingardium Leviosa unosi przedmioty. Hermiona poprawiała Rona, że trzeba mówić „Le-wi-o-sa”, a później Ron uratował ją przed trollem tym właśnie zaklęciem.

P: Czym Harry i Ron dostają się do Hogwartu na początku drugiego tomu?
A: Błędnym Rycerzem
B: Na miotłach
C: Przez sieć Fiuu
D: Latającym samochodem
POPRAWNA: D
W: Harry i Ron nie mogli przejść przez barierkę na peron, więc polecieli do szkoły zaczarowanym Fordem Anglia pana Weasleya.

P: W jakie drzewo uderzają Harry i Ron latającym samochodem?
A: W Dąb Założycieli
B: W Wierzbę Bijącą
C: W Zakazany Buk
D: W Jesion Strażnika
POPRAWNA: B
W: Samochód uderzył w Wierzbę Bijącą, która okłada gałęziami wszystko, co się do niej zbliży. Pod jej korzeniami jest tajne przejście.

P: Jak nazywa się wioska zamieszkana wyłącznie przez czarodziejów, leżąca obok Hogwartu?
A: Little Whinging
B: Dolina Godryka
C: Hogsmeade
D: Ottery St Catchpole
POPRAWNA: C
W: Hogsmeade to jedyna wioska w Wielkiej Brytanii zamieszkana tylko przez czarodziejów. Uczniowie od trzeciego roku mogą ją odwiedzać w weekendy.

P: Jak nazywa się bank czarodziejów?
A: Bank Gringotta
B: Skarbiec Merlina
C: Bank Pokątny
D: Złoty Kocioł
POPRAWNA: A
W: Bank Gringotta na ulicy Pokątnej przechowuje pieniądze czarodziejów w podziemnych skrytkach.

P: Kto prowadzi bank czarodziejów?
A: Skrzaty domowe
B: Centaury
C: Olbrzymy
D: Gobliny
POPRAWNA: D
W: Bank prowadzą gobliny, zręczne w liczeniu pieniędzy. Uważa się, że okradzenie Gringotta jest niemal niemożliwe.

P: Na jakiej ulicy w Londynie czarodzieje robią zakupy szkolne?
A: Na Privet Drive
B: Na ulicy Pokątnej
C: Na Grimmauld Place
D: Na ulicy Czarodziejskiej
POPRAWNA: B
W: Ulica Pokątna to ukryta czarodziejska ulica handlowa w Londynie. Kupuje się tam różdżki, szaty, księgi i składniki eliksirów.

P: W którym sklepie Harry kupuje swoją pierwszą różdżkę?
A: U Borgina i Burkesa
B: U Floriana Fortescue
C: U Ollivandera
D: W Esach i Floresach
POPRAWNA: C
W: Różdżki u Ollivandera „same wybierają czarodzieja”. Harry dostał różdżkę bliźniaczą do różdżki Voldemorta.

P: Jak nazywa się londyński pub, przez który wchodzi się na ulicę Pokątną?
A: Dziurawy Kocioł
B: Trzy Miotły
C: Pod Świńskim Łbem
D: Złoty Gryf
POPRAWNA: A
W: Dziurawy Kocioł to stary pub, którego mugole nie zauważają. Przez mur na jego podwórzu wchodzi się na ulicę Pokątną.

P: Jakie zwierzę Hagrid podarował Harry'emu na jedenaste urodziny?
A: Kota
B: Ropuchę
C: Szczura
D: Sowę
POPRAWNA: D
W: Na jedenaste urodziny Hagrid kupił Harry'emu sowę, Hedwigę. Był to pierwszy prawdziwy prezent w życiu Harry'ego.

P: Jak nazywa się więzienie dla czarodziejów?
A: Nurmengard
B: Azkaban
C: Tower
D: Gringott
POPRAWNA: B
W: Azkaban to twierdza-więzienie na wyspie na Morzu Północnym. Syriusz Black jako pierwszy z niego uciekł.

P: Kto pilnuje więźniów w Azkabanie w pierwszych tomach?
A: Gobliny
B: Śmierciożercy
C: Dementorzy
D: Trolle
POPRAWNA: C
W: Azkabanu pilnują dementorzy, którzy wysysają z ludzi szczęście. Ich pocałunek odbiera duszę.

P: Którym zaklęciem przywołuje się patronusa, by odpędzić dementorów?
A: Expecto Patronum
B: Expelliarmus
C: Avada Kedavra
D: Wingardium Leviosa
POPRAWNA: A
W: Expecto Patronum przywołuje patronusa, srebrzystą postać zrodzoną ze szczęśliwych wspomnień. Odpędza dementorów.

P: Jak nazywają się zwolennicy Lorda Voldemorta?
A: Aurorzy
B: Huncwoci
C: Zakon Feniksa
D: Śmierciożercy
POPRAWNA: D
W: Zwolennicy Voldemorta to śmierciożercy. Na przedramieniu noszą Mroczny Znak, czaszkę z wężem.

P: Kto jest ojcem chrzestnym Harry'ego?
A: Remus Lupin
B: Syriusz Black
C: Artur Weasley
D: Rubeus Hagrid
POPRAWNA: B
W: Ojcem chrzestnym Harry'ego jest Syriusz Black, najlepszy przyjaciel Jamesa Pottera, niesłusznie skazany na Azkaban.

P: Jak mieli na imię rodzice Harry'ego?
A: Artur i Molly
B: Vernon i Petunia
C: James i Lily
D: Frank i Alicja
POPRAWNA: C
W: Rodzice Harry'ego, James i Lily Potterowie, zginęli z ręki Voldemorta w Dolinie Godryka, gdy Harry miał rok.

P: Ile lat kończy Harry, gdy dowiaduje się, że jest czarodziejem?
A: Jedenaście
B: Dziesięć
C: Dwanaście
D: Trzynaście
POPRAWNA: A
W: Harry dowiaduje się, że jest czarodziejem, w swoje jedenaste urodziny. W tym wieku zaczyna się naukę w Hogwarcie.

P: Jakie stworzenie wykluwa się z jaja, które Hagrid wygrał w karty w pierwszym tomie?
A: Hipogryf
B: Feniks
C: Bazyliszek
D: Smok
POPRAWNA: D
W: Hagrid wygrał smocze jajo w karty od zakapturzonego nieznajomego. Był to przebrany profesor Quirrell, który chciał wyciągnąć od niego, jak ominąć Puszka.

P: Jak Hagrid nazywa swojego małego smoka w pierwszym tomie?
A: Puszek
B: Norbert
C: Aragog
D: Kieł
POPRAWNA: B
W: Smok Norbert był norweskim kolczastym. Odesłano go do Rumunii, do Charliego Weasleya.

P: Jak nazywa się zrzędliwy woźny Hogwartu?
A: Horacy
B: Irytek
C: Argus Filch
D: Gilderoy
POPRAWNA: C
W: Argus Filch to woźny i charłak, czyli osoba z czarodziejskiej rodziny bez magicznych zdolności. Nie znosi uczniów.

P: Jak nazywa się kotka woźnego Hogwartu?
A: Pani Norris
B: Pani Hooch
C: Pani Pince
D: Pani Pomfrey
POPRAWNA: A
W: Pani Norris to kotka Filcha, która pilnuje korytarzy. W drugim tomie została spetryfikowana przez bazyliszka.

P: Jak nazywa się złośliwy poltergeist z Hogwartu?
A: Krwawy Baron
B: Gruby Mnich
C: Prawie Bezgłowy Nick
D: Irytek
POPRAWNA: D
W: Irytek to poltergeist, który robi psikusy uczniom i nauczycielom. Słucha się tylko Krwawego Barona.

P: Która nauczycielka uczy transmutacji i jest opiekunką Gryffindoru?
A: Pomona Sprout
B: Minerwa McGonagall
C: Sybilla Trelawney
D: Dolores Umbridge
POPRAWNA: B
W: Minerwa McGonagall uczy transmutacji, czyli zamieniania jednych rzeczy w inne. Jest też opiekunką Gryffindoru i zastępczynią dyrektora.

P: W jakie zwierzę potrafi się zmieniać profesor McGonagall?
A: W sowę
B: W psa
C: W kota
D: W szczura
POPRAWNA: C
W: McGonagall jest animagiem i zmienia się w pręgowaną kotkę z obwódkami wokół oczu, które przypominają jej okulary.

P: Kto jest opiekunem Slytherinu w pierwszych pięciu tomach?
A: Severus Snape
B: Horacy Slughorn
C: Filius Flitwick
D: Kwiryniusz Quirrell
POPRAWNA: A
W: Severus Snape jest opiekunem Slytherinu. Faworyzuje Ślizgonów, a Gryfonom odejmuje punkty.

P: Jak nazywają się słodycze, wśród których trafiają się smaki np. wymiocin czy woskowiny?
A: Czekoladowe żaby
B: Musy-świstusy
C: Lukrecjowe różdżki
D: Fasolki Wszystkich Smaków Bertiego Botta
POPRAWNA: D
W: Fasolki Wszystkich Smaków Bertiego Botta mają naprawdę wszystkie smaki, także szpinaku, wątróbki, a nawet woskowiny. Dumbledore trafił kiedyś na wymiocinowy.

P: Do jakich słodyczy dołączane są karty ze sławnymi czarodziejami?
A: Do lizaków
B: Do czekoladowych żab
C: Do gum balonowych
D: Do cukrowych piórek
POPRAWNA: B
W: Do czekoladowych żab dołącza się karty ze sławnymi czarodziejami. Z karty z Dumbledore'em Harry dowiedział się o Nicolasie Flamelu.

P: Jak nazywa się dom rodziny Weasleyów?
A: Muszelka
B: Dwór
C: Nora
D: Grota
POPRAWNA: C
W: Nora to krzywy, kilkupiętrowy dom Weasleyów, trzymający się dzięki magii. Wisi w nim zegar, który pokazuje, gdzie jest każdy z domowników.

P: Jaką miotłę dostaje Harry w pierwszym roku nauki?
A: Nimbus 2000
B: Błyskawicę
C: Zmiatacz 7
D: Kometę 260
POPRAWNA: A
W: Nimbus 2000 dała Harry'emu profesor McGonagall, gdy przyjęto go do drużyny. W trzecim tomie miotła rozbiła się o Wierzbę Bijącą.

P: Jaki magiczny przedmiot Harry dostaje anonimowo na Boże Narodzenie w pierwszym tomie?
A: Miotłę
B: Zmieniacz czasu
C: Mapę Huncwotów
D: Pelerynę-niewidkę
POPRAWNA: D
W: Pelerynę-niewidkę przysłał Harry'emu Dumbledore z liścikiem „Używaj jej dobrze”. Okazało się, że to jedno z Insygniów Śmierci.

P: Do kogo wcześniej należała peleryna-niewidka Harry'ego?
A: Do Dumbledore'a
B: Do jego ojca
C: Do Syriusza Blacka
D: Do Hagrida
POPRAWNA: B
W: Peleryna należała do Jamesa Pottera, ojca Harry'ego. Przechodziła z pokolenia na pokolenie od Ignotusa Peverella.

P: Czyja twarz ukrywała się pod turbanem profesora Quirrella?
A: Syriusza Blacka
B: Petera Pettigrew
C: Lorda Voldemorta
D: Lucjusza Malfoya
POPRAWNA: C
W: Z tyłu głowy Quirrella, pod turbanem, ukrywała się twarz Voldemorta. Czarnoksiężnik dzielił z nim ciało.

P: Jak ma na imię ojciec Draco Malfoya?
A: Lucjusz
B: Severus
C: Bartemiusz
D: Korneliusz
POPRAWNA: A
W: Lucjusz Malfoy to bogaty śmierciożerca. Podrzucił Ginny pamiętnik Toma Riddle'a.

P: Jak nazywa się najpopularniejsza gazeta czarodziejów?
A: Żongler
B: Czarownica
C: Wieczorny Czarodziej
D: Prorok Codzienny
POPRAWNA: D
W: „Prorok Codzienny” to gazeta czarodziejów z ruchomymi zdjęciami. Pisze w nim m.in. plotkarska dziennikarka Rita Skeeter.

P: Przy pomocy jakich zwierząt czarodzieje najczęściej wysyłają listy?
A: Gołębi
B: Sów
C: Kruków
D: Kotów
POPRAWNA: B
W: Czarodzieje wysyłają listy sowami, które znajdą adresata wszędzie. W Hogwarcie jest specjalna sowiarnia.

P: Jak ma na imię jedyna siostra Rona?
A: Luna
B: Lavender
C: Ginny
D: Fleur
POPRAWNA: C
W: Ginny to najmłodsza z Weasleyów i jedyna dziewczyna wśród siedmiorga rodzeństwa. W przyszłości zostaje żoną Harry'ego.

P: Jak ma na imię mama Rona?
A: Molly
B: Petunia
C: Narcyza
D: Lily
POPRAWNA: A
W: Molly Weasley to ciepła i stanowcza mama siedmiorga dzieci. Co roku robi Harry'emu sweter na święta.

P: Z jakiej rodziny pochodzi Hermiona Granger?
A: Z rodziny czystej krwi
B: Z rodziny charłaków
C: Z rodziny półolbrzymów
D: Z rodziny mugoli
POPRAWNA: D
W: Hermiona pochodzi z rodziny mugoli, a jej rodzice są dentystami. Malfoy obrażał ją z tego powodu.

P: Jak nazywa się pisarz i celebryta, który w drugim tomie uczy obrony przed czarną magią?
A: Remus Lupin
B: Gilderoy Lockhart
C: Kwiryniusz Quirrell
D: Horacy Slughorn
POPRAWNA: B
W: Gilderoy Lockhart przypisywał sobie cudze bohaterskie czyny i wymazywał świadkom pamięć. W końcu zaklęcie mu się odbiło i sam stracił pamięć.

P: Kim okazuje się profesor Remus Lupin?
A: Wampirem
B: Animagiem
C: Wilkołakiem
D: Centaurem
POPRAWNA: C
W: Remus Lupin od dziecka jest wilkołakiem i podczas pełni zmienia się w wilka. Eliksir tojadowy od Snape'a pomaga mu zachować rozum.

P: Jakim stworzeniem jest Hardodziob?
A: Hipogryfem
B: Gryfem
C: Pegazem
D: Testralem
POPRAWNA: A
W: Hardodziob to hipogryf: przód ma orła, a tył konia. Kłania się tylko temu, kto ukłoni się pierwszy.

P: Jak nazywa się pies Hagrida?
A: Puszek
B: Łapa
C: Ripper
D: Kieł
POPRAWNA: D
W: Kieł to wielki brytan Hagrida, który mimo wyglądu jest strasznym tchórzem.

P: Jaki ptak należy do Albusa Dumbledore'a?
A: Sowa śnieżna
B: Feniks
C: Kruk
D: Orzeł
POPRAWNA: B
W: Fawkes to feniks Dumbledore'a. Odradza się z popiołów, a jego łzy leczą rany.

P: Kto zabija Albusa Dumbledore'a na Wieży Astronomicznej?
A: Draco Malfoy
B: Bellatriks Lestrange
C: Severus Snape
D: Lord Voldemort
POPRAWNA: C
W: Snape zabił Dumbledore'a na Wieży Astronomicznej. W siódmym tomie okazuje się, że Dumbledore sam o to poprosił, bo i tak umierał.

P: Jak brzmi zaklęcie uśmiercające, jedno z Zaklęć Niewybaczalnych?
A: Avada Kedavra
B: Crucio
C: Imperio
D: Sectumsempra
POPRAWNA: A
W: Avada Kedavra zabija na miejscu i nie ma przed nią obrony. Pozostałe Zaklęcia Niewybaczalne to Cruciatus i Imperius.

P: Jak czarodzieje nazywają Harry'ego Pottera, bo jako niemowlę przetrwał atak Voldemorta?
A: Chłopiec, który zwyciężył
B: Chłopiec z blizną
C: Wybraniec losu
D: Chłopiec, który przeżył
POPRAWNA: D
W: Harry jako jedyny przeżył zaklęcie uśmiercające, dlatego nazywają go „Chłopcem, który przeżył”.

P: Jak nazywa się turniej szkół magii rozgrywany w czwartym tomie?
A: Puchar Domów
B: Turniej Trójmagiczny
C: Mistrzostwa Świata
D: Turniej Czterech Żywiołów
POPRAWNA: B
W: W Turnieju Trójmagicznym rywalizują Hogwart, Beauxbatons i Durmstrang. W czwartym tomie wyjątkowo startuje czterech zawodników.

P: Co wybiera reprezentantów szkół do Turnieju Trójmagicznego?
A: Tiara Przydziału
B: Minister Magii
C: Czara Ognia
D: Losowanie dyrektorów
POPRAWNA: C
W: Czara Ognia to magiczny puchar, który wybiera reprezentanta każdej szkoły. Ktoś podstępem wrzucił do niej nazwisko Harry'ego.

P: Jak nazywa się tajna organizacja walcząca z Voldemortem, założona przez Dumbledore'a?
A: Zakon Feniksa
B: Gwardia Dumbledore'a
C: Klub Ślimaka
D: Biuro Aurorów
POPRAWNA: A
W: Zakon Feniksa założył Dumbledore do walki z Voldemortem. Jego siedziba mieści się przy Grimmauld Place 12.

P: Jak nazywa się tajna grupa uczniów, w której Harry uczy obrony przed czarną magią?
A: Zakon Feniksa
B: Huncwoci
C: Klub Pojedynków
D: Gwardia Dumbledore'a
POPRAWNA: D
W: Gwardię Dumbledore'a założyli uczniowie, gdy Umbridge zakazała praktycznej nauki obrony. Spotykali się w Pokoju Życzeń.

P: Jak nazywa się nauczycielka w różowych strojach, która w piątym tomie przejmuje władzę w Hogwarcie?
A: Sybilla Trelawney
B: Dolores Umbridge
C: Rita Skeeter
D: Bellatriks Lestrange
POPRAWNA: B
W: Dolores Umbridge, urzędniczka ministerstwa, uwielbia róż i kotki. Została Wielkim Inkwizytorem, a potem dyrektorką Hogwartu.

P: Jak ma na imię Lovegood, ekscentryczna przyjaciółka Harry'ego z Ravenclawu?
A: Lavender
B: Ginny
C: Luna
D: Cho
POPRAWNA: C
W: Luna Lovegood z Ravenclawu wierzy w niezwykłe stworzenia, a jej tata wydaje gazetę „Żongler”.

P: Który uczeń Gryffindoru jest zapominalski i ma ropuchę?
A: Neville Longbottom
B: Seamus Finnigan
C: Dean Thomas
D: Colin Creevey
POPRAWNA: A
W: Neville Longbottom jest zapominalski i ma ropuchę Teodorę. Z czasem staje się jednym z największych bohaterów.

P: Przy jakiej ulicy mieszkają Dursleyowie?
A: Pokątnej
B: Grimmauld Place
C: Spinner's End
D: Privet Drive
POPRAWNA: D
W: Dursleyowie mieszkają przy Privet Drive 4 w miejscowości Little Whinging. Dumbledore zostawił tam Harry'ego jako niemowlę.

P: Jak brzmi prawdziwe imię i nazwisko Lorda Voldemorta?
A: Gellert Grindelwald
B: Tom Riddle
C: Bartemiusz Crouch
D: Lucjusz Malfoy
POPRAWNA: B
W: Voldemort to Tom Marvolo Riddle. Z liter tego imienia ułożył anagram „Jestem Lord Voldemort”.

P: Kim jest Aragog?
A: Olbrzymim wężem
B: Smokiem
C: Olbrzymim pająkiem
D: Centaurem
POPRAWNA: C
W: Aragog to ogromny pająk, akromantula, którego Hagrid wychował od małego. Mieszka z rodziną w Zakazanym Lesie.

P: Jak nazywa się wąż Lorda Voldemorta?
A: Nagini
B: Bazyliszek
C: Kaa
D: Serpensortia
POPRAWNA: A
W: Nagini to wielka wężyca Voldemorta. Jest też jednym z jego horkruksów.

P: Co widzi Harry, kiedy patrzy w Zwierciadło Ain Eingarp?
A: Kamień Filozoficzny
B: Siebie jako kapitana drużyny
C: Parę wełnianych skarpet
D: Swoją rodzinę
POPRAWNA: D
W: Zwierciadło Ain Eingarp pokazuje najskrytsze pragnienie patrzącego. Harry, który był sierotą, zobaczył w nim swoją rodzinę.

P: W jaką grę musi zagrać Ron, aby przejść jedno z zabezpieczeń Kamienia Filozoficznego?
A: W gargulki
B: W szachy
C: W eksplodującego durnia
D: W karty
POPRAWNA: B
W: Ron rozegrał partię zaczarowanych szachów, sam stając jako figura. Poświęcił się, żeby Harry mógł iść dalej.

P: Który z synów Weasleyów jest najmłodszy?
A: Percy
B: Fred
C: Ron
D: Charlie
POPRAWNA: C
W: Ron jest najmłodszym synem Weasleyów. Najmłodszym dzieckiem jest jego siostra Ginny.

P: Gdzie pracuje Artur Weasley, tata Rona?
A: W Ministerstwie Magii
B: W banku Gringotta
C: W Hogwarcie
D: W Proroku Codziennym
POPRAWNA: A
W: Artur Weasley pracuje w Ministerstwie Magii, w Urzędzie Niewłaściwego Użycia Produktów Mugoli. Uwielbia mugolskie wynalazki.

P: Jak nazywa się złota moneta czarodziejów?
A: Knut
B: Sykl
C: Dukat
D: Galeon
POPRAWNA: D
W: Galeon to złota moneta czarodziejów. Mniejsze są srebrne sykle i brązowe knuty.


# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: Ilu zawodników liczy jedna drużyna quidditcha na boisku?
A: Siedmiu
B: Pięciu
C: Jedenastu
D: Dziewięciu
POPRAWNA: A
W: Drużyna quidditcha liczy siedmiu graczy: trzech ścigających, dwóch pałkarzy, obrońcę i szukającego.

P: Ile punktów otrzymuje drużyna, której szukający złapie znicz?
A: 50
B: 100
C: 200
D: 150
POPRAWNA: D
W: Złapanie znicza daje 150 punktów i kończy mecz. To aż tyle co 15 goli.

P: Którą piłką ścigający zdobywają gole, wrzucając ją do jednej z trzech obręczy?
A: Zniczem
B: Kaflem
C: Tłuczkiem
D: Gargulkiem
POPRAWNA: B
W: Ścigający podają sobie kafel i wrzucają go do jednej z trzech obręczy rywali. Każdy gol to 10 punktów.

P: Kim widzi siebie Ron w Zwierciadle Ain Eingarp?
A: Ministrem Magii
B: Najbogatszym czarodziejem świata
C: Prefektem naczelnym i kapitanem drużyny quidditcha
D: Aurorem, który pokonał Voldemorta
POPRAWNA: C
W: Ron, młodszy brat wielu zdolnych braci, zobaczył w lustrze siebie jako prefekta naczelnego i kapitana drużyny quidditcha. Pragnął się wyróżnić.

P: Jak kończy się formuła ujawniająca Mapę Huncwotów: „Przysięgam uroczyście, że…”?
A: …knuję coś niedobrego
B: …będę przestrzegać regulaminu
C: …nikomu nie zdradzę tajemnicy
D: …jestem prawdziwym Huncwotem
POPRAWNA: A
W: Formuła brzmi: „Przysięgam uroczyście, że knuję coś niedobrego”. Mapę Huncwotów stworzyli Lunatyk, Glizdogon, Łapa i Rogacz.

P: Który z Huncwotów nosił przydomek Glizdogon?
A: Syriusz Black
B: James Potter
C: Remus Lupin
D: Peter Pettigrew
POPRAWNA: D
W: Glizdogonem był Peter Pettigrew, który zmieniał się w szczura. Inne przydomki to Lunatyk (Lupin), Łapa (Syriusz) i Rogacz (James).

P: W jakie zwierzę zmienia się Syriusz Black jako animag?
A: W jelenia
B: W dużego czarnego psa
C: W wilka
D: W kruka
POPRAWNA: B
W: Syriusz zmienia się w dużego czarnego psa i stąd jego przydomek Łapa. W tej postaci uciekł z Azkabanu.

P: Jaką postać przybiera patronus Harry'ego?
A: Łani
B: Feniksa
C: Jelenia
D: Lwa
POPRAWNA: C
W: Patronus Harry'ego to jeleń, tak jak animagiczna postać jego ojca, Rogacza.

P: Jaką postać przybiera patronus Hermiony?
A: Wydry
B: Kota
C: Łabędzia
D: Zająca
POPRAWNA: A
W: Patronus Hermiony przybiera postać wydry. Patronus odzwierciedla charakter czarodzieja.

P: Jaki potwór ukrywa się w Komnacie Tajemnic?
A: Akromantula
B: Smok
C: Mantykora
D: Bazyliszek
POPRAWNA: D
W: W Komnacie Tajemnic ukrywa się bazyliszek, wielki wąż, którego spojrzenie zabija. Uczniowie widzieli go tylko w odbiciu, więc zostali jedynie spetryfikowani.

P: Czym Harry zabija bazyliszka w Komnacie Tajemnic?
A: Zaklęciem Avada Kedavra
B: Mieczem Godryka Gryffindora
C: Kłem feniksa
D: Zatrutym sztyletem
POPRAWNA: B
W: Harry wyciągnął miecz Godryka Gryffindora z Tiary Przydziału, którą przyniósł mu feniks Fawkes. Miecz pojawia się dla prawdziwego Gryfona.

P: Kto, opętany przez pamiętnik Toma Riddle'a, otwiera Komnatę Tajemnic w drugim tomie?
A: Neville Longbottom
B: Draco Malfoy
C: Ginny Weasley
D: Rubeus Hagrid
POPRAWNA: C
W: Ginny Weasley pisała w pamiętniku Toma Riddle'a, który przejął nad nią kontrolę. To ona nieświadomie otwierała Komnatę.

P: Z jakim smokiem walczy Harry w pierwszym zadaniu Turnieju Trójmagicznego?
A: Z rogogonem węgierskim
B: Z chińskim ogniomiotem
C: Z walijskim zielonym
D: Ze szwedzkim krótkopyskim
POPRAWNA: A
W: Harry'emu przypadł rogogon węgierski, najgroźniejszy ze smoków. Przywołał swoją miotłę i zdobył złote jajo.

P: Dzięki czemu Harry może oddychać pod wodą podczas drugiego zadania turnieju?
A: Dzięki eliksirowi wielosokowemu
B: Dzięki zaklęciu bąblogłowy
C: Dzięki korzeniowi mandragory
D: Dzięki skrzelozielu
POPRAWNA: D
W: Skrzeloziele to roślina, po której zjedzeniu wyrastają skrzela i błony między palcami. Dzięki niej Harry mógł przez godzinę pływać pod wodą.

P: Kogo Harry musi uratować z dna jeziora w drugim zadaniu turnieju?
A: Hermionę
B: Rona
C: Ginny
D: Cho Chang
POPRAWNA: B
W: Na dnie jeziora czekało „to, czego najbardziej zawodnikowi brakuje”. Dla Harry'ego był to Ron.

P: Z kim Hermiona idzie na Bal Bożonarodzeniowy?
A: Z Ronem
B: Z Cedrikiem Diggorym
C: Z Wiktorem Krumem
D: Z Neville'em
POPRAWNA: C
W: Hermiona poszła na bal z Wiktorem Krumem, gwiazdą quidditcha z Durmstrangu. Ron był o to bardzo zazdrosny.

P: Kto przez cały czwarty rok podszywa się pod Alastora „Szalonookiego” Moody'ego?
A: Barty Crouch junior
B: Peter Pettigrew
C: Igor Karkarow
D: Ludo Bagman
POPRAWNA: A
W: Barty Crouch junior podszywał się pod Moody'ego, regularnie pijąc eliksir wielosokowy. Prawdziwy Moody był uwięziony w kufrze.

P: Jak nazywa się eliksir, który pozwala przybrać wygląd innej osoby?
A: Felix Felicis
B: Veritaserum
C: Amortencja
D: Eliksir wielosokowy
POPRAWNA: D
W: Eliksir wielosokowy pozwala na godzinę przybrać wygląd innej osoby. Dodaje się do niego jej włos.

P: Kim okazuje się tajemniczy Książę Półkrwi?
A: Tomem Riddle'em
B: Severusem Snape'em
C: Syriuszem Blackiem
D: Horacym Slughornem
POPRAWNA: B
W: Książę Półkrwi to Snape, a przydomek ułożył od nazwiska matki, Eileen Prince. Jego ojciec był mugolem.

P: Jak nazywa się eliksir, który przynosi szczęście w każdym przedsięwzięciu?
A: Amortencja
B: Wywar Żywej Śmierci
C: Felix Felicis
D: Veritaserum
POPRAWNA: C
W: Felix Felicis, czyli płynne szczęście, sprawia, że wszystko się udaje. Harry wygrał fiolkę na pierwszej lekcji u Slughorna.

P: Kto uczy eliksirów w szóstym tomie?
A: Horacy Slughorn
B: Severus Snape
C: Remus Lupin
D: Pomona Sprout
POPRAWNA: A
W: Horacy Slughorn wrócił do Hogwartu w szóstym tomie i przejął eliksiry. Snape objął wtedy obronę przed czarną magią.

P: Czym Harry ratuje życie otrutego Rona w gabinecie Slughorna?
A: Łzą feniksa
B: Eliksirem wielosokowym
C: Zaklęciem Episkey
D: Bezoarem
POPRAWNA: D
W: Bezoar to kamień z żołądka kozy, który chroni przed większością trucizn. Harry wyczytał o nim w podręczniku Księcia Półkrwi.

P: Ile horkruksów Voldemort stworzył celowo?
A: Siedem
B: Sześć
C: Pięć
D: Trzy
POPRAWNA: B
W: Voldemort celowo stworzył sześć horkruksów, by rozbić duszę na siedem części. Siódmym, przypadkowym, okazał się sam Harry.

P: Kto ukrywał się pod inicjałami R.A.B. na liściku w fałszywym medalionie?
A: Rabastan Lestrange
B: Rubeus Hagrid
C: Regulus Arcturus Black
D: Ronald Bilius Weasley
POPRAWNA: C
W: R.A.B. to Regulus Arcturus Black, młodszy brat Syriusza. Był śmierciożercą, ale odwrócił się od Voldemorta i ukradł jego medalion.

P: Kto zdradza Umbridge spotkania Gwardii Dumbledore'a?
A: Marietta Edgecombe
B: Cho Chang
C: Zachariasz Smith
D: Lavender Brown
POPRAWNA: A
W: Spotkania Gwardii zdradziła Marietta Edgecombe, przyjaciółka Cho Chang. Hermiona zaczarowała listę, więc na twarzy zdrajczyni pojawiły się pryszcze układające się w napis.

P: Co Harry musiał pisać na szlabanie u Umbridge specjalnym piórem, które wycinało słowa na jego dłoni?
A: Że nie będzie się spóźniał
B: Że będzie szanował nauczycieli
C: Że nie będzie walczył na korytarzach
D: Że nie wolno mu opowiadać kłamstw
POPRAWNA: D
W: Harry musiał pisać, że nie wolno mu opowiadać kłamstw. Krwawe pióro Umbridge zostawiało te słowa wycięte na jego dłoni.

P: Pod jakim adresem znajduje się dom rodziny Blacków, siedziba Zakonu Feniksa?
A: Privet Drive 4
B: Grimmauld Place 12
C: Ulica Pokątna 93
D: Spinner's End 7
POPRAWNA: B
W: Dom rodu Blacków stoi przy Grimmauld Place 12 w Londynie. Jest ukryty zaklęciem Fideliusa.

P: Jak nazywa się stary skrzat domowy rodu Blacków?
A: Zgredek
B: Mrużka
C: Stworek
D: Gryfek
POPRAWNA: C
W: Stworek to stary, zrzędliwy skrzat Blacków. Po śmierci Syriusza zaczął służyć Harry'emu i z czasem go polubił.

P: Kto zabija Syriusza Blacka w Departamencie Tajemnic?
A: Bellatriks Lestrange
B: Lucjusz Malfoy
C: Lord Voldemort
D: Peter Pettigrew
POPRAWNA: A
W: Bellatriks Lestrange, kuzynka Syriusza, trafiła go zaklęciem, a on wpadł za zasłonę w kamiennym łuku. Zniknął za nią na zawsze.

P: Który z tych przedmiotów NIE jest jednym z Insygniów Śmierci?
A: Czarna Różdżka
B: Kamień Wskrzeszenia
C: Peleryna-niewidka
D: Zmieniacz czasu
POPRAWNA: D
W: Insygnia Śmierci to Czarna Różdżka, Kamień Wskrzeszenia i Peleryna-niewidka. Zmieniacz czasu do nich nie należy.

P: Gdzie Harry pochował Zgredka?
A: Na błoniach Hogwartu
B: W ogrodzie Muszelki
C: W Dolinie Godryka
D: Obok Nory
POPRAWNA: B
W: Zgredek zginął, ratując przyjaciół z dworu Malfoyów. Harry pochował go łopatą, bez magii, w ogrodzie Muszelki, domu Billa i Fleur.

P: Kto zabija węża Nagini podczas bitwy o Hogwart?
A: Harry Potter
B: Ron Weasley
C: Neville Longbottom
D: Hermiona Granger
POPRAWNA: C
W: Neville wyciągnął z Tiary Przydziału miecz Gryffindora i ściął Nagini. Zniszczył w ten sposób ostatni horkruks.

P: Kto pokonuje Bellatriks Lestrange w bitwie o Hogwart?
A: Molly Weasley
B: Minerwa McGonagall
C: Ginny Weasley
D: Nimfadora Tonks
POPRAWNA: A
W: Molly Weasley pokonała Bellatriks w pojedynku, broniąc swojej córki Ginny.

P: Jaką postać przybiera patronus Severusa Snape'a?
A: Węża
B: Kruka
C: Nietoperza
D: Łani
POPRAWNA: D
W: Patronus Snape'a to łania, taki sam jak patronus Lily Potter. Snape kochał ją przez całe życie.

P: W jaki sposób Harry, Ron i Hermiona uciekają z banku Gringotta?
A: Przez kominek
B: Na grzbiecie smoka
C: Świstoklikiem
D: Na miotłach
POPRAWNA: B
W: Ukradli z banku czaszę Helgi Hufflepuff, a potem uciekli na grzbiecie smoka pilnującego skrytek.

P: Jak ma na imię młodszy syn Harry'ego i Ginny?
A: James Syriusz
B: Teddy Remus
C: Albus Severus
D: Artur Rubeus
POPRAWNA: C
W: Dzieci Harry'ego i Ginny to James Syriusz, Albus Severus i Lily Luna. Albus dostał imiona po dwóch dyrektorach Hogwartu.

P: Jak nazywa się czarodziej, który potrafi rozmawiać z wężami?
A: Wężousty
B: Animag
C: Metamorfomag
D: Legilimenta
POPRAWNA: A
W: Wężousty rozmawia z wężami w języku wężomowy. Harry umiał to, bo w jego bliźnie był kawałek duszy Voldemorta.

P: Dzięki czemu Hermiona w trzecim tomie chodzi na kilka zajęć odbywających się w tym samym czasie?
A: Dzięki eliksirowi wielosokowemu
B: Dzięki pelerynie-niewidce
C: Dzięki specjalnemu pozwoleniu McGonagall
D: Dzięki zmieniaczowi czasu
POPRAWNA: D
W: Hermiona dostała zmieniacz czasu od McGonagall. Cofała się nim w czasie, żeby chodzić na wszystkie zajęcia.

P: W kogo zmienia się bogin, gdy staje przed nim Neville?
A: W Bellatriks Lestrange
B: W profesora Snape'a
C: W ogromnego pająka
D: W dementora
POPRAWNA: B
W: Bogin zmienia się w to, czego najbardziej się boimy. Neville bał się Snape'a i ubrał go w wyobraźni w strój swojej babci.

P: Do której szkoły magii uczęszcza Wiktor Krum?
A: Do Beauxbatons
B: Do Hogwartu
C: Do Durmstrangu
D: Do Salem
POPRAWNA: C
W: Wiktor Krum uczy się w Durmstrangu, szkole słynącej z surowości i czarnej magii. Fleur Delacour pochodzi z Beauxbatons.

P: Jak brzmi w polskim przekładzie zaklęcie oszałamiające, w oryginale „Stupefy”?
A: Drętwota
B: Zamroź
C: Ogłuszacz
D: Paraliż
POPRAWNA: A
W: Stupefy w polskim przekładzie to „Drętwota”. Zaklęcie oszałamia i obezwładnia przeciwnika.

P: Który centaur zostaje nauczycielem wróżbiarstwa w piątym tomie?
A: Zakała
B: Ronan
C: Magorian
D: Firenzo
POPRAWNA: D
W: Firenzo to centaur, którego Dumbledore zatrudnił jako nauczyciela wróżbiarstwa. Za to inne centaury wygnały go z lasu.

P: Jakie stworzenia ciągną powozy wiozące uczniów ze stacji do Hogwartu?
A: Hipogryfy
B: Testrale
C: Abraksany
D: Jednorożce
POPRAWNA: B
W: Testrale to skrzydlate, szkieletowate konie. Widzą je tylko ci, którzy widzieli czyjąś śmierć, i dlatego Harry zobaczył je dopiero w piątym tomie.

P: W jakie zwierzę zmienia się dziennikarka Rita Skeeter jako nielegalny animag?
A: W muchę
B: W pająka
C: W żuka
D: W ćmę
POPRAWNA: C
W: Rita Skeeter jako żuk podsłuchiwała ludzi. Hermiona odkryła to i trzymała ją w słoiku.

P: Jak nazywa się tajemnicza komnata, która pojawia się, gdy ktoś naprawdę jej potrzebuje?
A: Pokój Życzeń
B: Komnata Tajemnic
C: Sala Przepowiedni
D: Gabinet Luster
POPRAWNA: A
W: Pokój Życzeń na siódmym piętrze pojawia się, gdy ktoś trzy razy przejdzie obok, myśląc o tym, czego potrzebuje. Zmienia się według potrzeb.

P: Kto jest ministrem magii w pierwszych pięciu tomach?
A: Rufus Scrimgeour
B: Barty Crouch senior
C: Pius Thicknesse
D: Korneliusz Knot
POPRAWNA: D
W: Korneliusz Knot jest ministrem magii w pierwszych pięciu tomach. Długo nie chciał uwierzyć, że Voldemort wrócił.

P: Jaki zawód wykonują rodzice Hermiony?
A: Są nauczycielami
B: Są dentystami
C: Są lekarzami
D: Są prawnikami
POPRAWNA: B
W: Rodzice Hermiony to mugole, którzy pracują jako dentyści. Przez to Hermiona dobrze zna świat mugoli i często tłumaczy go przyjaciołom.

P: Kim była matka Hagrida?
A: Wilą
B: Goblinką
C: Olbrzymką
D: Czarownicą czystej krwi
POPRAWNA: C
W: Matką Hagrida była olbrzymka Fridwulfa. Dlatego Hagrid jest tak wielki i odporny na zaklęcia.

P: Jak nazywa się grupa ulubionych uczniów zapraszanych przez profesora Slughorna?
A: Klub Ślimaka
B: Koło Eliksirów
C: Kółko Wybrańców
D: Bractwo Kociołka
POPRAWNA: A
W: Klub Ślimaka to grupa ulubieńców Slughorna, czyli uczniów zdolnych, sławnych lub z dobrymi koneksjami. Slughorn liczył, że później mu się odwdzięczą.

P: Kto był Strażnikiem Tajemnicy Potterów i zdradził ich Voldemortowi?
A: Syriusz Black
B: Remus Lupin
C: Severus Snape
D: Peter Pettigrew
POPRAWNA: D
W: Potterowie ukryli się zaklęciem Fideliusa, a Strażnikiem Tajemnicy był Peter Pettigrew. Zdradził ich, a winę zrzucono na Syriusza.


# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: Które z tych imion NIE należy do pełnego imienia Dumbledore'a (Albus … Dumbledore)?
A: Percival
B: Wulfric
C: Marvolo
D: Brian
POPRAWNA: C
W: Pełne imię Dumbledore'a to Albus Percival Wulfric Brian Dumbledore. Marvolo to drugie imię Voldemorta, Toma Marvolo Riddle'a.

P: W której skrytce banku Gringotta przechowywano Kamień Filozoficzny, zanim Hagrid go zabrał?
A: 713
B: 687
C: 394
D: 512
POPRAWNA: A
W: Hagrid zabrał paczuszkę z Kamieniem ze skrytki 713 tego samego dnia, gdy był z Harrym w banku. Wkrótce potem ktoś próbował się do niej włamać.

P: Ile lat skończył Nicolas Flamel według pierwszego tomu?
A: 500
B: 606
C: 777
D: 665
POPRAWNA: D
W: Nicolas Flamel, twórca Kamienia Filozoficznego, skończył 665 lat. Jego żona Perenella miała 658.

P: Ile schodów (klatek schodowych) jest w Hogwarcie według pierwszego tomu?
A: 98
B: 142
C: 214
D: 365
POPRAWNA: B
W: Hogwart ma 142 klatki schodowe. Niektóre schody zmieniają kierunek, a w innych zapadają się stopnie.

P: Z jakiego drewna wykonana jest różdżka Harry'ego?
A: Z cisu
B: Z dębu
C: Z ostrokrzewu
D: Z wierzby
POPRAWNA: C
W: Różdżka Harry'ego ma 11 cali, jest z ostrokrzewu, a w rdzeniu ma pióro feniksa Fawkesa, tak jak różdżka Voldemorta.

P: Ile prezentów urodzinowych naliczył Dudley na początku pierwszego tomu, narzekając, że to za mało?
A: 36
B: 24
C: 42
D: 50
POPRAWNA: A
W: Dudley dostał 36 prezentów, o jeden mniej niż rok wcześniej. Dlatego zrobił awanturę.

P: Którą rocznicę śmierci obchodzi Prawie Bezgłowy Nick na przyjęciu w drugim tomie?
A: Setną
B: Trzechsetną
C: Czterechsetną
D: Pięćsetną
POPRAWNA: D
W: Prawie Bezgłowy Nick obchodzi pięćsetną rocznicę śmierci. Zmarł w Noc Duchów (31 października) 1492 roku.

P: Która ocena z egzaminów SUM jest najniższa?
A: Nędzny
B: Troll
C: Okropny
D: Zadowalający
POPRAWNA: B
W: Najniższa ocena z SUM-ów to Troll. Kolejne to Okropny i Nędzny, a zdane: Zadowalający, Powyżej Oczekiwań i Wybitny.

P: Jak brzmi rozwinięcie skrótu OWTM, czyli egzaminów zdawanych na siódmym roku?
A: Ostateczne Wielkie Testy Magiczne
B: Ogólnoszkolne Wymagające Testy Magii
C: Okropnie Wyczerpujące Testy Magiczne
D: Oficjalne Wyniki Testów Magicznych
POPRAWNA: C
W: OWTM to Okropnie Wyczerpujące Testy Magiczne, zdawane na siódmym roku. SUM-y zdaje się na piątym.

P: Jak miała na imię i nazwisko matka Toma Riddle'a?
A: Merope Gaunt
B: Hepzibah Smith
C: Eileen Prince
D: Bathilda Bagshot
POPRAWNA: A
W: Merope Gaunt, potomkini Salazara Slytherina, była matką Voldemorta. Zmarła wkrótce po porodzie w sierocińcu.

P: Jakie nazwisko panieńskie nosiła matka Severusa Snape'a?
A: Gaunt
B: Black
C: Lestrange
D: Prince
POPRAWNA: D
W: Matka Snape'a to Eileen Prince. Od jej nazwiska wziął się przydomek Książę Półkrwi.

P: W jakiej miejscowości leży cmentarz, na którym Voldemort odzyskuje ciało w czwartym tomie?
A: Dolina Godryka
B: Little Hangleton
C: Little Whinging
D: Ottery St Catchpole
POPRAWNA: B
W: Cmentarz leży w Little Hangleton, wsi, w której mieszkała mugolska rodzina Riddle'ów, czyli ojciec Voldemorta.

P: Czego NIE użyto w rytuale odrodzenia Voldemorta na cmentarzu?
A: Kości ojca
B: Ciała sługi
C: Łzy feniksa
D: Krwi wroga
POPRAWNA: C
W: W rytuale użyto kości ojca, ciała sługi (ręki Glizdogona) i krwi wroga, czyli Harry'ego. Łzy feniksa nie były potrzebne.

P: Z jakiego drewna wykonana jest różdżka Draco Malfoya, którą Harry zdobywa w siódmym tomie?
A: Z głogu
B: Z cisu
C: Z grabu
D: Z orzecha
POPRAWNA: A
W: Różdżka Draco jest z głogu i ma włos jednorożca. Ponieważ Harry ją zdobył, przeszła na niego też wierność Czarnej Różdżki.

P: Co znajduje się w rdzeniu różdżki Fleur Delacour?
A: Pióro feniksa
B: Włos jednorożca
C: Włókno ze smoczego serca
D: Włos wili
POPRAWNA: D
W: Rdzeniem różdżki Fleur jest włos wili, jej babci. Wile to piękne istoty o magicznym uroku.

P: Który z trzech braci Peverellów otrzymał od Śmierci pelerynę-niewidkę?
A: Antioch
B: Ignotus
C: Cadmus
D: Marvolo
POPRAWNA: B
W: Według „Opowieści o trzech braciach” najmłodszy, Ignotus Peverell, poprosił Śmierć o pelerynę-niewidkę. Był przodkiem Harry'ego.

P: Który przedmiot Dumbledore zapisał w testamencie Ronowi?
A: Znicz z pierwszego meczu Harry'ego
B: Egzemplarz „Baśni barda Beedle'a”
C: Wygaszacz
D: Miecz Gryffindora
POPRAWNA: C
W: Wygaszacz gasi i zapala światła, a później pomógł Ronowi wrócić do przyjaciół. Hermiona dostała „Baśnie barda Beedle'a”, a Harry pierwszego złapanego znicza.

P: Kto w książce daje Harry'emu skrzeloziele przed drugim zadaniem turnieju?
A: Zgredek
B: Neville Longbottom
C: Szalonooki Moody
D: Hermiona Granger
POPRAWNA: A
W: W książce skrzeloziele przyniósł Harry'emu Zgredek, który podsłuchał nauczycieli. W filmie zrobił to Neville.

P: Jak brzmi pełne nazwisko Prawie Bezgłowego Nicka?
A: Sir Cadogan of Gryffindor
B: Sir Patrick Delaney-Podmore
C: Sir Godryk de Gryffindor
D: Sir Nicholas de Mimsy-Porpington
POPRAWNA: D
W: Prawie Bezgłowy Nick to Sir Nicholas de Mimsy-Porpington, duch Gryffindoru. Kat źle wykonał egzekucję i głowa wisi mu na skrawku skóry.

P: W którym roku Dumbledore pokonał czarnoksiężnika Grindelwalda (według karty z czekoladowej żaby)?
A: 1938
B: 1945
C: 1956
D: 1981
POPRAWNA: B
W: Według karty z czekoladowej żaby Dumbledore pokonał Grindelwalda w 1945 roku, w tym samym roku, w którym skończyła się II wojna światowa.

P: Co znaleziono po rzekomej śmierci Petera Pettigrew z ręki Syriusza Blacka?
A: Jego różdżkę
B: Jego szatę
C: Tylko jego palec
D: Srebrną rękę
POPRAWNA: C
W: Pettigrew uciął sobie palec, wywołał wybuch i uciekł jako szczur. Wszyscy myśleli, że zginął, a winę przypisano Syriuszowi.

P: Pod postacią którego pracownika ministerstwa Harry wchodzi do Ministerstwa Magii w siódmym tomie?
A: Alberta Runcorna
B: Rega Cattermole'a
C: Mafaldy Hopkirk
D: Dirka Cresswella
POPRAWNA: A
W: Harry wypił eliksir wielosokowy z włosem Alberta Runcorna, wysokiego urzędnika ministerstwa. Ron i Hermiona też przybrali postacie pracowników.

P: Ile sykli jest w jednym galeonie?
A: 29
B: 12
C: 100
D: 17
POPRAWNA: D
W: Galeon to 17 srebrnych sykli, a sykl to 29 brązowych knutów.

P: Jakie jest hasło do pokoju wspólnego Gryffindoru na samym początku pierwszego tomu?
A: Świński ryj
B: Caput Draconis
C: Fortuna Major
D: Smocze łajno
POPRAWNA: B
W: Na początku pierwszego tomu hasło brzmi „Caput Draconis”, po łacinie „głowa smoka”. Pilnuje go portret Grubej Damy.

P: Jak brzmi łacińska dewiza Hogwartu?
A: Tempus fugit, magia manet
B: Per aspera ad astra
C: Draco dormiens nunquam titillandus
D: Scientia potentia est
POPRAWNA: C
W: Dewiza Hogwartu znaczy „Nie łaskocz śpiącego smoka”. To żartobliwa rada, by nie budzić niebezpieczeństwa.

TEMAT: Harry Potter – filmy (wersja polska)
MUZYKA: magia

# Pytania o to, co dzieje się w ośmiu filmach o Harrym Potterze: sceny, postacie,
# zaklęcia i stworzenia, z nazwami z polskiej wersji filmów. Bez pytań o aktorów.

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Jaki kolor ma lokomotywa Ekspresu Hogwart w filmach?
A: Czarny
B: Zielony
C: Czerwony
D: Niebieski
POPRAWNA: C
W: Ekspres Hogwart to czerwona lokomotywa parowa z czerwonymi wagonami. Na planie grała ją prawdziwa, odrestaurowana lokomotywa.

P: Z jakim zwierzęciem rozmawia Harry w zoo na początku pierwszego filmu?
A: Z gorylem
B: Z sową
C: Z lwem
D: Z wężem
POPRAWNA: D
W: W zoo Harry rozmawia z wielkim wężem. To pierwszy znak, że zna mowę węży, choć jeszcze o tym nie wie.

P: Kto zostaje uwięziony w terrarium węża w zoo, gdy znika szyba?
A: Wuj Vernon
B: Dudley
C: Ciotka Petunia
D: Piers, kolega Dudleya
POPRAWNA: B
W: Szyba znika, gdy Dudley opiera się o terrarium. Dudley wpada do wody, wąż ucieka, a szyba pojawia się z powrotem i zamyka go w środku.

P: Którędy w pierwszym filmie wpadają do domu Dursleyów setki listów z Hogwartu?
A: Przez kominek
B: Przez komin w dachu
C: Przez okno w piwnicy
D: Przez skrzynkę na mleko
POPRAWNA: A
W: Wuj Vernon zabija deskami skrzynkę na listy. Wtedy listy z Hogwartu wlatują przez kominek i zasypują cały salon.

P: Kto wyważa drzwi chatki na skale i mówi Harry'emu: „Jesteś czarodziejem”?
A: Syriusz Black
B: Profesor McGonagall
C: Profesor Dumbledore
D: Hagrid
POPRAWNA: D
W: Hagrid odnajduje Harry'ego w chatce na skale, w której ukrył się wuj Vernon. Wyjawia mu, że jest czarodziejem i zaprasza go do Hogwartu.

P: Co wyrasta Dudleyowi po zaklęciu Hagrida w chatce na skale?
A: Ośle uszy
B: Świński ogonek
C: Rogi
D: Kocie wąsy
POPRAWNA: B
W: Dudley zjada urodzinowy tort Harry'ego, a zdenerwowany Hagrid wyczarowuje mu świński ogonek. Dudley ucieka z krzykiem, trzymając się za spodnie.

P: Jak Harry dostaje się na peron dziewięć i trzy czwarte?
A: Wsiada do windy w dworcowej kawiarni
B: Teleportuje się z Hagridem
C: Przebiega przez ścianę między peronami 9 i 10
D: Stuka różdżką w automat z biletami
POPRAWNA: C
W: Pani Weasley tłumaczy Harry'emu, żeby śmiało przebiegł przez barierkę między peronami 9 i 10. Za ścianą czeka Ekspres Hogwart.

P: Co ucieka Harry'emu przez okno pociągu, gdy otwiera słodycze kupione w Ekspresie Hogwart?
A: Czekoladowa Żaba
B: Fasolka Wszystkich Smaków
C: Lukrecjowa różdżka
D: Kociołkowy biszkopt
POPRAWNA: A
W: Czekoladowa Żaba wyskakuje z pudełka i odskakuje przez okno pociągu. Harry'emu zostaje karta z Dumbledore'em.

P: Czym pierwszoroczni po raz pierwszy przypływają do zamku Hogwart?
A: Statkiem
B: Łódkami przez jezioro
C: Promem
D: Tratwą
POPRAWNA: B
W: Pierwszoroczni płyną z Hagridem łódkami przez jezioro. Wtedy po raz pierwszy widzą oświetlony zamek.

P: O co prosi Harry Tiarę Przydziału podczas ceremonii?
A: Żeby nie trafił do Slytherinu
B: Żeby trafił do tego samego domu co Malfoy
C: Żeby trafił do Ravenclawu
D: Żeby mógł wrócić do domu
POPRAWNA: A
W: Harry powtarza w myślach: „Byle nie Slytherin”. Tiara słucha i przydziela go do Gryffindoru.

P: Kto poprawia Rona, mówiąc: „To jest Levi-o-sa, a nie Levio-sa”?
A: Harry
B: Profesor Flitwick
C: Hermiona
D: Neville
POPRAWNA: C
W: Na lekcji zaklęć Hermiona poprawia wymowę Rona i sama unosi piórko. Ron obraża się, mówiąc, że nikt jej nie lubi.

P: Z jakim potworem walczą Harry i Ron w łazience w noc Halloween w pierwszym filmie?
A: Z bazyliszkiem
B: Z akromantulą
C: Z wilkołakiem
D: Z trollem
POPRAWNA: D
W: Do szkoły wdziera się górski troll i trafia do łazienki, w której jest Hermiona. Harry i Ron ją ratują i od tamtej chwili cała trójka się przyjaźni.

P: Co Malfoy zabiera Neville'owi na pierwszej lekcji latania?
A: Ropuchę
B: Różdżkę
C: Przypominajkę
D: Pamiętnik
POPRAWNA: C
W: Malfoy zabiera Przypominajkę, szklaną kulkę od babci Neville'a. Harry goni go na miotle i łapie kulkę w locie, a McGonagall widzi jego talent.

P: W jaki sposób Harry łapie znicz w swoim pierwszym meczu quidditcha w filmie?
A: Ręką w rękawicy
B: Ustami – prawie go połyka
C: W siatkę
D: Różdżką
POPRAWNA: B
W: Harry spada z miotły i prawie połyka znicz. Wyjmuje go z ust i Gryffindor wygrywa mecz.

P: Czym Hagrid przywozi małego Harry'ego na Privet Drive na samym początku pierwszego filmu?
A: Latającym motocyklem
B: Latającym samochodem
C: Na hipogryfie
D: Błędnym Rycerzem
POPRAWNA: A
W: Hagrid przylatuje motocyklem, który pożyczył od Syriusza Blacka. Dumbledore i McGonagall zostawiają niemowlę pod drzwiami Dursleyów.

P: Który dom zdobywa Puchar Domów na końcu pierwszego filmu?
A: Slytherin
B: Ravenclaw
C: Hufflepuff
D: Gryffindor
POPRAWNA: D
W: Dumbledore przyznaje w ostatniej chwili dodatkowe punkty Harry'emu, Ronowi, Hermionie i Neville'owi. Dzięki temu Gryffindor wyprzedza Slytherin.

P: Jakie barwy ma dom Gryffindor?
A: Czerwono-złote
B: Żółto-czarne
C: Zielono-srebrne
D: Niebiesko-białe
POPRAWNA: A
W: Gryfoni noszą szaliki i krawaty w kolorach czerwieni i złota. Te barwy pasują do lwa, symbolu odwagi.

P: Jakie barwy ma dom Slytherin?
A: Żółto-czarne
B: Czerwono-złote
C: Zielono-srebrne
D: Fioletowo-czarne
POPRAWNA: C
W: Ślizgoni noszą barwy zieleni i srebra. Ich symbolem jest wąż.

P: W którym filmie po raz pierwszy pojawia się skrzat Zgredek?
A: W Kamieniu Filozoficznym
B: W Insygniach Śmierci: część I
C: W Czarze Ognia
D: W Komnacie Tajemnic
POPRAWNA: D
W: Zgredek pojawia się w pokoju Harry'ego na początku „Komnaty Tajemnic”. Ostrzega go przed powrotem do szkoły.

P: Jak nazywa się krzyczący czerwony list, który Ron dostaje od mamy w Wielkiej Sali?
A: Krzykacz
B: Wyjec
C: Grzmot
D: Ryczek
POPRAWNA: B
W: Wyjec to list, który sam wykrzykuje swoją treść. Pani Weasley krzyczy w nim na Rona za zabranie latającego samochodu.

P: Co dzieje się z Ronem, gdy jego złamana różdżka odbija zaklęcie wymierzone w Malfoya?
A: Rosną mu długie włosy
B: Zamienia się w szczura
C: Zasypia na trzy dni
D: Zaczyna wymiotować ślimakami
POPRAWNA: D
W: Różdżka Rona jest sklejona taśmą po wypadku samochodu. Zaklęcie trafia więc w niego, a nie w Malfoya, i Ron wymiotuje ślimakami.

P: Czego najbardziej boi się Ron Weasley?
A: Węży
B: Pająków
C: Ciemności
D: Wysokości
POPRAWNA: B
W: Ron panicznie boi się pająków. W „Komnacie Tajemnic” musi iść z Harrym za pająkami do Zakazanego Lasu.

P: Co profesor Lockhart przez przypadek robi z ręką Harry'ego po meczu quidditcha?
A: Zamienia ją w łapę
B: Pokrywa ją piórami
C: Usuwa z niej wszystkie kości
D: Wydłuża ją dwa razy
POPRAWNA: C
W: Lockhart chce wyleczyć złamaną rękę, ale zamiast tego usuwa z niej wszystkie kości. Pani Pomfrey musi je odbudować eliksirem Szkiele-Wzro.

P: Jakie krzyczące rośliny przesadzają uczniowie w nausznikach w drugim filmie?
A: Mandragory
B: Diabelskie sidła
C: Jadowite tentakule
D: Bulwy czyrakobulwy
POPRAWNA: A
W: Krzyk mandragory może ogłuszyć, dlatego uczniowie noszą nauszniki. Z dojrzałych mandragor przyrządza się eliksir dla spetryfikowanych.

P: W kogo zmieniają się Harry i Ron po wypiciu eliksiru wielosokowego w drugim filmie?
A: W Freda i George'a
B: W Lockharta i Filcha
C: W Percy'ego i Olivera
D: W Crabbe'a i Goyle'a
POPRAWNA: D
W: Harry i Ron zmieniają się w Crabbe'a i Goyle'a. Chcą wypytać Malfoya o dziedzica Slytherina.

P: Co ratuje Harry'ego i Rona przed pająkami w Zakazanym Lesie w drugim filmie?
A: Hardodziob
B: Latający samochód Weasleyów
C: Fawkes
D: Hagrid na motocyklu
POPRAWNA: B
W: Samochód, który zdziczał w Zakazanym Lesie, nagle przyjeżdża i zabiera chłopców spośród pająków Aragoga.

P: Jaki przedmiot Harry znajduje zalany wodą w łazience Jęczącej Marty?
A: Pamiętnik Toma Riddle'a
B: Mapę Huncwotów
C: Różdżkę Ginny
D: Złote jajo
POPRAWNA: A
W: Harry znajduje czarny pamiętnik Toma Riddle'a. Pamiętnik pokazuje mu wspomnienie sprzed 50 lat.

P: Kogo z przyjaciół Harry'ego bazyliszek petryfikuje w drugim filmie?
A: Rona
B: Neville'a
C: Hermionę
D: Lunę
POPRAWNA: C
W: Hermiona zostaje spetryfikowana. W dłoni ściska kartkę o bazyliszku i dzięki niej Harry i Ron rozwiązują zagadkę.

P: Co Harry przez przypadek robi ciotce Marge na początku trzeciego filmu?
A: Sprawia, że znika
B: Zamienia ją w psa
C: Zamyka ją w szafie
D: Nadmuchuje ją jak balon
POPRAWNA: D
W: Ciotka Marge obraża rodziców Harry'ego, a jego złość wywołuje magię. Ciotka nadyma się jak balon i odlatuje nad domami.

P: Jak nazywa się fioletowy piętrowy autobus dla czarodziejów w potrzebie?
A: Błędny Rycerz
B: Nocny Lotnik
C: Szalony Kierowca
D: Ekspres Pokątny
POPRAWNA: A
W: Błędny Rycerz zabiera zagubionych czarodziejów i pędzi przez Londyn, a samochody i latarnie same mu ustępują.

P: Co robi Hermiona Malfoyowi w trzecim filmie, gdy ten szydzi z Hardodzioba?
A: Zamienia go w ropuchę
B: Uderza go pięścią w twarz
C: Wylewa na niego eliksir
D: Zgłasza go do dyrektora
POPRAWNA: B
W: Hermiona wymierza Malfoyowi cios pięścią w nos. W książce dawała mu policzek, więc w filmie jest mocniej.

P: Co Lupin daje Harry'emu po spotkaniu z dementorem w pociągu?
A: Eliksir pieprzowy
B: Kremowe piwo
C: Czekoladę
D: Herbatę z miodem
POPRAWNA: C
W: Profesor Lupin radzi zjeść czekoladę, bo pomaga dojść do siebie po spotkaniu z dementorem.

P: Na jakim stworzeniu Harry lata nad jeziorem w trzecim filmie?
A: Na hipogryfie Hardodziobie
B: Na smoku
C: Na testralu
D: Na feniksie
POPRAWNA: A
W: Harry leci na hipogryfie Hardodziobie, ślizgając się dłonią po tafli jeziora. To jedna z najpiękniejszych scen trzeciego filmu.

P: Jakim zaklęciem ośmiesza się bogina?
A: Expelliarmus
B: Lumos
C: Obliviate
D: Riddikulus
POPRAWNA: D
W: Riddikulus zamienia bogina w coś śmiesznego, a śmiech go pokonuje. Bogin przybiera postać tego, czego najbardziej się boimy.

P: Kto jest tytułowym więźniem Azkabanu w trzecim filmie?
A: Peter Pettigrew
B: Lucjusz Malfoy
C: Syriusz Black
D: Rubeus Hagrid
POPRAWNA: C
W: Syriusz Black ucieka z Azkabanu jako pierwszy w historii. Wszyscy myślą, że chce zabić Harry'ego, a naprawdę jest jego ojcem chrzestnym.

P: Jaką miotłę dostaje Harry od Syriusza na końcu trzeciego filmu?
A: Nimbus 2001
B: Błyskawicę
C: Kometę 260
D: Zmiatacz 7
POPRAWNA: B
W: Pod koniec filmu Harry dostaje Błyskawicę, najszybszą miotłę na świecie. Tak brzmi polska nazwa miotły Firebolt.

P: Dzięki czemu Harry i Hermiona cofają się w czasie, by ocalić Hardodzioba i Syriusza?
A: Dzięki Myślodsiewni
B: Dzięki Kamieniowi Wskrzeszenia
C: Dzięki zaklęciu Dumbledore'a
D: Dzięki Zmieniaczowi Czasu
POPRAWNA: D
W: Hermiona dostała Zmieniacz Czasu, żeby chodzić na więcej lekcji. Gdy obrócą klepsydrę, cofają się o trzy godziny.

P: Czym przypływają do Hogwartu uczniowie Durmstrangu w czwartym filmie?
A: Łodziami podwodnymi
B: Statkiem wynurzającym się z jeziora
C: Latającym powozem
D: Ekspresem
POPRAWNA: B
W: Uczniowie Durmstrangu przypływają statkiem, który wynurza się spod wody. Beauxbatons przylatują powozem ciągniętym przez skrzydlate konie.

P: Jaki znak pojawia się na niebie po finale Mistrzostw Świata w Quidditchu?
A: Mroczny Znak – czaszka z wężem
B: Błyskawica
C: Feniks
D: Złoty znicz
POPRAWNA: A
W: Śmierciożercy wyczarowują na niebie Mroczny Znak, czaszkę z wężem wychodzącym z ust. To znak Voldemorta.

P: W jakie zwierzę Szalonooki Moody zamienia Draco Malfoya?
A: W szczura
B: W ropuchę
C: W fretkę
D: W kota
POPRAWNA: C
W: Moody zamienia Malfoya w białą fretkę i podrzuca ją w powietrzu, a McGonagall to przerywa.

P: Kto oprócz Harry'ego jest reprezentantem Hogwartu w Turnieju Trójmagicznym?
A: Ron Weasley
B: Draco Malfoy
C: Cedrik Diggory
D: Oliver Wood
POPRAWNA: C
W: Czara Ognia wybiera Cedrika Diggory'ego z Hufflepuffu. Imię Harry'ego wypada z niej później jako czwarte.

P: Na jakie wydarzenie uczniowie uczą się tańczyć z profesor McGonagall w czwartym filmie?
A: Na Bal Bożonarodzeniowy
B: Na wesele Billa i Fleur
C: Na urodziny Dumbledore'a
D: Na zakończenie roku
POPRAWNA: A
W: Bal Bożonarodzeniowy to tradycja Turnieju Trójmagicznego. McGonagall uczy tańca, a jej partnerem do pokazu jest Ron.

P: Co jest trzecim zadaniem Turnieju Trójmagicznego?
A: Nurkowanie w jeziorze
B: Labirynt
C: Walka ze smokiem
D: Pojedynek na różdżki
POPRAWNA: B
W: Ostatnie zadanie to labirynt pełen pułapek. Kto pierwszy dotknie pucharu w środku, wygrywa turniej.

P: Kto atakuje Harry'ego i Dudleya na początku piątego filmu?
A: Śmierciożercy
B: Inferiusy
C: Wilkołaki
D: Dementorzy
POPRAWNA: D
W: W przejściu podziemnym atakują ich dementorzy. Harry wyczarowuje patronusa, ale za czary poza szkołą wezwano go na rozprawę.

P: Kto zostaje dyrektorką Hogwartu w piątym filmie?
A: Dolores Umbridge
B: Profesor Trelawney
C: Profesor McGonagall
D: Profesor Sprout
POPRAWNA: A
W: Ministerstwo Magii odsuwa Dumbledore'a, a dyrektorką zostaje Dolores Umbridge. Jej rządy pełne są zakazów.

P: Czym ozdobione są różowe ściany gabinetu Umbridge?
A: Portretami ministrów
B: Mapami Hogwartu
C: Talerzykami z miauczącymi kotkami
D: Głowami skrzatów
POPRAWNA: C
W: Na ścianach gabinetu Umbridge wiszą talerzyki z ruchomymi, miauczącymi kotkami. Słodki wygląd kontrastuje z jej okrucieństwem.

P: Jak bliźniacy Weasleyowie żegnają się z Hogwartem w piątym filmie?
A: Wygłaszają mowę w Wielkiej Sali
B: Odlatują na miotłach wśród fajerwerków
C: Wyjeżdżają Ekspresem
D: Teleportują się z biblioteki
POPRAWNA: B
W: Fred i George psują Umbridge egzamin fajerwerkami i odlatują na miotłach. Cała szkoła wiwatuje.

P: Z kim Harry całuje się pod jemiołą w piątym filmie?
A: Z Ginny Weasley
B: Z Hermioną
C: Z Luną Lovegood
D: Z Cho Chang
POPRAWNA: D
W: Po spotkaniu Gwardii Dumbledore'a Harry całuje się z Cho Chang pod jemiołą. To jego pierwszy pocałunek.

P: Z kim chodzi Ron w szóstym filmie, co bardzo złości Hermionę?
A: Z Parvati Patil
B: Z Lavender Brown
C: Z Cho Chang
D: Z Luną Lovegood
POPRAWNA: B
W: Ron chodzi z Lavender Brown, która nazywa go „Won-Won”. Hermiona jest zazdrosna.

P: Na jakiej pozycji gra Ron w drużynie quidditcha w szóstym filmie?
A: Szukającego
B: Ścigającego
C: Obrońcy
D: Pałkarza
POPRAWNA: C
W: Ron jest obrońcą, czyli broni trzech obręczy przed kaflem. Harry udaje, że dał mu Felix Felicis, i to dodaje Ronowi pewności siebie.

P: Kto w szóstym filmie dostaje od Voldemorta zadanie zabicia Dumbledore'a?
A: Severus Snape
B: Lucjusz Malfoy
C: Bellatriks Lestrange
D: Draco Malfoy
POPRAWNA: D
W: Voldemort powierza to zadanie Draco Malfoyowi, żeby ukarać jego rodzinę. Draco przez cały rok szykuje plan.

P: Ilu „Harrych” leci z Privet Drive na początku siódmego filmu?
A: Siedmiu
B: Pięciu
C: Dziesięciu
D: Trzech
POPRAWNA: A
W: Sześcioro przyjaciół pije eliksir wielosokowy z włosem Harry'ego. W powietrze wzbija się siedmiu jednakowych Harrych.

P: Które zwierzę ginie podczas ucieczki z Privet Drive w siódmym filmie?
A: Hedwiga
B: Świstoświnka
C: Krzywołap
D: Hardodziob
POPRAWNA: A
W: Sowa Hedwiga ginie, broniąc Harry'ego przed śmierciożercą. Tak kończy się dzieciństwo Harry'ego.

P: Czyj ślub odbywa się w Norze w siódmym filmie?
A: Charliego i Hermiony
B: Percy'ego i Penelopy
C: Lupina i Tonks
D: Billa i Fleur
POPRAWNA: D
W: Bill Weasley żeni się z Fleur Delacour. Wesele przerywa wiadomość, że Ministerstwo Magii upadło.

P: Który horkruks Harry, Ron i Hermiona noszą na zmianę na szyi?
A: Diadem Ravenclaw
B: Medalion Slytherina
C: Czarkę Hufflepuff
D: Pierścień Gaunta
POPRAWNA: B
W: Medalion Slytherina noszą na szyi, aż uda się go zniszczyć. Medalion psuje humor i podsyca kłótnie, a Ron odchodzi przez niego na jakiś czas.

P: W czym mieszkają Harry, Ron i Hermiona podczas poszukiwania horkruksów?
A: W jaskini
B: W chatce Hagrida
C: W magicznym namiocie
D: W pociągu
POPRAWNA: C
W: Namiot jest w środku dużo większy niż z zewnątrz. Rozstawiają go w lasach w całej Wielkiej Brytanii.

P: Kto zabija Zgredka rzuconym nożem w siódmym filmie?
A: Peter Pettigrew
B: Lucjusz Malfoy
C: Fenrir Greyback
D: Bellatriks Lestrange
POPRAWNA: D
W: Bellatriks rzuca nożem, gdy Zgredek teleportuje bohaterów z dworu Malfoyów. Zgredek umiera na plaży przy Muszelce jako wolny skrzat.

P: Kto wyciąga miecz Gryffindora z Tiary Przydziału w ostatniej bitwie?
A: Ron
B: Ginny
C: Neville Longbottom
D: Seamus
POPRAWNA: C
W: Neville sprzeciwia się Voldemortowi, a z płonącej Tiary wyciąga miecz Gryffindora. Ścina nim Nagini, ostatniego horkruksa.

P: Jakim słowem Snape odpowiada Dumbledore'owi na pytanie, czy po tylu latach wciąż kocha Lily?
A: Nigdy
B: Zawsze
C: Może
D: Dawniej
POPRAWNA: B
W: „Zawsze” to jedno z najsłynniejszych słów serii. Pokazuje, że Snape całe życie kochał matkę Harry'ego.

P: Ile lat po bitwie o Hogwart rozgrywa się epilog ostatniego filmu?
A: 19 lat
B: 15 lat
C: 10 lat
D: 25 lat
POPRAWNA: A
W: Epilog nosi napis „19 lat później”. Harry, Ginny, Ron i Hermiona odprowadzają swoje dzieci na peron 9 i 3/4.

P: Jak w polskiej wersji nazywa się ulubiony napój uczniów w Hogsmeade, w oryginale „Butterbeer”?
A: Miodowy napój
B: Kremowe piwo
C: Słodki sok dyniowy
D: Złoty eliksir
POPRAWNA: B
W: „Butterbeer” to w polskim przekładzie kremowe piwo. Ten słodki napój czarodziejów podaje się w gospodzie Pod Trzema Miotłami.

P: Jak nazywają się dwie ciężkie piłki w quidditchu, które same atakują zawodników?
A: Tłuczki
B: Kafle
C: Znicze
D: Pałki
POPRAWNA: A
W: Tłuczki to dwie piłki, które latają po boisku i próbują strącić zawodników z mioteł. Odbijają je pałkarze.

P: Kto w pierwszym filmie tłumaczy Harry'emu zasady quidditcha jako kapitan drużyny Gryffindoru?
A: Cedrik Diggory
B: Fred Weasley
C: Oliver Wood
D: Percy Weasley
POPRAWNA: C
W: Kapitan Oliver Wood pokazuje Harry'emu kafel, tłuczki i znicz. Mówi mu, że szukający ma złapać znicz.

P: Jak ma na imię mała siostra Fleur, którą Harry ratuje z jeziora w czwartym filmie?
A: Apolline
B: Marie
C: Victoire
D: Gabrielle
POPRAWNA: D
W: Harry ratuje Rona i małą Gabrielle Delacour, choć nie musiał. Sędziowie nagradzają go za szlachetność.

P: Co Harry robi przed hipogryfem, zanim go dotknie?
A: Gwiżdże
B: Głaszcze go po skrzydle
C: Kłania się
D: Daje mu marchewkę
POPRAWNA: C
W: Hagrid uczy, że hipogryf jest dumny. Trzeba się ukłonić i poczekać, aż odpowie ukłonem, a dopiero wtedy wolno podejść.

P: W co zmienia się Ron w szachach czarodziejów w pierwszym filmie, by poprowadzić grę?
A: Zajmuje miejsce skoczka, czyli konia
B: W wieżę
C: W króla
D: W pionka
POPRAWNA: A
W: Ron dosiada kamiennego konia i prowadzi partię jak szachowy mistrz. Na koniec poświęca się, by Harry mógł dać mata.

P: Czym okazuje się w filmie stara kobieta Bathilda Bagshot z Doliny Godryka?
A: Przebraną Bellatriks
B: Duchem Lily Potter
C: Zjawą Dumbledore'a
D: Wężem Nagini ukrytym w jej ciele
POPRAWNA: D
W: W ciele Bathildy ukrywa się wąż Nagini. Atakuje Harry'ego w jej domu, a Harry i Hermiona ledwo uciekają.

P: Kogo profesor Lupin wybiera do zademonstrowania walki z boginem w trzecim filmie?
A: Harry'ego
B: Neville'a
C: Hermionę
D: Malfoya
POPRAWNA: B
W: Pierwszy staje Neville, któremu bogin przybiera postać Snape'a. Zaklęcie Riddikulus ubiera Snape'a w strój babci Neville'a.

P: W jaki sposób Harry niszczy pamiętnik Toma Riddle'a w Komnacie Tajemnic?
A: Pali go ogniem
B: Tnie go mieczem
C: Rzuca go do jeziora
D: Przebija go kłem bazyliszka
POPRAWNA: D
W: Harry wbija w pamiętnik jadowity kieł bazyliszka. Wtedy Tom Riddle znika, a Ginny się budzi. Dopiero później wychodzi na jaw, że pamiętnik był horkruksem.

P: Co Harry, Ron i Hermiona robią w siódmym filmie, żeby wejść do Ministerstwa Magii?
A: Wchodzą pod peleryną przez okno
B: Piją eliksir wielosokowy i udają pracowników
C: Kopią podziemny tunel
D: Przechodzą przez kominek jako goście
POPRAWNA: B
W: Cała trójka zmienia się w pracowników ministerstwa. Chcą odebrać Umbridge medalion Slytherina.

P: Jaki stwór pilnuje klapy w podłodze na zakazanym korytarzu w pierwszym filmie?
A: Bazyliszek
B: Smok Norbert
C: Trójgłowy pies Puszek
D: Hipogryf Hardodziob
POPRAWNA: C
W: Puszek należy do Hagrida. Pod klapą, której pilnuje, ukryto Kamień Filozoficzny.

P: Jak Hagrid nazywa smoka, który wykluwa się w jego chatce w pierwszym filmie?
A: Norbert
B: Puszek
C: Hardodziob
D: Aragog
POPRAWNA: A
W: Hagrid zawsze marzył o smoku i zdobył jego jajo. Mały Norbert wykluł się w chatce, choć hodowanie smoków było zakazane.

P: Jaki prezent na Boże Narodzenie od nieznanej osoby dostaje Harry w pierwszym filmie?
A: Mapę Huncwotów
B: Miotłę Nimbus 2000
C: Pelerynę-niewidkę
D: Nową różdżkę
POPRAWNA: C
W: Peleryna należała kiedyś do ojca Harry'ego. Dzięki niej Harry mógł nocą niewidzialny chodzić po zamku.

P: Jak ma na imię śnieżnobiała sowa Harry'ego?
A: Hermes
B: Errol
C: Świstoświnka
D: Hedwiga
POPRAWNA: D
W: Hedwigę Harry dostał od Hagrida na jedenaste urodziny. Errol to stara, niezdarna sowa rodziny Weasleyów.

P: Kim naprawdę okazuje się szczur Rona, Parszywek?
A: Syriuszem Blackiem
B: Peterem Pettigrew
C: Remusem Lupinem
D: Barty'm Crouchem juniorem
POPRAWNA: B
W: Peter Pettigrew przez lata ukrywał się w postaci szczura. To on zdradził rodziców Harry'ego Voldemortowi.

P: Kto prowadzi czarodziejski bank Gringotta?
A: Gobliny
B: Skrzaty domowe
C: Centaury
D: Olbrzymy
POPRAWNA: A
W: Gobliny pilnują skarbców ukrytych głęboko pod ziemią. Harry pierwszy raz odwiedza bank razem z Hagridem.

P: Czym Harry i Ron lecą do Hogwartu w drugim filmie, gdy nie mogą przejść na peron?
A: Na hipogryfie
B: Na miotłach
C: Błędnym Rycerzem
D: Latającym samochodem
POPRAWNA: D
W: Przejście na peron się zamknęło, więc chłopcy polecieli zaczarowanym samochodem pana Weasleya i rozbili się o Bijącą Wierzbę.

P: Co Zgredek robi z tortem w domu Dursleyów w drugim filmie?
A: Zamienia go w ropuchę
B: Zjada go w całości
C: Zrzuca go na głowę gościa
D: Chowa go w szafie
POPRAWNA: C
W: Zgredek chciał, żeby Harry miał kłopoty i nie wrócił do Hogwartu. Wuj Vernon wściekł się, bo goście przyszli w ważnej sprawie.

P: Jak Harry uwalnia Zgredka spod władzy Malfoyów?
A: Sprawia, że Lucjusz daje skrzatowi skarpetkę
B: Kupuje go za galeony
C: Rzuca zaklęcie uwolnienia
D: Prosi o to Ministerstwo Magii
POPRAWNA: A
W: Skrzat staje się wolny, gdy pan podaruje mu ubranie. Harry ukrył skarpetkę w pamiętniku, a Lucjusz rzucił go Zgredkowi.

P: Kogo Tom Riddle zabiera do Komnaty Tajemnic w drugim filmie?
A: Hermionę Granger
B: Ginny Weasley
C: Lunę Lovegood
D: Cho Chang
POPRAWNA: B
W: Ginny pisała w zaczarowanym pamiętniku Toma Riddle'a. Wspomnienie zamknięte w pamiętniku przejęło nad nią kontrolę.

P: Jaką magiczną mapę dają Harry'emu Fred i George w trzecim filmie?
A: Mapę Zakazanego Lasu
B: Mapę Huncwotów
C: Mapę Ministerstwa Magii
D: Mapę skarbców Gringotta
POPRAWNA: B
W: Mapa pokazuje cały Hogwart i każdego, kto się po nim porusza. Stworzyli ją Lunatyk, Glizdogon, Łapa i Rogacz.

P: Co wybiera reprezentantów szkół w Turnieju Trójmagicznym?
A: Czara Ognia
B: Tiara Przydziału
C: Dyrektorzy szkół
D: Ministerstwo Magii
POPRAWNA: A
W: Chętni uczniowie wrzucali do Czary kartki ze swoim imieniem. Czara niespodziewanie wyrzuciła też imię Harry'ego.

P: Z czym mierzą się reprezentanci w pierwszym zadaniu Turnieju Trójmagicznego?
A: Z olbrzymami
B: Z trytonami
C: Z dementorami
D: Ze smokami
POPRAWNA: D
W: Każdy reprezentant musiał zdobyć złote jajo, którego pilnował smok. Harry przywołał swoją miotłę i uciekł smokowi w powietrzu.

P: Z kim Hermiona idzie na bal w czwartym filmie?
A: Z Harrym
B: Z Ronem
C: Z Wiktorem Krumem
D: Z Cedrikiem Diggorym
POPRAWNA: C
W: Hermiona zaskoczyła wszystkich, gdy pojawiła się na balu z Krumem, gwiazdą quidditcha. Ron był o to bardzo zazdrosny.

P: Jak nazywa się tajna grupa, w której Harry uczy uczniów obrony w piątym filmie?
A: Zakon Feniksa
B: Gwardia Dumbledore'a
C: Huncwoci
D: Klub Ślimaka
POPRAWNA: B
W: Uczniowie ćwiczyli w ukryciu, bo Umbridge nie pozwalała uczyć zaklęć w praktyce. Zakon Feniksa to grupa dorosłych czarodziejów.

P: Czym Umbridge każe Harry'emu pisać karne zdania w piątym filmie?
A: Piórem z niewidzialnym atramentem
B: Zwykłym ołówkiem
C: Kredą na tablicy
D: Piórem, które wycina słowa na jego dłoni
POPRAWNA: D
W: Pióro pisało krwią Harry'ego, a słowa pojawiały się na jego ręce. Tak Umbridge karała go za mówienie o powrocie Voldemorta.

P: Jaki eliksir szczęścia wygrywa Harry na lekcji Slughorna w szóstym filmie?
A: Amortencję
B: Eliksir wielosokowy
C: Felix Felicis
D: Veritaserum
POPRAWNA: C
W: Felix Felicis, czyli płynne szczęście, sprawia, że wszystko się udaje. Harry dostał go za najlepiej przyrządzony eliksir.

P: Dlaczego Ron nagle zakochuje się w Romildzie Vane w szóstym filmie?
A: Zjadł czekoladki z eliksirem miłosnym
B: Trafiło go zaklęcie
C: Wypił Felix Felicis
D: Przegrał zakład
POPRAWNA: A
W: Czekoladki były przeznaczone dla Harry'ego. Ron zjadł je przez przypadek, a Harry zabrał go do Slughorna po odtrutkę.

P: Kim okazuje się tytułowy Książę Półkrwi z szóstego filmu?
A: Severus Snape
B: Tom Riddle
C: Remus Lupin
D: Horacy Slughorn
POPRAWNA: A
W: Podręcznik z notatkami Księcia należał kiedyś do Snape'a. Snape sam mówi o tym Harry'emu, uciekając z Hogwartu.

P: Co Hermiona robi swoim rodzicom na początku siódmego filmu?
A: Zabiera ich do Nory
B: Zamienia ich w ptaki
C: Wymazuje im wspomnienia o sobie
D: Wysyła ich do Hogwartu
POPRAWNA: C
W: Hermiona chciała ochronić rodziców przed śmierciożercami. Po jej zaklęciu zniknęła ze wszystkich rodzinnych zdjęć.

P: Kto zmusza Snape'a do ucieczki z Wielkiej Sali w ostatnim filmie?
A: Harry Potter
B: Neville Longbottom
C: Profesor Slughorn
D: Profesor McGonagall
POPRAWNA: D
W: McGonagall stanęła w obronie Harry'ego i zaatakowała Snape'a. Snape odbił zaklęcia i uciekł przez okno.

P: Na czym Harry, Ron i Hermiona uciekają z banku Gringotta w ostatnim filmie?
A: Na hipogryfie
B: Na smoku
C: Na miotłach
D: Na testralach
POPRAWNA: B
W: W podziemiach banku skarbców pilnował uwięziony smok. Przyjaciele uwolnili go i wylecieli na nim przez dach.

P: Kogo profesor Quirrell ukrywa pod swoim turbanem?
A: Zgredka
B: Lorda Voldemorta
C: Glizdogona
D: Węża Nagini
POPRAWNA: B
W: Voldemort bez własnego ciała żył z tyłu głowy Quirrella. Chciał zdobyć Kamień Filozoficzny, by odzyskać siły.

P: Kim Syriusz Black jest dla Harry'ego?
A: Dziadkiem
B: Wujem
C: Ojcem chrzestnym
D: Starszym bratem
POPRAWNA: C
W: Syriusz był najlepszym przyjacielem ojca Harry'ego. Na końcu trzeciego filmu proponuje Harry'emu, żeby z nim zamieszkał.

P: Kogo Harry widzi w Zwierciadle Ain Eingarp w pierwszym filmie?
A: Voldemorta
B: Samego siebie z Pucharem Domów
C: Hagrida
D: Swoich rodziców
POPRAWNA: D
W: Zwierciadło pokazuje najgłębsze pragnienie patrzącego. Harry zobaczył w nim mamę i tatę, a Ron siebie jako kapitana drużyny.

P: Co dzieje się z Fredem i George'em, gdy przekraczają linię wieku wokół Czary Ognia?
A: Wyrastają im długie siwe brody
B: Zamieniają się w kanarki
C: Zasypiają na tydzień
D: Stają się niewidzialni
POPRAWNA: A
W: Bliźniacy wypili eliksir postarzający, ale magiczna linia Dumbledore'a i tak ich odrzuciła. Po chwili wyglądali jak starcy.

P: Czego Snape uczy Harry'ego na prywatnych lekcjach w piątym filmie?
A: Warzenia eliksiru wielosokowego
B: Latania bez miotły
C: Przemiany w zwierzę
D: Obrony umysłu przed wtargnięciem
POPRAWNA: D
W: Lekcje oklumencji miały chronić Harry'ego przed wizjami, które podsyłał mu Voldemort. Harry i Snape bardzo źle się przy nich dogadywali.

P: Co Lockhart wypuszcza z klatki na swojej pierwszej lekcji w drugim filmie?
A: Gnomy ogrodowe
B: Kornwalijskie chochliki
C: Pająki
D: Ropuchy
POPRAWNA: B
W: Niebieskie chochliki zdemolowały salę, a Lockhart uciekł i zostawił porządki uczniom. Hermiona unieruchomiła je zaklęciem.

P: Co dzieje się z Lockhartem, gdy rzuca zaklęcie zapomnienia złamaną różdżką Rona?
A: Znika na zawsze
B: Zamienia się w posąg
C: Sam traci pamięć
D: Zaczyna mówić językiem węży
POPRAWNA: C
W: Zaklęcie odbiło się od złamanej różdżki i trafiło Lockharta. Nie pamiętał nawet, kim jest.

P: Co daje Kamień Filozoficzny?
A: Eliksir życia, który zapewnia nieśmiertelność
B: Umiejętność latania bez miotły
C: Niewidzialność
D: Umiejętność rozmowy z wężami
POPRAWNA: A
W: Kamień stworzył czarodziej Nicolas Flamel. Voldemort chciał go zdobyć, by znów żyć we własnym ciele.

# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: Co dzieje się w czwartym filmie podczas pierwszego zadania turnieju, czego nie ma w książce?
A: Smok zrywa łańcuch i goni Harry'ego po dachach zamku
B: Harry walczy z dwoma smokami naraz
C: Smok porywa Hermionę
D: Harry zamienia smoka w kamień
POPRAWNA: A
W: W filmie rogogon węgierski zrywa się z łańcucha i goni Harry'ego wokół Hogwartu. W książce walka trwa tylko na arenie.

P: Która scena z siódmego filmu nie występuje w książce?
A: Ślub Billa i Fleur
B: Taniec Harry'ego i Hermiony w namiocie
C: Śmierć Zgredka
D: Ucieczka z Ministerstwa Magii
POPRAWNA: B
W: Harry i Hermiona są smutni po odejściu Rona. Harry prosi ją do tańca przy muzyce z radia, a tej sceny dopisano tylko do filmu.

P: Co jedzie z kierowcą Błędnego Rycerza w trzecim filmie i komentuje jazdę?
A: Duch woźnicy
B: Papuga czarodzieja
C: Zaczarowane lusterko
D: Gadająca, zasuszona głowa
POPRAWNA: D
W: Przy lusterku wisi zasuszona, gadająca głowa z jamajskim akcentem. Tę zabawną postać wymyślono tylko do filmu.

P: Za co Neville dostaje 10 punktów, które dają Gryffindorowi zwycięstwo w pierwszym filmie?
A: Za złapanie znicza
B: Za uratowanie ropuchy
C: Za odwagę, bo przeciwstawił się przyjaciołom
D: Za najlepszy wynik z eliksirów
POPRAWNA: C
W: Dumbledore mówi, że trzeba odwagi, by stawić czoła wrogom, ale jeszcze więcej, by przeciwstawić się przyjaciołom. Neville próbował zatrzymać trójkę przyjaciół.

P: Jak nazywa się roślina, która oplata Harry'ego, Rona i Hermionę pod klapą w pierwszym filmie?
A: Diabelskie sidła
B: Wierzba Bijąca
C: Jadowita tentakula
D: Skrzeloziele
POPRAWNA: A
W: Diabelskie sidła boją się światła i ciepła. Hermiona przypomina sobie o tym i odpędza je zaklęciem dającym jasne światło.

P: Gdzie w drugim filmie cała szkoła odkrywa, że Harry mówi językiem węży?
A: Na lekcji eliksirów
B: Na meczu quidditcha
C: W Klubie Pojedynków
D: W Wielkiej Sali
POPRAWNA: C
W: W Klubie Pojedynków Malfoy wyczarowuje węża, a Harry mówi do niego wężomową. Uczniowie zaczynają podejrzewać, że Harry jest dziedzicem Slytherina.

P: Skąd Harry wyciąga miecz Gryffindora w Komnacie Tajemnic?
A: Z kamiennego posągu
B: Z Tiary Przydziału
C: Z jeziora
D: Z pyska bazyliszka
POPRAWNA: B
W: Feniks Fawkes przynosi Tiarę Przydziału, a z niej wypada miecz. Miecz pojawia się tylko dla prawdziwego Gryfona.

P: W co zmienia się bogin przed profesorem Lupinem w trzecim filmie?
A: W wilka
B: W Voldemorta
C: W dementora
D: W księżyc w pełni
POPRAWNA: D
W: Lupin jest wilkołakiem, więc najbardziej boi się pełni księżyca. Zaklęciem Riddikulus zamienia ją w balonik.

P: Który portret atakuje Syriusz Black, próbując dostać się do wieży Gryffindoru?
A: Portret Grubej Damy
B: Portret Sir Cadogana
C: Portret Dumbledore'a
D: Portret Fineasa Nigellusa
POPRAWNA: A
W: Gruba Dama nie wpuszcza Syriusza bez hasła, więc ten tnie jej obraz nożem. Przerażona Dama ucieka do innych obrazów.

P: Jaki zły omen widzi profesor Trelawney w filiżance Harry'ego?
A: Kruka
B: Czarnego kota
C: Ponuraka – wielkiego czarnego psa
D: Złamaną różdżkę
POPRAWNA: C
W: Ponurak to wielki, czarny pies, który według przesądów zwiastuje śmierć. Naprawdę Harry co chwilę widzi Syriusza w psiej postaci.

P: Kto wyczarowuje potężnego patronusa nad jeziorem i odpędza setki dementorów w trzecim filmie?
A: Dumbledore
B: James Potter
C: Lupin
D: Harry z przyszłości
POPRAWNA: D
W: Harry myślał, że widział swojego tatę. Po cofnięciu się w czasie odkrywa, że patronusa wyczarował on sam.

P: Które drużyny grają w finale Mistrzostw Świata w Quidditchu w czwartym filmie?
A: Anglia i Francja
B: Irlandia i Bułgaria
C: Szkocja i Walia
D: Polska i Niemcy
POPRAWNA: B
W: W finale Irlandia gra z Bułgarią. Szukającym Bułgarów jest Wiktor Krum, który potem przyjeżdża do Hogwartu.

P: Czym okazuje się Puchar Turnieju Trójmagicznego w labiryncie?
A: Świstoklikiem, który przenosi na cmentarz
B: Fałszywą podróbką
C: Horkruksem
D: Pułapką z trucizną
POPRAWNA: A
W: Fałszywy Moody zamienił puchar w świstoklik. Gdy Harry i Cedrik dotykają go razem, przenoszą się na cmentarz w Little Hangleton.

P: Kto zabija Cedrika Diggory'ego na cmentarzu w czwartym filmie?
A: Voldemort własną różdżką
B: Barty Crouch junior
C: Peter Pettigrew na rozkaz Voldemorta
D: Lucjusz Malfoy
POPRAWNA: C
W: Voldemort mówi „Zabij zbędnego”, a Glizdogon, czyli Peter Pettigrew, rzuca w Cedrika zaklęcie uśmiercające.

P: Gdzie Harry odkrywa w czwartym filmie, co mówi złote jajo?
A: W bibliotece
B: W chatce Hagrida
C: Na Wieży Astronomicznej
D: W łazience prefektów, zanurzając jajo w wodzie
POPRAWNA: D
W: Za radą Cedrika Harry zanurza jajo w wannie w łazience prefektów. Pod wodą słychać pieśń trytonów, a Jęcząca Marta podpowiada mu resztę.

P: Co dzieje się z Syriuszem po trafieniu zaklęciem Bellatriks w piątym filmie?
A: Zamienia się w kamień
B: Wpada za tajemniczą zasłonę w kamiennym łuku
C: Teleportuje się do Azkabanu
D: Zostaje porwany przez dementora
POPRAWNA: B
W: W Departamencie Tajemnic Syriusz wpada za zasłonę w kamiennym łuku i znika na zawsze. Harry bezskutecznie próbuje biec za nim.

P: Gdzie Dumbledore i Voldemort pojedynkują się w piątym filmie?
A: W Wielkiej Sali Hogwartu
B: W Dolinie Godryka
C: Na cmentarzu
D: W atrium Ministerstwa Magii
POPRAWNA: D
W: Pojedynek odbywa się w atrium ministerstwa pełnym kominków. Na końcu widzi go Korneliusz Knot i musi przyznać, że Voldemort wrócił.

P: Który londyński most niszczą śmierciożercy na początku szóstego filmu?
A: Most Milenijny
B: Tower Bridge
C: Most Westminsterski
D: London Bridge
POPRAWNA: A
W: Na początku „Księcia Półkrwi” śmierciożercy niszczą Most Milenijny, czyli nowoczesną kładkę dla pieszych nad Tamizą. Tak pokazano, że wojna dotyka też mugoli.

P: Jakiego zaklęcia z podręcznika Księcia Półkrwi Harry używa przeciwko Malfoyowi w łazience?
A: Levicorpus
B: Expelliarmus
C: Sectumsempra
D: Crucio
POPRAWNA: C
W: Harry nie wie, co robi Sectumsempra, i rani Malfoya jak niewidzialnym ostrzem. Snape ratuje Draco, a Harry chowa potem podręcznik w Pokoju Życzeń.

P: Jakie stwory wychodzą z jeziora w jaskini, w której ukryto medalion?
A: Dementorzy
B: Inferiusy, czyli ożywione zwłoki
C: Druzgotki
D: Trytony
POPRAWNA: B
W: Inferiusy to martwe ciała ożywione czarną magią. Boją się ognia, więc Dumbledore odpędza je ognistym wirem.

P: Co robią uczniowie i nauczyciele w filmie po śmierci Dumbledore'a?
A: Unoszą zapalone różdżki, by rozproszyć Mroczny Znak
B: Wypuszczają feniksy
C: Śpiewają hymn Hogwartu
D: Biją w dzwony
POPRAWNA: A
W: Wszyscy po kolei unoszą świecące różdżki. Światło rozprasza Mroczny Znak nad zamkiem. Tej sceny nie ma w książce.

P: Jak w siódmym filmie pokazano opowieść o trzech braciach?
A: Jako sen Harry'ego
B: Jako film animowany w stylu teatru cieni
C: Jako przedstawienie w szkole
D: Jako wspomnienie w myślodsiewni
POPRAWNA: B
W: Hermiona czyta baśń, a na ekranie widać mroczną animację podobną do teatru cieni. Tak poznajemy historię Insygniów Śmierci.

P: Kto niszczy medalion Slytherina mieczem Gryffindora w siódmym filmie?
A: Harry
B: Hermiona
C: Ron
D: Neville
POPRAWNA: C
W: Ron wraca do przyjaciół, ratuje Harry'ego z przerębli i niszczy medalion mieczem. Najpierw musi pokonać swoje największe lęki, które medalion mu pokazuje.

P: Co dzieje się z ciałem Voldemorta po jego pokonaniu w ostatnim filmie?
A: Zamienia się w węża
B: Znika w zielonym płomieniu
C: Zostaje pochowane w Hogwarcie
D: Rozpada się na płatki i rozwiewa w powietrzu
POPRAWNA: D
W: W filmie ciało Voldemorta rozsypuje się na płatki jak popiół. W książce po prostu pada martwe na ziemię.

P: Jakim zaklęciem profesor McGonagall ożywia kamienne posągi do obrony zamku?
A: Protego Maxima
B: Wingardium Leviosa
C: Piertotum Locomotor
D: Accio Rycerze
POPRAWNA: C
W: McGonagall rzuca Piertotum Locomotor, a kamienni rycerze ruszają bronić Hogwartu. Mówi przy tym, że zawsze chciała użyć tego zaklęcia.

P: Co Harry robi z Czarną Różdżką na końcu ostatniego filmu?
A: Kładzie ją do grobowca Dumbledore'a
B: Zatrzymuje ją dla siebie
C: Oddaje ją Hermionie
D: Łamie ją na pół i wyrzuca z mostu
POPRAWNA: D
W: W filmie Harry łamie Czarną Różdżkę i wyrzuca ją w przepaść. W książce odkłada ją z powrotem do grobowca Dumbledore'a.

P: Gdzie w ostatnim filmie Ron i Hermiona po raz pierwszy się całują?
A: W Komnacie Tajemnic, po zniszczeniu czarki
B: W Wielkiej Sali
C: W Norze
D: Na peronie 9 i 3/4
POPRAWNA: A
W: Hermiona niszczy czarkę Hufflepuff kłem bazyliszka. Gdy fala wody opada, Ron i Hermiona się całują.

P: Gdzie trafia Harry, gdy w drugim filmie źle wymawia nazwę miejsca w podróży proszkiem Fiuu?
A: Do Dziurawego Kotła
B: Na ulicę Śmiertelnego Nokturnu
C: Do Hogsmeade
D: Do Ministerstwa Magii
POPRAWNA: B
W: Harry krztusi się popiołem i trafia na ulicę Śmiertelnego Nokturnu, do sklepu Borgina i Burkesa. Tak w polskiej wersji nazywa się Knockturn Alley.

P: Jak w polskiej wersji nazywa się sklep z żartami prowadzony przez Freda i George'a?
A: Psotne Psikusy
B: Miodowe Królestwo
C: Zonko
D: Magiczne Dowcipy Weasleyów
POPRAWNA: D
W: Sklep bliźniaków na ulicy Pokątnej to Magiczne Dowcipy Weasleyów, w oryginale „Weasleys' Wizard Wheezes”. Sklep pełen jest kolorowych magicznych żartów.

P: Jak w polskiej wersji nazywa się Pensieve, misa do oglądania wspomnień?
A: Pamiętnik
B: Wspominka
C: Myślodsiewnia
D: Kamienna Czara
POPRAWNA: C
W: Myślodsiewnia to kamienna misa, do której wlewa się srebrzyste wspomnienia. W ostatnim filmie Harry ogląda w niej wspomnienia Snape'a.

P: Jak w polskiej wersji nazywa się Elder Wand, najpotężniejsza różdżka świata?
A: Czarna Różdżka
B: Starsza Różdżka
C: Różdżka Śmierci
D: Bzowa Różdżka
POPRAWNA: A
W: Polski tłumacz Andrzej Polkowski nazwał ją Czarną Różdżką. To jedno z trzech Insygniów Śmierci.

P: Jak w polskiej wersji nazywają się uczniowie z domu Hufflepuff?
A: Gryfoni
B: Puchoni
C: Krukoni
D: Borsucy
POPRAWNA: B
W: Uczniowie Hufflepuffu to Puchoni, a ich symbolem jest borsuk. Z tego domu pochodzi Cedrik Diggory.

P: Jaki przydomek nosił James Potter wśród Huncwotów?
A: Rogacz
B: Lunatyk
C: Łapa
D: Glizdogon
POPRAWNA: A
W: James był animagiem i zmieniał się w jelenia, dlatego nazywano go Rogaczem. Patronus Harry'ego też jest jeleniem, jak pamiątka po tacie.

P: Czego dotyka Katie Bell, gdy zostaje przeklęta w szóstym filmie?
A: Pierścienia
B: Starej miotły
C: Podręcznika do eliksirów
D: Naszyjnika z opalem
POPRAWNA: D
W: Naszyjnik miał trafić do Dumbledore'a jako część planu Draco. Katie dotknęła go przez dziurę w paczce i uniosła się w powietrze.

P: Co je Harry, aby oddychać pod wodą w drugim zadaniu turnieju?
A: Mandragorę
B: Skrzeloziele
C: Bezoar
D: Diabelskie sidła
POPRAWNA: B
W: Po zjedzeniu skrzeloziela Harry'emu wyrosły skrzela i błony między palcami. W filmie dał mu je Neville.

P: Kogo Hagrid ukrywa w Zakazanym Lesie w piątym filmie?
A: Trójgłowego psa Puszka
B: Smoka Norberta
C: Swojego przyrodniego brata, olbrzyma Graupa
D: Stado jednorożców
POPRAWNA: C
W: Graup jest olbrzymem i przyrodnim bratem Hagrida. Hagrid przedstawia go Harry'emu i Hermionie w głębi lasu.

P: Jakie stworzenia ciągną powozy do Hogwartu, choć widzą je tylko niektórzy?
A: Testrale
B: Hipogryfy
C: Centaury
D: Jednorożce
POPRAWNA: A
W: Testrale widzą tylko ci, którzy byli świadkami czyjejś śmierci. Harry zobaczył je dopiero po śmierci Cedrika.

P: Co leczy Harry'ego z jadu bazyliszka w Komnacie Tajemnic?
A: Eliksir pieprzowy
B: Bezoar
C: Sok z mandragory
D: Łzy feniksa
POPRAWNA: D
W: Feniks Dumbledore'a wypłakał łzy na ranę Harry'ego. Łzy feniksa mają moc leczenia nawet śmiertelnych ran.

P: Czego szukają śmierciożercy w Departamencie Tajemnic w piątym filmie?
A: Miecza Gryffindora
B: Kamienia Filozoficznego
C: Przepowiedni o Harrym i Voldemorcie
D: Zmieniacza czasu
POPRAWNA: C
W: Przepowiednię przechowywano w szklanej kuli na wysokich półkach. Zdjąć ją mógł tylko ten, kogo dotyczyła.

P: Co Draco Malfoy naprawia w Pokoju Życzeń w szóstym filmie?
A: Zwierciadło Ain Eingarp
B: Szafkę Zniknięć
C: Starą miotłę
D: Myślodsiewnię
POPRAWNA: B
W: Szafka Zniknięć łączyła Hogwart ze sklepem Borgina i Burkesa. Dzięki niej śmierciożercy dostali się do zamku.

P: Jak nazywa się nadmorski domek, do którego Zgredek przenosi przyjaciół z dworu Malfoyów?
A: Nora
B: Muszelka
C: Wrzeszcząca Chata
D: Dolina Godryka
POPRAWNA: B
W: W Muszelce mieszkali Bill i Fleur. Harry pochował tam Zgredka.

P: Jakim przedmiotem jest horkruks ukryty w Pokoju Życzeń?
A: Diademem Roweny Ravenclaw
B: Czarą Helgi Hufflepuff
C: Medalionem Slytherina
D: Pierścieniem Gaunta
POPRAWNA: A
W: Diadem założycielki Ravenclawu leżał wśród tysięcy rzeczy schowanych tam przez uczniów. Zniszczył go magiczny ogień.

P: Co dzieje się ze skarbami w skarbcu Lestrange'ów, gdy się ich dotknie?
A: Zamieniają się w kamień
B: Znikają
C: Mnożą się
D: Zaczynają śpiewać
POPRAWNA: C
W: Na skarbiec rzucono klątwę, przez którą każdy dotknięty przedmiot się powielał. Przyjaciół prawie zasypały złote kielichy.

P: Jak wygląda miejsce, w którym Harry rozmawia z Dumbledore'em po trafieniu zaklęciem Voldemorta?
A: Jak gabinet dyrektora
B: Jak Wielka Sala
C: Jak cmentarz z czwartego filmu
D: Jak jasny, biały dworzec King's Cross
POPRAWNA: D
W: Harry trafia na świetlisty, pusty dworzec King's Cross. Tam Dumbledore wyjaśnia mu, że może wybrać powrót.

P: Kto okłamuje Voldemorta, że Harry nie żyje?
A: Narcyza Malfoy
B: Bellatriks Lestrange
C: Severus Snape
D: Lucjusz Malfoy
POPRAWNA: A
W: Narcyza szeptem spytała Harry'ego, czy Draco żyje. Chciała dostać się do zamku po syna, więc skłamała.

P: Jak ma na imię młodszy syn Harry'ego z epilogu ostatniego filmu?
A: Remus Artur
B: Albus Severus
C: Fred Ronald
D: Syriusz Albus
POPRAWNA: B
W: Harry nazwał syna po dwóch dyrektorach Hogwartu. Mówi mu, że Severus był jednym z najodważniejszych ludzi, jakich znał.

P: Pod jakim adresem znajduje się kwatera główna Zakonu Feniksa?
A: Dolina Godryka 7
B: Privet Drive 4
C: Ulica Pokątna 93
D: Grimmauld Place 12
POPRAWNA: D
W: Dom należał do rodziny Blacków i pojawia się nagle między dwoma mugolskimi domami. Privet Drive 4 to dom Dursleyów.

P: Kto porywa Umbridge w Zakazanym Lesie w piątym filmie?
A: Dementorzy
B: Olbrzymie pająki
C: Centaury
D: Śmierciożercy
POPRAWNA: C
W: Umbridge obraziła centaury, a te zabrały ją w głąb lasu. Hermiona celowo zaprowadziła ją w ich pobliże.

P: Czym Harry ratuje otrutego Rona w gabinecie Slughorna?
A: Felix Felicis
B: Łzami feniksa
C: Skrzelozielem
D: Bezoarem
POPRAWNA: D
W: Bezoar to kamień z żołądka kozy, który chroni przed większością trucizn. Ron napił się zatrutego miodu pitnego.

P: Co jest ukryte w zniczu, który Harry dostaje w spadku po Dumbledorze?
A: Kamień Wskrzeszenia
B: Medalion Slytherina
C: Klucz do skarbca
D: Zmieniacz czasu
POPRAWNA: A
W: Znicz otwiera się, gdy Harry jest gotów oddać życie. Dzięki kamieniowi Harry widzi rodziców, Syriusza i Lupina.

# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: Który Ślizgon w ostatnim filmie wywołuje Szatańską Pożogę w Pokoju Życzeń, choć w książce robi to Crabbe?
A: Draco Malfoy
B: Gregory Goyle
C: Blaise Zabini
D: Teodor Nott
POPRAWNA: B
W: W filmie Crabbe'a nie ma w tej scenie, a ogień wywołuje Goyle. Sam ginie w płomieniach Szatańskiej Pożogi.

P: Gdzie w filmie Nagini zabija Snape'a, choć w książce dzieje się to we Wrzeszczącej Chacie?
A: W Wielkiej Sali
B: W gabinecie dyrektora
C: W hangarze dla łodzi nad jeziorem
D: Na Wieży Astronomicznej
POPRAWNA: C
W: W ostatnim filmie Snape ginie w drewnianym hangarze dla łodzi z oknami na jezioro. Przed śmiercią daje Harry'emu swoje wspomnienia.

P: Którą stronę podręcznika o wilkołakach każe otworzyć Snape na zastępstwie w trzecim filmie?
A: 194
B: 394
C: 294
D: 494
POPRAWNA: B
W: Snape zastępuje Lupina i każe uczniom otworzyć książkę na stronie 394, gdzie jest rozdział o wilkołakach. W ten sposób chce zdradzić tajemnicę Lupina.

P: Gdzie w filmie Harry i Ginny całują się po raz pierwszy?
A: W Pokoju Życzeń
B: W pokoju wspólnym Gryffindoru
C: W Norze
D: Nad jeziorem
POPRAWNA: A
W: W szóstym filmie Ginny pomaga Harry'emu ukryć podręcznik Księcia Półkrwi w Pokoju Życzeń i wtedy go całuje. W książce całują się na oczach całego pokoju wspólnego.

P: Jak w polskiej wersji nazywają się łowcy nagród, którzy w siódmym filmie chwytają Harry'ego, Rona i Hermionę?
A: Łapacze
B: Tropiciele
C: Szmalcownicy
D: Siepacze
POPRAWNA: C
W: Polski tłumacz nazwał „Snatchers” szmalcownikami. To nawiązanie do ludzi, którzy w czasie II wojny światowej wydawali ukrywających się Żydów dla pieniędzy.

P: Kto niszczy czarę Helgi Hufflepuff w ostatnim filmie?
A: Harry
B: Ron
C: Neville
D: Hermiona
POPRAWNA: D
W: Hermiona przebiła czarę kłem bazyliszka w Komnacie Tajemnic. Ron otworzył przejście, naśladując język węży.

P: Co według wspomnień Snape'a spowodowało poczernienie dłoni Dumbledore'a?
A: Oddech smoka
B: Ugryzienie węża Nagini
C: Klątwa na pierścieniu, który był horkruksem
D: Zaklęcie Bellatriks
POPRAWNA: C
W: Dumbledore założył pierścień, który był horkruksem Voldemorta. Snape zatrzymał klątwę w dłoni, ale nie mógł jej cofnąć.

P: Co śmierciożercy robią z Norą w szóstym filmie, choć w książce tego nie ma?
A: Podpalają ją
B: Zamieniają ją w kamień
C: Kradną z niej zegar
D: Zalewają ją wodą
POPRAWNA: A
W: W filmie śmierciożercy atakują Norę w święta i otaczają ją ogniem. Ta scena nie występuje w książce.

P: Kto z portretu w gospodzie Aberfortha przyprowadza Neville'a tunelem z Hogwartu?
A: Gruba Dama
B: Lily Potter
C: Rowena Ravenclaw
D: Ariana, siostra Dumbledore'ów
POPRAWNA: D
W: Ariana była młodszą siostrą Albusa i Aberfortha. Za jej portretem ukryto przejście prowadzące do Pokoju Życzeń.

P: Jak nazywa się gospoda w Hogsmeade prowadzona przez Aberfortha Dumbledore'a?
A: Trzy Miotły
B: Pod Świńskim Łbem
C: Dziurawy Kocioł
D: Pod Złotym Zniczem
POPRAWNA: B
W: Pod Świńskim Łbem to ponura gospoda na skraju Hogsmeade. Trzy Miotły to gospoda pani Rosmerty, a Dziurawy Kocioł stoi w Londynie.

P: Jaki przedmiot ze spadku po Dumbledorze pomaga Ronowi wrócić do przyjaciół w siódmym filmie?
A: Złoty znicz
B: Wygaszacz
C: Kompas
D: Zmieniacz czasu
POPRAWNA: B
W: Wygaszacz potrafi zabierać i oddawać światło. Ron usłyszał z niego głos Hermiony, a światełko poprowadziło go do przyjaciół.

P: Jaką książkę Dumbledore zapisuje w testamencie Hermionie?
A: „Fantastyczne zwierzęta i jak je znaleźć”
B: „Historię Hogwartu”
C: „Eliksiry dla zaawansowanych”
D: „Baśnie barda Beedle'a”
POPRAWNA: D
W: W tej książce Hermiona znalazła opowieść o trzech braciach. Tak przyjaciele dowiedzieli się o Insygniach Śmierci.

P: Czym gobliny odpędzają smoka pilnującego skarbców pod bankiem Gringotta?
A: Brzęczącymi metalowymi grzechotkami
B: Ogniem z pochodni
C: Zaklęciem usypiającym
D: Gwizdkami
POPRAWNA: A
W: Smok nauczył się, że ten dźwięk oznacza ból, więc cofał się, gdy go słyszał. Przyjaciele też użyli grzechotek.

P: Gdzie przez cały rok jest więziony prawdziwy Szalonooki Moody w czwartym filmie?
A: W Komnacie Tajemnic
B: W Azkabanie
C: W magicznym kufrze
D: We Wrzeszczącej Chacie
POPRAWNA: C
W: Fałszywy Moody trzymał prawdziwego w głębokim kufrze i brał od niego włosy do eliksiru wielosokowego.

P: Jaki nawyk łączy w czwartym filmie Barty'ego Croucha juniora i fałszywego Moody'ego?
A: Szybkie oblizywanie warg językiem
B: Gwizdanie przez zęby
C: Mruganie jednym okiem
D: Pocieranie nosa
POPRAWNA: A
W: Ten sam ruch języka widać u Croucha juniora we wspomnieniu z myślodsiewni i u Moody'ego. To wskazówka, że chodzi o tę samą osobę.

P: Kto w piątym filmie odkrywa Pokój Życzeń, w którym ćwiczy Gwardia Dumbledore'a?
A: Hermiona Granger
B: Neville Longbottom
C: Luna Lovegood
D: Zgredek
POPRAWNA: B
W: W filmie pokój znalazł Neville, a w książce powiedział o nim Zgredek. Pokój pojawia się temu, kto naprawdę go potrzebuje.

P: Kto w filmie zdradza Gwardię Dumbledore'a, gdy Umbridge poda mu veritaserum?
A: Lavender Brown
B: Marietta Edgecombe
C: Cho Chang
D: Ginny Weasley
POPRAWNA: C
W: W książce zdrajczynią była Marietta. W filmie Umbridge podała eliksir prawdy Cho, przez co Harry odsunął się od niej.

P: Ile punktów dostaje Harry od Dumbledore'a na uczcie kończącej pierwszy film?
A: 100
B: 50
C: 10
D: 60
POPRAWNA: D
W: Ron i Hermiona dostali po 50 punktów, Harry 60, a Neville 10. Dzięki temu Gryffindor wyprzedził Slytherin.

P: Co robi feniks Dumbledore'a bazyliszkowi w Komnacie Tajemnic?
A: Wydziobuje mu oczy
B: Podpala go
C: Usypia go śpiewem
D: Zamienia go w kamień
POPRAWNA: A
W: Bez oczu bazyliszek nie mógł już zabijać spojrzeniem. Wtedy Harry mógł stanąć z nim do walki.

P: W jakiej księgarni na ulicy Pokątnej Lucjusz Malfoy podrzuca Ginny pamiętnik Toma Riddle'a?
A: U Madame Malkin
B: U Borgina i Burkesa
C: W Esach i Floresach
D: U Ollivandera
POPRAWNA: C
W: W Esach i Floresach Lockhart podpisywał swoje książki. Lucjusz wsunął pamiętnik do kociołka Ginny między jej podręczniki.

P: Na czyj pogrzeb idzie Harry pod wpływem Felix Felicis w szóstym filmie?
A: Profesora Dumbledore'a
B: Hipogryfa Hardodzioba
C: Skrzata Zgredka
D: Olbrzymiego pająka Aragoga
POPRAWNA: D
W: Na pogrzebie u Hagrida był też Slughorn. Dzięki temu Harry zdobył od niego prawdziwe wspomnienie o horkruksach.

P: Jaki patronus prowadzi Harry'ego do miecza Gryffindora w zamarzniętym jeziorze?
A: Srebrny jeleń
B: Srebrna łania
C: Srebrna wydra
D: Srebrny feniks
POPRAWNA: B
W: Łanię wyczarował Snape, a taki sam patronus miała Lily. Harry dowiaduje się o tym z jego wspomnień.

P: Który duch zdradza Harry'emu, gdzie szukać diademu Ravenclaw?
A: Szara Dama
B: Prawie Bezgłowy Nick
C: Gruby Mnich
D: Krwawy Baron
POPRAWNA: A
W: Szara Dama to Helena, córka Roweny Ravenclaw. Przed laty zdradziła miejsce ukrycia diademu Tomowi Riddle'owi.

P: Kto nosi na szyi prawdziwy medalion Slytherina, gdy przyjaciele wchodzą do Ministerstwa w siódmym filmie?
A: Mundungus Fletcher
B: Rufus Scrimgeour
C: Pius Thicknesse
D: Dolores Umbridge
POPRAWNA: D
W: Medalion ukradł z domu Blacków Mundungus Fletcher, a Umbridge mu go odebrała. Przyjaciele zdobyli go podczas rozprawy w Ministerstwie.

P: Ile razy Hermiona obraca zmieniacz czasu, gdy cofa się z Harrym w trzecim filmie?
A: Pięć razy
B: Raz
C: Trzy razy
D: Dziesięć razy
POPRAWNA: C
W: Dumbledore podpowiedział, że trzy obroty wystarczą. Przyjaciele cofnęli się do chwili sprzed egzekucji Hardodzioba.

TEMAT: Boże Narodzenie w Polsce
MUZYKA: swieta

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Którego dnia grudnia obchodzimy Wigilię?
A: 23 grudnia
B: 24 grudnia
C: 25 grudnia
D: 26 grudnia
POPRAWNA: B
W: Wigilia to 24 grudnia, dzień przed Bożym Narodzeniem. Wieczorem zasiadamy do uroczystej kolacji, czyli wieczerzy wigilijnej.

P: Którego dnia przypada pierwszy dzień świąt Bożego Narodzenia?
A: 24 grudnia
B: 26 grudnia
C: 25 grudnia
D: 6 stycznia
POPRAWNA: C
W: Pierwszy dzień świąt Bożego Narodzenia to 25 grudnia, a drugi to 26 grudnia, czyli dzień świętego Szczepana.

P: Ile potraw według tradycji powinno się znaleźć na wigilijnym stole?
A: Dwanaście
B: Siedem
C: Dziesięć
D: Piętnaście
POPRAWNA: A
W: Tradycja mówi o dwunastu potrawach. Liczba ta nawiązuje m.in. do dwunastu apostołów i dwunastu miesięcy roku.

P: Czym dzielimy się z bliskimi przed rozpoczęciem wieczerzy wigilijnej?
A: Chlebem
B: Jabłkiem
C: Makowcem
D: Opłatkiem
POPRAWNA: D
W: Opłatek to cienki biały płatek z mąki i wody. Łamiąc się nim, składamy sobie życzenia i wybaczamy urazy.

P: Na co według tradycji czekamy, zanim zasiądziemy do wieczerzy wigilijnej?
A: Na bicie zegara o osiemnastej
B: Na pierwszą gwiazdkę na niebie
C: Na pierwszy śnieg
D: Na przyjście kolędników
POPRAWNA: B
W: Pierwsza gwiazdka przypomina Gwiazdę Betlejemską, która według Ewangelii prowadziła Mędrców do Jezusa.

P: Co tradycyjnie kładzie się pod obrusem na wigilijnym stole?
A: Monety
B: Gałązki jodły
C: Sianko
D: Opłatek
POPRAWNA: C
W: Sianko pod obrusem przypomina, że Jezus urodził się w ubogiej stajence i leżał w żłobie na sianie.

P: Dla kogo zostawia się przy wigilijnym stole puste nakrycie?
A: Dla niespodziewanego gościa
B: Dla świętego Mikołaja
C: Dla kolędników
D: Dla księdza
POPRAWNA: A
W: Puste nakrycie zostawia się dla zbłąkanego wędrowca lub niespodziewanego gościa. Ma przypominać, że w Wigilię nikt nie powinien być sam.

P: Jak nazywa się uroczysta msza odprawiana o północy z 24 na 25 grudnia?
A: Roraty
B: Rezurekcja
C: Nieszpory
D: Pasterka
POPRAWNA: D
W: Pasterka to msza o północy. Jej nazwa przypomina pasterzy, którzy jako pierwsi przyszli powitać Jezusa.

P: Jakie drzewko stroimy w domach na święta Bożego Narodzenia?
A: Brzozę
B: Choinkę
C: Wierzbę
D: Palmę
POPRAWNA: B
W: Na święta stroimy choinkę, zwykle świerk, jodłę lub sosnę. Zielone drzewko symbolizuje życie, które trwa mimo zimy.

P: Jaka ryba jest najpopularniejszym daniem wigilijnym w Polsce?
A: Łosoś
B: Dorsz
C: Karp
D: Pstrąg
POPRAWNA: C
W: Karp to najpopularniejsza ryba wigilijna w Polsce. Podaje się go smażonego albo w galarecie.

P: Jaki barszcz podaje się najczęściej na Wigilię?
A: Czerwony
B: Biały
C: Ukraiński
D: Zielony
POPRAWNA: A
W: Na Wigilię podaje się zwykle czerwony barszcz z buraków, czysty i klarowny.

P: Co tradycyjnie podaje się do wigilijnego barszczu czerwonego?
A: Kluski śląskie
B: Kopytka
C: Knedle
D: Uszka
POPRAWNA: D
W: Do barszczu podaje się uszka, czyli małe pierożki zlepione w kształt ucha.

P: Czym najczęściej nadziewa się wigilijne uszka?
A: Mięsem mielonym
B: Grzybami
C: Serem i ziemniakami
D: Owocami
POPRAWNA: B
W: Wigilijne uszka nadziewa się najczęściej suszonymi grzybami, czasem z kapustą.

P: Jak nazywają się tradycyjne pieśni o narodzeniu Jezusa?
A: Suplikacje
B: Gorzkie żale
C: Kolędy
D: Psalmy
POPRAWNA: C
W: Kolędy to pieśni o narodzeniu Jezusa, a polskich kolęd jest bardzo wiele. Śpiewa się je od Wigilii.

P: Kim był święty Mikołaj?
A: Biskupem
B: Królem
C: Rycerzem
D: Pustelnikiem z Laponii
POPRAWNA: A
W: Święty Mikołaj był biskupem w mieście Mira w dzisiejszej Turcji. Słynął z dobroci i potajemnego obdarowywania biednych.

P: Którego dnia obchodzimy mikołajki?
A: 1 grudnia
B: 13 grudnia
C: 24 grudnia
D: 6 grudnia
POPRAWNA: D
W: Mikołajki obchodzimy 6 grudnia, w dniu wspomnienia świętego Mikołaja. Dzieci dostają wtedy drobne prezenty.

P: Jaki napój z suszonych owoców tradycyjnie podaje się do wieczerzy wigilijnej?
A: Kakao
B: Kompot z suszu
C: Lemoniadę
D: Kisiel
POPRAWNA: B
W: Kompot z suszu gotuje się z suszonych śliwek, jabłek i gruszek. Pomaga w trawieniu obfitej kolacji.

P: Jak nazywa się zawijane ciasto drożdżowe z masą makową?
A: Sernik
B: Szarlotka
C: Makowiec
D: Babka
POPRAWNA: C
W: Makowiec to zwijane ciasto drożdżowe z masą makową. Mak symbolizował dawniej dostatek i urodzaj.

P: Z jakiego miasta słyną tradycyjne polskie pierniki?
A: Z Torunia
B: Z Gniezna
C: Z Zakopanego
D: Z Olsztyna
POPRAWNA: A
W: Toruń słynie z pierników od średniowiecza. Jest tam nawet Muzeum Toruńskiego Piernika.

P: W jakim mieście według Ewangelii urodził się Jezus?
A: W Nazarecie
B: W Jerozolimie
C: W Kafarnaum
D: W Betlejem
POPRAWNA: D
W: Jezus urodził się w Betlejem, małym mieście w Judei, w dzisiejszej Palestynie.

P: Gdzie Maryja położyła nowo narodzonego Jezusa?
A: W kołysce
B: W żłobie
C: W wiklinowym koszu
D: W łóżeczku
POPRAWNA: B
W: Maryja położyła Jezusa w żłobie, czyli korycie, z którego jadły zwierzęta. Nie było dla nich miejsca w gospodzie.

P: Jak mieli na imię Maryja i jej mąż, opiekun Jezusa?
A: Maryja i Jakub
B: Maryja i Piotr
C: Maryja i Józef
D: Maryja i Jan
POPRAWNA: C
W: Matka Jezusa to Maryja, a jej mąż, opiekun Jezusa, to święty Józef, z zawodu cieśla.

P: Kto według Ewangelii jako pierwszy przybył pokłonić się nowo narodzonemu Jezusowi?
A: Pasterze
B: Trzej Królowie
C: Król Herod
D: Rzymscy żołnierze
POPRAWNA: A
W: Pierwsi przybyli pasterze, którzy pilnowali stad w pobliżu Betlejem. Anioł ogłosił im radosną nowinę.

P: Ilu Mędrców ze Wschodu przybyło według tradycji do Betlejem?
A: Dwóch
B: Czterech
C: Siedmiu
D: Trzech
POPRAWNA: D
W: Ewangelia nie podaje liczby Mędrców. Tradycja mówi o trzech, bo przynieśli trzy dary.

P: Jakie dary przynieśli Jezusowi Mędrcy ze Wschodu?
A: Chleb, wino i sól
B: Złoto, kadzidło i mirrę
C: Srebro, perły i jedwab
D: Miód, oliwę i owoce
POPRAWNA: B
W: Złoto oznaczało, że Jezus jest królem, kadzidło, że jest Bogiem, a mirra (wonna żywica) zapowiadała Jego cierpienie.

P: Co według Ewangelii prowadziło Mędrców ze Wschodu do Betlejem?
A: Anioł
B: Głos z nieba
C: Gwiazda
D: Pasterze
POPRAWNA: C
W: Mędrców prowadziła gwiazda, która zatrzymała się nad miejscem narodzenia Jezusa.

P: Jak według tradycji mieli na imię Trzej Królowie?
A: Kacper, Melchior i Baltazar
B: Piotr, Paweł i Jan
C: Jakub, Józef i Szymon
D: Kacper, Mikołaj i Baltazar
POPRAWNA: A
W: Imiona Kacper, Melchior i Baltazar nie pochodzą z Ewangelii, lecz z tradycji, która powstała kilkaset lat później.

P: Którego dnia obchodzimy święto Trzech Króli?
A: 1 stycznia
B: 2 lutego
C: 26 grudnia
D: 6 stycznia
POPRAWNA: D
W: Święto Trzech Króli, czyli Objawienie Pańskie, obchodzimy 6 stycznia.

P: Co pisze się kredą na drzwiach w święto Trzech Króli?
A: Imiona domowników
B: Litery K+M+B i bieżący rok
C: Słowo „Pokój”
D: Znak krzyża i datę urodzin
POPRAWNA: B
W: W święto Trzech Króli pisze się poświęconą kredą na drzwiach litery K+M+B i bieżący rok. To prośba o błogosławieństwo dla domu.

P: Co robią kolędnicy?
A: Sprzedają choinki
B: Pieką pierniki dla sąsiadów
C: Chodzą od domu do domu i śpiewają kolędy
D: Przynoszą dzieciom prezenty
POPRAWNA: C
W: Kolędnicy chodzą po domach z kolędami i życzeniami, a w zamian dostają słodycze lub datki.

P: Co tradycyjnie niosą kolędnicy na długim kiju?
A: Gwiazdę
B: Latarnię
C: Dzwon
D: Choinkę
POPRAWNA: A
W: Kolędnicy niosą na kiju gwiazdę, często obrotową i podświetloną. Przypomina gwiazdę, która prowadziła Mędrców.

P: Jak nazywa się przedstawienie o narodzeniu Jezusa, wystawiane np. w szkołach?
A: Dożynki
B: Andrzejki
C: Misterium
D: Jasełka
POPRAWNA: D
W: Jasełka to przedstawienie o narodzeniu Jezusa z udziałem Maryi, Józefa, aniołów, pasterzy i Trzech Króli.

P: Jak nazywa się makieta stajenki betlejemskiej z figurkami Świętej Rodziny?
A: Kapliczka
B: Szopka
C: Ołtarzyk
D: Stroik
POPRAWNA: B
W: Szopka to makieta stajenki z figurkami Świętej Rodziny, pasterzy i zwierząt. Tradycję szopek rozpowszechnił święty Franciszek z Asyżu.

P: Ile niedziel liczy Adwent?
A: Dwie
B: Trzy
C: Cztery
D: Sześć
POPRAWNA: C
W: Adwent obejmuje cztery niedziele przed Bożym Narodzeniem. Zaczyna się pod koniec listopada albo na początku grudnia.

P: Co robi się z wieńcem adwentowym w każdą kolejną niedzielę Adwentu?
A: Zapala się kolejną świecę
B: Dokłada się nową gałązkę
C: Przenosi się go do innego pokoju
D: Zawiesza się na nim bombkę
POPRAWNA: A
W: Na wieńcu adwentowym są cztery świece, a w każdą niedzielę Adwentu zapala się o jedną więcej. Gdy palą się wszystkie, święta są tuż-tuż.

P: Jak nazywają się wczesne msze odprawiane w Adwencie?
A: Pasterki
B: Nieszpory
C: Gorzkie żale
D: Roraty
POPRAWNA: D
W: Roraty to msze ku czci Maryi, odprawiane w Adwencie wcześnie rano albo wieczorem. Zaczynają się w ciemnym kościele.

P: Z czym dzieci tradycyjnie przychodzą na roraty?
A: Z dzwoneczkami
B: Z lampionami
C: Z gałązkami jodły
D: Z opłatkiem
POPRAWNA: B
W: Dzieci przychodzą na roraty z lampionami. Światło symbolizuje oczekiwanie na Jezusa, który jest „światłością świata”.

P: Jak nazywa się okres przygotowania do świąt Bożego Narodzenia?
A: Wielki Post
B: Karnawał
C: Adwent
D: Okres zwykły
POPRAWNA: C
W: Adwent, od łacińskiego „adventus”, czyli „przyjście”, to czas oczekiwania i przygotowania do świąt.

P: Którego świętego wspominamy w drugi dzień świąt, 26 grudnia?
A: Świętego Szczepana
B: Świętego Mikołaja
C: Świętego Józefa
D: Świętego Stanisława
POPRAWNA: A
W: 26 grudnia wspominamy świętego Szczepana, pierwszego chrześcijańskiego męczennika.

P: Kto według ludowego podania mówi ludzkim głosem o północy w Wigilię?
A: Choinki
B: Kolędnicy
C: Gwiazdy
D: Zwierzęta
POPRAWNA: D
W: Według ludowego podania zwierzęta mówią ludzkim głosem o północy w Wigilię. Dlatego dostawały wtedy opłatek i lepsze jedzenie.

P: Co według przesądu warto włożyć do portfela po Wigilii, aby nie brakowało pieniędzy?
A: Kawałek opłatka
B: Łuskę karpia
C: Źdźbło siana
D: Igłę z choinki
POPRAWNA: B
W: Łuska karpia w portfelu ma przynieść pieniądze przez cały rok. Przypomina srebrną monetę.

P: Jak brzmi dalszy ciąg początku kolędy: „Wśród nocnej ciszy…”?
A: …gwiazdy świecą
B: …pasterze śpią
C: …głos się rozchodzi
D: …anioł śpiewa
POPRAWNA: C
W: „Wśród nocnej ciszy głos się rozchodzi” to jedna z najstarszych polskich kolęd, znana od XVIII wieku.

P: Jak brzmi dalszy ciąg początku kolędy: „Bóg się rodzi, moc…”?
A: …truchleje
B: …się wzmaga
C: …zwycięża
D: …przemija
POPRAWNA: A
W: „Bóg się rodzi, moc truchleje” to początek kolędy Franciszka Karpińskiego. „Truchleje” znaczy „drży ze strachu”.

P: Który z tych utworów jest kolędą?
A: „Rota”
B: „Mazurek Dąbrowskiego”
C: „Góralu, czy ci nie żal”
D: „Lulajże, Jezuniu”
POPRAWNA: D
W: „Lulajże, Jezuniu” to kolęda-kołysanka. Jej melodię wykorzystał Fryderyk Chopin w jednym ze swoich utworów.

P: Kto „przybieżał do Betlejem” w znanej kolędzie?
A: Królowie
B: Pasterze
C: Aniołowie
D: Rybacy
POPRAWNA: B
W: W kolędzie „Przybieżeli do Betlejem pasterze” pasterze przychodzą do Jezusa i grają mu na lirach.

P: Jak brzmi dalszy ciąg początku kolędy: „Dzisiaj w Betlejem, dzisiaj w Betlejem, wesoła…”?
A: …zabawa
B: …gromada
C: …nowina
D: …kraina
POPRAWNA: C
W: „Dzisiaj w Betlejem wesoła nowina” to radosna kolęda o tym, że Panna Maryja porodziła Syna.

P: Dokąd zaprasza kolęda „Pójdźmy wszyscy do…”?
A: Do stajenki
B: Do kościoła
C: Do Betlejem
D: Do żłóbka
POPRAWNA: A
W: „Pójdźmy wszyscy do stajenki” zaprasza do Jezusa i Maryi w betlejemskiej stajence.

P: Jaki kolor dominuje w stroju świętego Mikołaja?
A: Zielony
B: Niebieski
C: Biały
D: Czerwony
POPRAWNA: D
W: Mikołaj nosi czerwony strój z białym futerkiem. Ten wygląd spopularyzowały w XX wieku reklamy i ilustracje.

P: Czym według popularnych opowieści podróżuje święty Mikołaj?
A: Karetą
B: Saniami
C: Balonem
D: Na koniu
POPRAWNA: B
W: Mikołaj według opowieści podróżuje saniami ciągniętymi przez renifery, które potrafią latać.

P: W jakiej krainie według popularnej legendy mieszka święty Mikołaj?
A: Na Islandii
B: Na Alasce
C: W Laponii
D: Na Grenlandii
POPRAWNA: C
W: Według popularnej legendy Mikołaj mieszka w Laponii w Finlandii. W Rovaniemi jest nawet jego wioska dla turystów.

P: Jak nazywają się szklane kule wieszane na choince?
A: Bombki
B: Bańki mydlane
C: Kulki
D: Paciorki
POPRAWNA: A
W: Bombki to szklane kule na choinkę, wydmuchiwane i ręcznie malowane. Polska słynie z ich produkcji.

P: Co zwykle umieszcza się na samym czubku choinki?
A: Jabłko
B: Dzwonek
C: Świecę
D: Gwiazdę lub szpic
POPRAWNA: D
W: Na czubku choinki zwykle umieszcza się gwiazdę albo szpic. Gwiazda przypomina Gwiazdę Betlejemską.

P: Kiedy w większości polskich domów otwiera się prezenty świąteczne?
A: Rano 25 grudnia
B: W Wigilię po kolacji
C: 6 stycznia
D: W Sylwestra
POPRAWNA: B
W: W większości polskich domów prezenty otwiera się w Wigilię po kolacji. W wielu innych krajach robi się to rano 25 grudnia.

P: Jak potocznie nazywamy prezenty wręczane w Wigilię?
A: Andrzejki
B: Walentynki
C: Gwiazdka
D: Zajączek
POPRAWNA: C
W: Prezenty wręczane w Wigilię nazywamy gwiazdką, bo daje się je po ukazaniu się pierwszej gwiazdki.

P: Jaki film od lat emitowany jest w polskiej telewizji w czasie świąt i stał się świąteczną tradycją?
A: „Kevin sam w domu”
B: „Krzyżacy”
C: „Potop”
D: „Titanic”
POPRAWNA: A
W: Film „Kevin sam w domu” z 1990 roku od lat pokazuje się w polskiej telewizji w święta i stał się częścią tradycji.

P: Jaka zasada tradycyjnie dotyczy potraw wigilijnych?
A: Muszą być na ostro
B: Muszą być na zimno
C: Muszą być z ziemniaków
D: Są bezmięsne
POPRAWNA: D
W: Wigilia była dniem postu, dlatego na stole są potrawy bezmięsne: ryby, grzyby, kapusta, mak i pierogi.

P: Która zupa, obok barszczu czerwonego, jest najczęściej podawana w Wigilię?
A: Pomidorowa
B: Grzybowa
C: Ogórkowa
D: Żurek
POPRAWNA: B
W: Obok barszczu najczęściej podaje się zupę grzybową z suszonych grzybów leśnych, czasem z łazankami.

P: Jakie nadzienie mają najczęściej pierogi wigilijne?
A: Mięso
B: Ser z ziemniakami
C: Kapustę z grzybami
D: Jagody
POPRAWNA: C
W: Pierogi wigilijne nadziewa się zwykle kapustą kiszoną z grzybami. Są też ruskie i z innymi farszami.

P: Jaką rybę podaje się w Wigilię w oleju, w śmietanie albo w occie?
A: Śledzia
B: Szczupaka
C: Tuńczyka
D: Węgorza
POPRAWNA: A
W: Śledź to tania i lubiana ryba, która od wieków gości na postnym stole. Podaje się go w oleju, śmietanie lub occie.

P: Z czego wypieka się opłatek?
A: Z mąki, mleka i jajek
B: Z mąki i miodu
C: Z mąki kukurydzianej i cukru
D: Z mąki i wody
POPRAWNA: D
W: Opłatek wypieka się tylko z mąki i wody między gorącymi żelaznymi formami, które odbijają na nim obrazki.

P: Co tradycyjnie robi się po wieczerzy wigilijnej?
A: Ubiera się choinkę
B: Śpiewa się kolędy
C: Puszcza się fajerwerki
D: Chodzi się na kulig
POPRAWNA: B
W: Po wieczerzy śpiewa się kolędy, otwiera prezenty, a wiele osób idzie potem na Pasterkę.

P: Jak nazywa się roślina doniczkowa z czerwonymi liśćmi, kojarzona ze świętami?
A: Storczyk
B: Fiołek afrykański
C: Gwiazda betlejemska
D: Kaktus
POPRAWNA: C
W: Gwiazda betlejemska ma czerwone liście (przykwiatki) ułożone w kształt gwiazdy. Pochodzi z Meksyku.

P: Pod gałązką jakiej rośliny zgodnie ze zwyczajem całują się zakochani?
A: Jemioły
B: Ostrokrzewu
C: Bluszczu
D: Jałowca
POPRAWNA: A
W: Całowanie się pod jemiołą przyszło do nas z Anglii. Jemioła od dawna uchodzi za roślinę przynoszącą szczęście.

P: Jakie ozdoby choinkowe dzieci najczęściej robią same z pasków kolorowego papieru?
A: Bombki
B: Lampki
C: Szpice
D: Łańcuchy
POPRAWNA: D
W: Łańcuchy z pasków kolorowego papieru, sklejonych w ogniwa, to najprostsza ozdoba, jaką dzieci robią same.

P: Która z tych postaci zwykle NIE występuje w grupie kolędników?
A: Anioł
B: Pirat
C: Diabeł
D: Śmierć
POPRAWNA: B
W: W grupie kolędników występują m.in. Herod, anioł, diabeł, Śmierć, turoń i gwiazdor. Pirata wśród nich nie ma.

P: Jak nazywa się wigilijne danie z kapusty kiszonej i grochu?
A: Bigos
B: Kapuśniak
C: Groch z kapustą
D: Łazanki
POPRAWNA: C
W: Groch z kapustą to tradycyjne, sycące danie z kapusty kiszonej i grochu. Często doprawia się je grzybami.

P: Gdzie w wielu polskich domach trzymano żywego karpia przed Wigilią?
A: W wannie
B: W akwarium w szkole
C: Na balkonie w śniegu
D: W beczce w piwnicy
POPRAWNA: A
W: Kiedyś żywe karpie kupowano kilka dni przed Wigilią i trzymano w wannie, by były świeże. Dziś wiele osób z tego rezygnuje.

P: Co dzieci piszą do świętego Mikołaja przed świętami?
A: Wiersz
B: Wypracowanie
C: Kartkę z życzeniami dla rodziców
D: List z prośbą o prezent
POPRAWNA: D
W: Dzieci piszą listy do Mikołaja z prośbą o prezenty. Kładą je na parapecie albo wysyłają pocztą.

P: Jak ma na imię renifer świętego Mikołaja z czerwonym, świecącym nosem?
A: Kometek
B: Rudolf
C: Błyskawiczek
D: Fircyk
POPRAWNA: B
W: Renifer Rudolf ma czerwony, świecący nos, który oświetla drogę saniom w mglistą noc.

P: Jakie zwierzęta tradycyjnie przedstawia się w szopce tuż przy żłóbku?
A: Koń i pies
B: Kot i mysz
C: Wół i osioł
D: Lew i baranek
POPRAWNA: C
W: W szopce przy żłóbku przedstawia się wołu i osła. Ich oddech miał ogrzewać nowo narodzonego Jezusa.

P: Jak nazywa się kalendarz z okienkami, w którym codziennie otwiera się jedno okienko aż do Wigilii?
A: Adwentowy
B: Liturgiczny
C: Gregoriański
D: Ścienny
POPRAWNA: A
W: Kalendarz adwentowy ma okienka do otwierania każdego dnia aż do Wigilii. Zwykle kryją czekoladki albo obrazki.

P: Ile okienek ma najczęściej kalendarz adwentowy?
A: 12
B: 30
C: 31
D: 24
POPRAWNA: D
W: Kalendarz adwentowy ma najczęściej 24 okienka, od 1 do 24 grudnia.

P: Które przyprawy nazywamy korzennymi i dodajemy do pierników?
A: Pieprz, sól i bazylię
B: Cynamon, goździki i imbir
C: Oregano, tymianek i majeranek
D: Koperek, pietruszkę i szczypiorek
POPRAWNA: B
W: Przyprawy korzenne to m.in. cynamon, goździki, imbir, gałka muszkatołowa i kardamon. Nadają piernikom ciepły, aromatyczny smak.

P: Kto według Ewangelii ogłosił pasterzom narodzenie Jezusa?
A: Król Herod
B: Trzej Królowie
C: Anioł
D: Prorok Izajasz
POPRAWNA: C
W: Anioł ogłosił pasterzom, że w Betlejem narodził się Zbawiciel. Potem dołączyły do niego zastępy aniołów śpiewające „Chwała na wysokości Bogu”.

P: Jak nazywał się król, który według Ewangelii kazał zabić dzieci w Betlejem?
A: Herod
B: Dawid
C: Salomon
D: Saul
POPRAWNA: A
W: Król Herod bał się nowo narodzonego „Króla Żydowskiego” i kazał zabić chłopców w Betlejem. Święta Rodzina uciekła wtedy do Egiptu.

P: Jak nazywa się okres zabaw i balów, który zaczyna się po świętach Bożego Narodzenia?
A: Adwent
B: Wielki Post
C: Post ścisły
D: Karnawał
POPRAWNA: D
W: Karnawał to czas zabaw i balów. Zaczyna się po świętach (zwykle od Trzech Króli) i trwa do Środy Popielcowej.

P: Jak kończy się przysłowie: „Jaka Wigilia, taki…”?
A: …cały tydzień
B: …cały rok
C: …i Sylwester
D: …nowy dom
POPRAWNA: B
W: Przysłowie „Jaka Wigilia, taki cały rok” zachęca, by tego dnia być miłym i zgodnym, bo tak ma wyglądać cały rok.

P: Jakiego koloru jest tradycyjnie obrus na wigilijnym stole?
A: Czerwonego
B: Zielonego
C: Białego
D: Złotego
POPRAWNA: C
W: Biały obrus oznacza czystość i świąteczny nastrój. Pod nim kładzie się sianko.

P: Co według żartobliwej tradycji dostają od Mikołaja niegrzeczne dzieci?
A: Rózgę
B: Pustą skarpetę
C: Węgiel w pudełku
D: Kartkę z upomnieniem
POPRAWNA: A
W: Rózga to żartobliwa „nagroda” dla niegrzecznych dzieci. Ma zachęcić je do poprawy.

P: Gdzie w Polsce święty Mikołaj zostawia prezenty w nocy z 5 na 6 grudnia?
A: W skrzynce na listy
B: Na parapecie
C: Na wycieraczce
D: Pod poduszką lub w bucie
POPRAWNA: D
W: W nocy z 5 na 6 grudnia Mikołaj zostawia drobne prezenty pod poduszką albo w wyczyszczonym bucie.

P: Jak nazywa się świąteczna dekoracja stołu z gałązek iglaków, szyszek i świecy?
A: Wianek
B: Stroik
C: Bukiet
D: Pająk
POPRAWNA: B
W: Stroik to świąteczna dekoracja z gałązek świerku lub jodły, szyszek, wstążek i świecy, ustawiana na stole lub drzwiach.

P: Które z tych drzew NIE jest typową choinką?
A: Świerk
B: Jodła
C: Dąb
D: Sosna
POPRAWNA: C
W: Choinką bywa świerk, jodła albo sosna, czyli drzewo iglaste. Dąb jest liściasty i zimą traci liście.

P: Jak nazywa się zwyczaj odwiedzania przez księdza domów parafian w okresie po Bożym Narodzeniu?
A: Kolęda
B: Pielgrzymka
C: Procesja
D: Odpust
POPRAWNA: A
W: Po Bożym Narodzeniu ksiądz odwiedza domy parafian z błogosławieństwem. Taką wizytę też nazywamy kolędą.

P: Ile dni dzieli mikołajki (6 grudnia) od Wigilii (24 grudnia)?
A: 12
B: 14
C: 20
D: 18
POPRAWNA: D
W: Od 6 do 24 grudnia jest 18 dni, bo 24 − 6 = 18.

P: Kogo przedstawiają główne figurki w szopce bożonarodzeniowej?
A: Trzech Apostołów
B: Świętą Rodzinę
C: Świętego Mikołaja i elfy
D: Proroków
POPRAWNA: B
W: Główne figurki szopki to Święta Rodzina: Maryja, Józef i Dzieciątko Jezus. Obok stoją pasterze, Trzej Królowie i zwierzęta.

P: Jakiego koloru jest opłatek, którym dzielą się ludzie przy wigilijnym stole?
A: Różowego
B: Żółtego
C: Białego
D: Zielonego
POPRAWNA: C
W: Ludzie dzielą się białym opłatkiem, a kolorowy, np. różowy, był dawniej przeznaczony dla zwierząt.

P: Czyje narodziny świętujemy w Boże Narodzenie?
A: Jezusa
B: Świętego Mikołaja
C: Świętego Józefa
D: Świętego Jana Chrzciciela
POPRAWNA: A
W: W Boże Narodzenie świętujemy narodziny Jezusa Chrystusa.

P: W jakim budynku według tradycji urodził się Jezus?
A: W pałacu
B: W gospodzie
C: W świątyni
D: W stajence
POPRAWNA: D
W: Według tradycji Jezus urodził się w stajence albo w grocie, w której trzymano zwierzęta.

P: Jakie ozdoby wycina się z białego papieru i przykleja na okna?
A: Serduszka
B: Śnieżynki
C: Motylki
D: Liście
POPRAWNA: B
W: Śnieżynki wycina się z białego papieru złożonego kilka razy, więc wychodzą symetryczne jak prawdziwe płatki śniegu.

P: Które polskie miasto słynie z kolorowych, strzelistych szopek bożonarodzeniowych?
A: Gdańsk
B: Wrocław
C: Kraków
D: Lublin
POPRAWNA: C
W: Kraków słynie z kolorowych, strzelistych szopek ozdobionych błyszczącymi folijkami i wzorowanych na krakowskich zabytkach.

P: Co składamy sobie nawzajem, łamiąc się opłatkiem?
A: Życzenia
B: Prezenty
C: Obietnice poprawy
D: Pocałunki w rękę
POPRAWNA: A
W: Łamiąc się opłatkiem, składamy sobie życzenia zdrowia, szczęścia i pomyślności na nowy rok.

P: Jakie ciasto korzenne z miodem piecze się często na święta, nawet kilka tygodni wcześniej?
A: Biszkopt
B: Sernik
C: Drożdżówkę
D: Piernik
POPRAWNA: D
W: Piernik z miodem i przyprawami korzennymi piecze się nawet kilka tygodni przed świętami, żeby zmiękł i dojrzał.

P: Jaki fragment czyta się często przy stole przed wieczerzą wigilijną?
A: Fragment „Pana Tadeusza”
B: Fragment Ewangelii o narodzeniu Jezusa
C: Fragment kalendarza
D: Fragment listu od Mikołaja
POPRAWNA: B
W: Przed wieczerzą często czyta się fragment Ewangelii świętego Łukasza o narodzeniu Jezusa w Betlejem.

P: W jakiej porze roku obchodzimy w Polsce Boże Narodzenie?
A: Jesienią
B: Wiosną
C: Zimą
D: Latem
POPRAWNA: C
W: Boże Narodzenie obchodzimy zimą. Astronomiczna zima zaczyna się około 21–22 grudnia.

P: Gdzie zwykle kładzie się prezenty w Wigilię?
A: Pod choinką
B: W lodówce
C: Na strychu
D: W szafie
POPRAWNA: A
W: Prezenty kładzie się pod choinką i otwiera po wieczerzy wigilijnej.

P: Które z tych dań NIE jest tradycyjnie podawane w Wigilię?
A: Barszcz z uszkami
B: Karp smażony
C: Pierogi z kapustą
D: Kotlet schabowy
POPRAWNA: D
W: Kotlet schabowy jest mięsny, a w Wigilię tradycyjnie nie je się mięsa. Pozostałe dania należą do wigilijnego menu.

P: Jak w kalendarzu kościelnym nazywa się święto 25 grudnia?
A: Objawienie Pańskie
B: Uroczystość Narodzenia Pańskiego
C: Wniebowstąpienie
D: Zwiastowanie Pańskie
POPRAWNA: B
W: 25 grudnia to Uroczystość Narodzenia Pańskiego, jedno z najważniejszych świąt chrześcijańskich.

P: Z jakich warzyw przygotowuje się barszcz czerwony?
A: Z marchwi
B: Z pomidorów
C: Z buraków
D: Z kapusty
POPRAWNA: C
W: Barszcz czerwony gotuje się z buraków, często na zakwasie z buraków, który nadaje mu kwaskowaty smak.

P: Które suszone owoce nadają kompotowi wigilijnemu charakterystyczny, dymny smak?
A: Wędzone śliwki
B: Rodzynki
C: Morele
D: Figi
POPRAWNA: A
W: Wędzone śliwki dają kompotowi charakterystyczny, dymny smak i ciemny kolor.

P: Co polscy harcerze co roku przynoszą z Betlejem i przekazują dalej przed świętami?
A: Garść ziemi
B: Kamień z groty
C: Kawałek drewna ze żłobu
D: Płomień – Betlejemskie Światło Pokoju
POPRAWNA: D
W: Betlejemskie Światło Pokoju to płomień zapalony w Grocie Narodzenia w Betlejem. Harcerze przekazują go z miasta do miasta jako znak pokoju.



# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: Co oznacza łacińskie słowo „vigilia”, od którego pochodzi nazwa Wigilii?
A: Ucztę
B: Czuwanie
C: Gwiazdę
D: Narodziny
POPRAWNA: B
W: Vigilia to po łacinie „czuwanie”. W Wigilię czuwamy w oczekiwaniu na narodziny Jezusa.

P: Kto tradycyjnie przynosi prezenty w Wigilię w Wielkopolsce?
A: Gwiazdor
B: Dziadek Mróz
C: Aniołek
D: Dzieciątko
POPRAWNA: A
W: W Wielkopolsce, na Kujawach i Pomorzu prezenty przynosi Gwiazdor, brodata postać w kożuchu, czasem z rózgą.

P: Kto według tradycji przynosi prezenty w Wigilię na Górnym Śląsku?
A: Gwiazdor
B: Dziadek Mróz
C: Dzieciątko
D: Szopkarz
POPRAWNA: C
W: Na Górnym Śląsku prezenty przynosi Dzieciątko, czyli mały Jezus. Dzieci często nie widzą go, tylko słyszą dzwonek.

P: Kto według tradycji przynosi dzieciom prezenty w Wigilię w Małopolsce?
A: Gwiazdor
B: Aniołek
C: Turoń
D: Dziadek Mróz
POPRAWNA: B
W: W Małopolsce prezenty w Wigilię przynosi Aniołek. To tradycja związana z aniołami z betlejemskiej nocy.

P: Komu według tradycji daje się kolorowy (np. różowy) opłatek?
A: Zwierzętom gospodarskim
B: Dzieciom
C: Księdzu
D: Kolędnikom
POPRAWNA: A
W: Kolorowy opłatek dawano zwierzętom gospodarskim, by podziękować im za pracę i zapewnić zdrowie w nowym roku.

P: Jakie owoce wieszano dawniej na choinkach jako ozdobę?
A: Banany
B: Cytryny
C: Śliwki
D: Jabłka
POPRAWNA: D
W: Dawniej na choinkach wieszano jabłka, orzechy i pierniki. Jabłka przypominały owoc z rajskiego drzewa.

P: Jakim stworem z rogami, przypominającym byka, przebierają się kolędnicy?
A: Koziołkiem
B: Turoniem
C: Smokiem
D: Niedźwiedziem
POPRAWNA: B
W: Turoń to kolędnicza postać z rogami i kłapiącym pyskiem. Jego taniec miał zapewnić urodzaj.

P: Czym różnią się pastorałki od kolęd?
A: Są śpiewane tylko w kościele
B: Są po łacinie
C: Są lżejsze, bardziej ludowe i swobodne w treści
D: Są śpiewane wyłącznie w Adwencie
POPRAWNA: C
W: Pastorałki to lżejsze, ludowe piosenki świąteczne, często żartobliwe, np. o pasterzach. Kolędy mają bardziej religijny charakter.

P: Od jakiego staropolskiego słowa pochodzi nazwa „jasełka”?
A: „Jasła” – żłób
B: „Jasny” – świetlisty
C: „Jasion” – drzewo
D: „Jaskółka” – ptak
POPRAWNA: A
W: Staropolskie słowo „jasła” znaczy „żłób”. Od niego pochodzi nazwa „jasełka”, czyli przedstawienie o narodzeniu Jezusa.

P: Jaką dawną, staropolską nazwą określano okres świąt Bożego Narodzenia?
A: Dziady
B: Kupała
C: Jare Święto
D: Gody
POPRAWNA: D
W: Godami nazywano dawniej okres świąt Bożego Narodzenia i Nowego Roku. Słowo „gody” oznaczało uroczystość i ucztę, stąd np. „gody weselne”.

P: Kogo według chrześcijańskiej tradycji symbolizuje 12 potraw wigilijnych?
A: Dwanaście plemion Izraela
B: Dwunastu apostołów
C: Dwunastu królów Polski
D: Dwunastu proroków
POPRAWNA: B
W: Dwanaście potraw symbolizuje dwunastu apostołów, a według innych wyjaśnień dwanaście miesięcy roku.

P: Co jest głównym składnikiem kutii?
A: Ryż i rodzynki
B: Kasza jęczmienna i grzyby
C: Pszenica, mak i miód
D: Ziemniaki i kapusta
POPRAWNA: C
W: Kutię przygotowuje się z gotowanej pszenicy, maku i miodu, często z bakaliami. Jest popularna na wschodzie Polski.

P: Czym jest „ryba po grecku”, popularne danie świąteczne?
A: Rybą pod warzywami w sosie pomidorowym
B: Rybą pieczoną z oliwkami i fetą
C: Rybą w cieście francuskim
D: Rybą duszoną w winie
POPRAWNA: A
W: Ryba po grecku to smażona ryba przykryta duszonymi warzywami (marchewką, pietruszką, cebulą) w sosie pomidorowym. Mimo nazwy to polskie danie.

P: Z którym regionem Polski kojarzą się makówki – deser z bułki, maku i bakalii?
A: Z Kaszubami
B: Z Podhalem
C: Z Mazurami
D: Ze Śląskiem
POPRAWNA: D
W: Makówki to śląski deser z czerstwej bułki przekładanej masą makową z bakaliami. Podaje się je na zimno.

P: Co oznacza według wróżby wyciągnięcie spod obrusu długiego, zielonego źdźbła siana?
A: Chorobę w rodzinie
B: Długie życie lub rychły ślub
C: Przeprowadzkę
D: Zgubę pieniędzy
POPRAWNA: B
W: Według wróżby długie, zielone źdźbło siana zapowiada długie życie, a pannie także rychły ślub. Krótkie i suche oznaczało coś odwrotnego.

P: Czym jest podłaźniczka?
A: Kolędnikiem z gwiazdą
B: Ciastem z miodem
C: Przystrojonym czubkiem jodły lub świerku zawieszonym u sufitu
D: Ozdobą z opłatka
POPRAWNA: C
W: Podłaźniczka to czubek jodły lub świerku zawieszony u sufitu i przystrojony jabłkami, orzechami i ozdobami z opłatka. To dawniejsza wersja choinki.

P: Kim był święty Szczepan, wspominany 26 grudnia?
A: Pierwszym męczennikiem chrześcijańskim
B: Biskupem krakowskim
C: Pierwszym papieżem
D: Jednym z Trzech Króli
POPRAWNA: A
W: Święty Szczepan był diakonem w Jerozolimie i za wiarę ukamienowano go. Uważa się go za pierwszego męczennika chrześcijaństwa.

P: Czym według tradycji obsypuje się ludzi w kościele w dniu świętego Szczepana?
A: Płatkami róż
B: Sianem
C: Pierniczkami
D: Owsem lub innym ziarnem
POPRAWNA: D
W: Obsypywanie owsem lub innym ziarnem w dniu świętego Szczepana przypomina kamienowanie świętego. Jednocześnie wróży urodzaj.

P: Jakie święto przypada 28 grudnia?
A: Świętego Józefa
B: Świętych Młodzianków
C: Świętej Rodziny
D: Matki Bożej Gromnicznej
POPRAWNA: B
W: 28 grudnia wspominamy Świętych Młodzianków, czyli dzieci z Betlejem zabite na rozkaz Heroda.

P: Do którego dnia zgodnie z polską tradycją śpiewa się kolędy?
A: Do 6 stycznia
B: Do 31 stycznia
C: Do 2 lutego
D: Do Wielkanocy
POPRAWNA: C
W: Kolędy śpiewa się zwyczajowo do 2 lutego, czyli do święta Ofiarowania Pańskiego (Matki Bożej Gromnicznej).

P: Kto napisał słowa kolędy „Bóg się rodzi”?
A: Franciszek Karpiński
B: Adam Mickiewicz
C: Jan Kochanowski
D: Ignacy Krasicki
POPRAWNA: A
W: „Bóg się rodzi” napisał poeta Franciszek Karpiński. Kolęda nazywana jest „polonezem koronacyjnym Boga”.

P: Z jakiego kraju pochodzi kolęda „Cicha noc”?
A: Z Polski
B: Z Włoch
C: Z Anglii
D: Z Austrii
POPRAWNA: D
W: „Cicha noc” powstała w 1818 roku w Austrii. Słowa napisał ksiądz Joseph Mohr, a muzykę organista Franz Xaver Gruber.

P: Na architekturze jakiego miasta wzorowane są tradycyjne szopki krakowskie?
A: Betlejem
B: Krakowa
C: Rzymu
D: Jerozolimy
POPRAWNA: B
W: Szopki krakowskie wzorowane są na krakowskich zabytkach, takich jak wieże kościoła Mariackiego i Wawel.

P: Na jaką listę w 2018 roku wpisano tradycję szopkarstwa krakowskiego?
A: Listę Siedmiu Cudów Świata
B: Listę Pomników Historii
C: Listę niematerialnego dziedzictwa kulturowego UNESCO
D: Księgę rekordów Guinnessa
POPRAWNA: C
W: W 2018 roku szopkarstwo krakowskie trafiło na listę niematerialnego dziedzictwa kulturowego UNESCO, jako pierwsza polska tradycja na tej liście.

P: Która stacja telewizyjna od lat pokazuje w święta film „Kevin sam w domu”?
A: Polsat
B: TVP Kultura
C: TVN
D: TV Puls
POPRAWNA: A
W: Polsat pokazuje „Kevina samego w domu” w święta od lat 90. Film co roku ogląda kilka milionów widzów.

P: Jak inaczej nazywa się gwiazdę betlejemską?
A: Amarylis
B: Grudnik
C: Ciemiernik
D: Poinsecja
POPRAWNA: D
W: Gwiazda betlejemska to poinsecja, nazwana tak od Joela Poinsetta, który przywiózł ją z Meksyku do USA.

P: Jaki kolor szat liturgicznych obowiązuje w Kościele katolickim w Adwencie?
A: Biały
B: Fioletowy
C: Zielony
D: Czerwony
POPRAWNA: B
W: W Adwencie kapłan nosi fioletowe szaty, co oznacza czas oczekiwania, pokuty i przygotowania.

P: Ku czci kogo odprawiane są roraty?
A: Świętego Józefa
B: Świętego Mikołaja
C: Najświętszej Maryi Panny
D: Świętego Jana Chrzciciela
POPRAWNA: C
W: Roraty odprawia się ku czci Maryi, która oczekiwała narodzin Jezusa. Ich nazwa pochodzi od łacińskich słów „Rorate caeli”.

P: Kiedy Boże Narodzenie obchodzi większość wiernych Kościoła prawosławnego w Polsce?
A: 7 stycznia
B: 25 grudnia
C: 6 stycznia
D: 19 stycznia
POPRAWNA: A
W: Większość prawosławnych w Polsce liczy daty według kalendarza juliańskiego, dlatego Boże Narodzenie obchodzi 7 stycznia.

P: Od którego roku Wigilia jest w Polsce ustawowo dniem wolnym od pracy?
A: Od 1990
B: Od 2004
C: Od 2011
D: Od 2025
POPRAWNA: D
W: Wigilia jest ustawowo dniem wolnym od pracy od 2025 roku. Wcześniej wiele osób musiało tego dnia pracować.

P: Jak nazywają się kolędnicy, którzy odgrywają przedstawienie o królu Herodzie?
A: Szopkarze
B: Herody
C: Turonie
D: Draby
POPRAWNA: B
W: Herody to kolędnicy, którzy odgrywają przedstawienie o królu Herodzie. Występują w nim m.in. Herod, Żyd, diabeł, Śmierć i anioł.

P: Kto w przedstawieniu kolędników ścina na koniec króla Heroda?
A: Anioł
B: Żołnierz
C: Śmierć
D: Pasterz
POPRAWNA: C
W: Na końcu przedstawienia Śmierć ścina kosą okrutnego Heroda, a diabeł zabiera go do piekła. To kara za zło, które wyrządził.

P: Jaką słodką zupę z ryżem i rodzynkami podaje się w niektórych domach na Wigilię?
A: Migdałową
B: Owocową
C: Mleczną z makaronem
D: Czekoladową
POPRAWNA: A
W: Zupa migdałowa to słodka zupa na mleku z migdałami, ryżem i rodzynkami. Jest podawana zwłaszcza w niektórych regionach.

P: O kim opowiada kolęda „Mędrcy świata, monarchowie”?
A: O pasterzach
B: O aniołach
C: O Józefie
D: O Trzech Królach
POPRAWNA: D
W: „Mędrcy świata, monarchowie” opowiada o Trzech Królach, którzy podążają za gwiazdą do Betlejem.

P: Jak brzmi dalszy ciąg kolędy: „Gdy się Chrystus rodzi i na świat przychodzi, ciemna noc w jasności…”?
A: …gwiazd wiele zrodzi
B: …promienistej brodzi
C: …anioł nas prowadzi
D: …złotej się przechodzi
POPRAWNA: B
W: Kolęda mówi, że ciemna noc „brodzi” (tonie) w promienistej jasności. Tak opisuje blask, który rozjaśnił świat w chwili narodzin Jezusa.

P: Czego według ludowego przesądu nie należy robić w Wigilię, by nie brakowało niczego przez cały rok?
A: Śpiewać kolęd
B: Jeść ryb
C: Pożyczać rzeczy z domu
D: Ubierać choinki
POPRAWNA: C
W: Według przesądu, kto w Wigilię pożycza rzeczy z domu, ten „wynosi” dobrobyt i może mu czegoś brakować przez cały rok.

P: Kto według ludowej wróżby powinien jako pierwszy przekroczyć próg domu w święta, by przynieść szczęście?
A: Mężczyzna
B: Kobieta
C: Dziecko
D: Kominiarz
POPRAWNA: A
W: Według ludowej wróżby pierwszy gość mężczyzna w święta przynosił szczęście i zdrowie na cały rok.

P: Czym są tradycyjne „pająki” w polskich domach w czasie świąt?
A: Pierniczkami w kształcie pająków
B: Kolędnikami w czarnych strojach
C: Przesądem związanym z pierwszym gościem
D: Wiszącymi ozdobami ze słomy i bibuły
POPRAWNA: D
W: Pająki to wiszące ozdoby ze słomy, bibuły i grochu, przypominające żyrandole. Wiesza się je pod sufitem.

P: W którym stuleciu choinka upowszechniła się w polskich domach?
A: W XVI wieku
B: W XIX wieku
C: W XVII wieku
D: W XX wieku po II wojnie światowej
POPRAWNA: B
W: Choinka przyszła do Polski z Niemiec. W miastach upowszechniła się w XIX wieku, a na wsi jeszcze później.

P: Kto w czasach PRL miał zastąpić świętego Mikołaja jako postać przynosząca prezenty?
A: Gwiazdor
B: Pan Zima
C: Dziadek Mróz
D: Śnieżny Król
POPRAWNA: C
W: W PRL starano się zastąpić religijnego świętego Mikołaja Dziadkiem Mrozem, postacią z tradycji rosyjskiej.

P: Od kogo pochodzi nazwa „Pasterka”?
A: Od pasterzy, którzy przyszli do Betlejem
B: Od pastorałki
C: Od pastora
D: Od pasternaku podawanego na Wigilię
POPRAWNA: A
W: Nazwa „Pasterka” pochodzi od pasterzy, którzy jako pierwsi powitali Jezusa w nocy jego narodzin.

P: Kiedy tradycyjnie w polskich domach ubierano choinkę?
A: W pierwszą niedzielę Adwentu
B: 6 grudnia
C: 25 grudnia
D: W Wigilię, 24 grudnia
POPRAWNA: D
W: Choinkę tradycyjnie ubierano w Wigilię rano, a stała zwykle do Trzech Króli lub do 2 lutego.

P: Od którego dnia tradycyjnie kolędnicy zaczynali chodzić po domach?
A: Od 6 grudnia
B: Od 26 grudnia
C: Od 1 stycznia
D: Od 2 lutego
POPRAWNA: B
W: Kolędnicy zaczynali chodzić po domach od 26 grudnia, czyli od dnia świętego Szczepana.

P: Kto zwykle rozpoczyna dzielenie się opłatkiem przy wigilijnym stole?
A: Najmłodsze dziecko
B: Gość
C: Gospodarz domu lub najstarsza osoba
D: Ten, kto pierwszy zobaczył gwiazdkę
POPRAWNA: C
W: Opłatkiem zwykle zaczyna się dzielić gospodarz domu lub najstarsza osoba przy stole. Pierwsze życzenia składa domownikom.

P: Kiedy odbywa się konkurs szopek krakowskich na Rynku Głównym w Krakowie?
A: W pierwszy czwartek grudnia
B: W Wigilię
C: 6 stycznia
D: W ostatnią niedzielę listopada
POPRAWNA: A
W: Konkurs szopek krakowskich odbywa się w pierwszy czwartek grudnia przy pomniku Adama Mickiewicza na Rynku Głównym.

P: Na kogo zbierają pieniądze kolędnicy misyjni?
A: Na remont kościoła
B: Na budowę szopki
C: Na ubogich emerytów
D: Na dzieci w krajach misyjnych
POPRAWNA: D
W: Kolędnicy misyjni zbierają pieniądze na pomoc dzieciom w krajach misyjnych w Afryce, Azji i Ameryce Południowej.

P: Jak nazywa się barwny przemarsz ulicami polskich miast w święto 6 stycznia?
A: Parada Mikołajów
B: Orszak Trzech Króli
C: Pochód Pasterzy
D: Marsz Gwiazdy
POPRAWNA: B
W: Orszak Trzech Króli to barwny pochód ulicami miast w święto 6 stycznia, z królami, aniołami i kolędami.

P: Z jakiego regionu pochodzi kolęda „Oj maluśki, maluśki”?
A: Z Kaszub
B: Z Mazowsza
C: Z Podhala
D: Z Wielkopolski
POPRAWNA: C
W: „Oj maluśki, maluśki” to kolęda góralska z Podhala, śpiewana z charakterystyczną gwarą.

P: Czym były Szczodre Gody u dawnych Słowian?
A: Świętem przesilenia zimowego
B: Świętem plonów
C: Świętem wiosny
D: Świętem zmarłych
POPRAWNA: A
W: Szczodre Gody to dawne słowiańskie święto przesilenia zimowego, gdy dzień zaczyna się wydłużać. Wiele jego zwyczajów przeszło do Bożego Narodzenia.

P: Z czym tradycyjnie podaje się w Wigilię kluski lub łazanki?
A: Z sosem grzybowym
B: Z serem żółtym
C: Z twarogiem
D: Z makiem
POPRAWNA: D
W: Kluski albo łazanki z makiem i miodem to słodkie danie wigilijne. Mak wróżył dobrobyt i spokojny sen.


# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: Jakiego koloru jest świeca zapalana w trzecią niedzielę Adwentu (niedzielę Gaudete)?
A: Złotego
B: Białego
C: Różowego
D: Czerwonego
POPRAWNA: C
W: W trzecią niedzielę Adwentu, Gaudete („Radujcie się”), zapala się świecę różową, bo radość ze zbliżających się świąt rośnie.

P: Od którego roku święto Trzech Króli (6 stycznia) jest w Polsce dniem wolnym od pracy?
A: Od 2011
B: Od 1989
C: Od 2004
D: Od 2019
POPRAWNA: A
W: Święto Trzech Króli zostało dniem wolnym od pracy w 2011 roku. Wcześniej nie było nim od 1960 roku.

P: W jakim okresie karp stał się powszechnym daniem wigilijnym w Polsce?
A: W czasach saskich
B: W okresie zaborów
C: W dwudziestoleciu międzywojennym
D: W czasach PRL
POPRAWNA: D
W: Karp stał się popularny w PRL, gdy hodowano go masowo w stawach i łatwo było go kupić. Wcześniej na Wigilię jadano raczej szczupaki, sandacze czy śledzie.

P: W którym utworze Fryderyk Chopin wykorzystał melodię kolędy „Lulajże, Jezuniu”?
A: W Polonezie As-dur
B: W Scherzu h-moll
C: W Mazurku a-moll
D: W Etiudzie „Rewolucyjnej”
POPRAWNA: B
W: Chopin wykorzystał melodię „Lulajże, Jezuniu” w środkowej części Scherza h-moll op. 20. To rzadki przykład cytatu kolędy w jego muzyce.

P: Z czego przygotowuje się śląską siemieniotkę?
A: Z maku
B: Z suszonych grzybów
C: Z siemienia konopnego
D: Z kaszy jaglanej
POPRAWNA: C
W: Siemieniotkę, zwaną też konopiotką, gotuje się z utłuczonego siemienia konopnego, czyli nasion konopi. To tradycyjna śląska zupa wigilijna.

P: Czym jest śląska moczka?
A: Deserem z piernika, bakalii i kompotu
B: Zupą rybną
C: Rodzajem pierogów z kapustą
D: Napojem z miodu i wody
POPRAWNA: A
W: Moczka to śląski wigilijny deser z rozmoczonego piernika, bakalii, suszonych owoców i kompotu. Ma gęstą konsystencję.

P: Czym są „światy” w dawnej polskiej tradycji świątecznej?
A: Rodzajem kolęd
B: Grupą kolędników
C: Świecami na wieńcu adwentowym
D: Ozdobami z opłatka wieszanymi pod sufitem
POPRAWNA: D
W: „Światy” to przestrzenne kule i gwiazdy z kolorowego opłatka wieszane pod sufitem. Symbolizowały świat i niebo.

P: Z jakiego miasta pochodził święty Mikołaj, biskup?
A: Z Aleksandrii
B: Z Miry w Licji
C: Z Antiochii
D: Z Betlejem
POPRAWNA: B
W: Święty Mikołaj był biskupem w Mirze w Licji, czyli w dzisiejszej Turcji, w IV wieku.

P: W jakim mieście spoczywa większość relikwii świętego Mikołaja?
A: W Rzymie
B: W Wiedniu
C: W Bari
D: W Krakowie
POPRAWNA: C
W: W 1087 roku żeglarze przewieźli relikwie świętego Mikołaja z Miry do włoskiego Bari, gdzie spoczywają w bazylice.

P: Co według najpopularniejszego wyjaśnienia oznacza napis K+M+B (C+M+B) na drzwiach?
A: Christus mansionem benedicat – niech Chrystus błogosławi temu domowi
B: Kacper, Melchior, Baltazar – wyłącznie imiona królów
C: Kościół Matki Bożej
D: Krzyż, Modlitwa, Błogosławieństwo
POPRAWNA: A
W: C+M+B to skrót łacińskiej modlitwy „Christus mansionem benedicat”, czyli „Niech Chrystus błogosławi temu domowi”. Litery kojarzą się też z imionami Mędrców.

P: Kto jest uważany za twórcę wieńca adwentowego?
A: Marcin Luter
B: Święty Franciszek z Asyżu
C: Papież Grzegorz Wielki
D: Johann Hinrich Wichern
POPRAWNA: D
W: Wieniec adwentowy wymyślił w 1839 roku niemiecki pastor Johann Hinrich Wichern dla dzieci z sierocińca. Wieniec miał wtedy wiele świec, po jednej na każdy dzień.

P: Od jakich łacińskich słów pochodzi nazwa „roraty”?
A: „Gloria in excelsis”
B: „Rorate caeli”
C: „Ave Maria”
D: „Adeste fideles”
POPRAWNA: B
W: Nazwa „roraty” pochodzi od pieśni „Rorate caeli desuper”, czyli „Spuśćcie rosę, niebiosa”.

P: Od jakiego łacińskiego słowa pochodzi wyraz „kolęda”?
A: „Collegium”
B: „Colonia”
C: „Calendae” – pierwszy dzień miesiąca
D: „Columba” – gołębica
POPRAWNA: C
W: „Kolęda” pochodzi od łacińskiego „calendae”, czyli pierwszego dnia miesiąca u Rzymian, kiedy obdarowywano się podarunkami.

P: Czym były szczodraki?
A: Bułeczkami lub pierożkami dawanymi kolędnikom
B: Darami dla księdza po kolędzie
C: Pieśniami śpiewanymi w Sylwestra
D: Ozdobami ze słomy
POPRAWNA: A
W: Szczodraki to drożdżowe bułeczki lub pierożki, którymi dawniej obdarowywano kolędników, zwłaszcza w okolicy Trzech Króli.

P: W którym roku odbył się pierwszy konkurs szopek krakowskich?
A: W 1918
B: W 1956
C: W 1989
D: W 1937
POPRAWNA: D
W: Pierwszy konkurs szopek krakowskich zorganizowano w 1937 roku. Po przerwie w czasie wojny wznowiono go w 1945 roku.

P: W rytmie jakiego tańca napisana jest kolęda „Bóg się rodzi”?
A: Mazurka
B: Poloneza
C: Krakowiaka
D: Walca
POPRAWNA: B
W: „Bóg się rodzi” ma rytm poloneza, uroczystego polskiego tańca. Dlatego brzmi tak dostojnie.

P: Komu tradycja przypisuje autorstwo słów kolędy „W żłobie leży”?
A: Janowi Kochanowskiemu
B: Mikołajowi Rejowi
C: Piotrowi Skardze
D: Franciszkowi Karpińskiemu
POPRAWNA: C
W: Słowa „W żłobie leży” tradycja przypisuje Piotrowi Skardze, kaznodziei z XVI–XVII wieku. Autorstwo nie jest jednak pewne.

P: Kto dawniej, zwłaszcza na wsi, roznosił opłatki po domach parafii przed świętami?
A: Organista
B: Sołtys
C: Kolędnicy
D: Kościelny dzwonnik z wójtem
POPRAWNA: A
W: Dawniej organista albo kościelny roznosił przed świętami opłatki po domach i dostawał za to drobny datek.

P: Jakim świętem kończy się w liturgii Kościoła katolickiego okres Bożego Narodzenia?
A: Objawieniem Pańskim
B: Ofiarowaniem Pańskim
C: Świętem Świętej Rodziny
D: Świętem Chrztu Pańskiego
POPRAWNA: D
W: Okres Bożego Narodzenia kończy się w liturgii świętem Chrztu Pańskiego, czyli w niedzielę po Trzech Królach.

P: Ile dni może trwać najdłuższy możliwy Adwent?
A: 24
B: 28
C: 30
D: 35
POPRAWNA: B
W: Adwent ma zawsze cztery niedziele, ale jego długość zależy od dnia tygodnia, w który wypada Boże Narodzenie. Najdłuższy trwa 28 dni (gdy 25 grudnia to niedziela), a najkrótszy 22 dni.

P: W którym roku Franciszek Karpiński wydał zbiór „Pieśni nabożne” z kolędą „Bóg się rodzi”?
A: W 1764
B: W 1830
C: W 1792
D: W 1815
POPRAWNA: C
W: Karpiński wydał „Pieśni nabożne” w 1792 roku. Znalazła się tam m.in. kolęda „Bóg się rodzi” i pieśń „Kiedy ranne wstają zorze”.

P: W której miejscowości znajduje się słynna, zabytkowa ruchoma szopka z setkami figurek?
A: W Wambierzycach
B: W Wieliczce
C: W Częstochowie
D: W Kalwarii Zebrzydowskiej
POPRAWNA: A
W: W Wambierzycach na Dolnym Śląsku jest zabytkowa ruchoma szopka z kilkuset figurkami, z których część się porusza.

P: W którym roku po raz pierwszy wykonano kolędę „Cicha noc”?
A: W 1648
B: W 1772
C: W 1901
D: W 1818
POPRAWNA: D
W: „Cicha noc” pierwszy raz zabrzmiała w Wigilię 1818 roku w kościele w Oberndorfie koło Salzburga.

P: Jak brzmi polska nazwa botaniczna rośliny zwanej gwiazdą betlejemską?
A: Ostrokrzew kolczasty
B: Wilczomlecz nadobny
C: Szlumbergera ścięta
D: Jemioła pospolita
POPRAWNA: B
W: Botaniczna nazwa gwiazdy betlejemskiej to wilczomlecz nadobny. Należy do rodziny wilczomleczowatych, a jej sok może podrażniać skórę.

P: Od nazwy jakiego zwierzęcia pochodzi nazwa kolędniczej postaci „turoń”?
A: Od tura
B: Od turkawki
C: Od tygrysa
D: Od turbota
POPRAWNA: A
W: Turoń pochodzi od tura, dzikiego bydła, które dawniej żyło w Polsce i wyginęło w XVII wieku.

TEMAT: Szkoła podstawowa – klasy 1–3
MUZYKA: szkola

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł) – materiał klasy 1
POZIOM: 1

P: Ile to jest 2 + 3?
A: 4
B: 5
C: 6
D: 23
POPRAWNA: B
W: Do 2 dodajemy 3, czyli liczymy dalej: 3, 4, 5. Wychodzi 5.

P: Ile to jest 7 − 4?
A: 2
B: 4
C: 3
D: 11
POPRAWNA: C
W: Od 7 odejmujemy 4, czyli cofamy się o 4: 6, 5, 4, 3. Zostaje 3.

P: Ile to jest 5 + 5?
A: 10
B: 55
C: 9
D: 0
POPRAWNA: A
W: 5 + 5 = 10, bo dwie dłonie po 5 palców to razem 10 palców.

P: Ile to jest 10 − 6?
A: 16
B: 3
C: 6
D: 4
POPRAWNA: D
W: Od 10 odejmujemy 6 i zostaje 4. Sprawdzamy: 4 + 6 = 10.

P: Ile to jest 8 + 6?
A: 12
B: 14
C: 15
D: 86
POPRAWNA: B
W: 8 + 6 liczymy przez 10: 8 + 2 = 10, potem dodajemy jeszcze 4. Wychodzi 14.

P: Ile to jest 15 − 7?
A: 7
B: 9
C: 8
D: 22
POPRAWNA: C
W: 15 − 7 liczymy przez 10: 15 − 5 = 10, potem odejmujemy jeszcze 2. Zostaje 8.

P: Ile to jest 9 + 9?
A: 18
B: 99
C: 17
D: 19
POPRAWNA: A
W: 9 + 9 to prawie 10 + 10 = 20, ale za każdym razem brakuje 1. Dlatego 20 − 2 = 18.

P: Ile to jest 20 − 5?
A: 25
B: 10
C: 14
D: 15
POPRAWNA: D
W: 20 − 5 = 15. Sprawdzamy: 15 + 5 = 20.

P: Ile to jest 12 + 8?
A: 18
B: 20
C: 22
D: 128
POPRAWNA: B
W: 12 + 8: najpierw 2 + 8 = 10, potem 10 + 10 = 20.

P: Która z tych liczb jest największa?
A: 17
B: 70
C: 71
D: 7
POPRAWNA: C
W: Najpierw patrzymy na dziesiątki: 70 i 71 mają ich po 7. Potem na jedności: 71 ma 1, a 70 ma 0, więc 71 jest największa.

P: Która z tych liczb jest najmniejsza?
A: 9
B: 12
C: 19
D: 21
POPRAWNA: A
W: Liczba 9 ma tylko jedną cyfrę, a pozostałe mają dwie. Dlatego 9 jest najmniejsza.

P: Jaka liczba jest tuż po liczbie 39?
A: 38
B: 49
C: 30
D: 40
POPRAWNA: D
W: Po 39 następuje 40, bo 39 + 1 = 40. Zaczyna się nowa dziesiątka.

P: Jaka liczba jest tuż przed liczbą 50?
A: 51
B: 49
C: 40
D: 45
POPRAWNA: B
W: Tuż przed 50 jest 49, bo 50 − 1 = 49.

P: Ile boków ma trójkąt?
A: 2
B: 4
C: 3
D: 5
POPRAWNA: C
W: Trójkąt ma 3 boki i 3 rogi (wierzchołki). Nazwa mówi to sama: „trój-kąt”.

P: Ile boków ma kwadrat?
A: 4
B: 3
C: 5
D: 6
POPRAWNA: A
W: Kwadrat ma 4 równe boki i 4 kąty proste.

P: Która figura nie ma żadnych boków ani rogów?
A: Kwadrat
B: Trójkąt
C: Prostokąt
D: Koło
POPRAWNA: D
W: Koło jest okrągłe, więc nie ma boków ani rogów. Jego brzeg to okrąg.

P: Ile łap mają razem dwa psy?
A: 4
B: 8
C: 6
D: 10
POPRAWNA: B
W: Każdy pies ma 4 łapy, a dwa psy to 4 + 4 = 8 łap.

P: Ile dni ma tydzień?
A: 5
B: 10
C: 7
D: 12
POPRAWNA: C
W: Tydzień ma 7 dni: poniedziałek, wtorek, środę, czwartek, piątek, sobotę i niedzielę.

P: Ile miesięcy ma rok?
A: 12
B: 10
C: 7
D: 24
POPRAWNA: A
W: Rok ma 12 miesięcy, od stycznia do grudnia.

P: Jaki dzień tygodnia jest po sobocie?
A: Piątek
B: Poniedziałek
C: Środa
D: Niedziela
POPRAWNA: D
W: Po sobocie jest niedziela, a po niedzieli zaczyna się nowy tydzień od poniedziałku.

P: Jaki miesiąc jest po marcu?
A: Luty
B: Kwiecień
C: Maj
D: Czerwiec
POPRAWNA: B
W: Kolejne miesiące to styczeń, luty, marzec, kwiecień, maj. Po marcu jest kwiecień.

P: Który miesiąc jest pierwszy w roku?
A: Grudzień
B: Wrzesień
C: Styczeń
D: Marzec
POPRAWNA: C
W: Rok zaczyna się 1 stycznia, a dzień ten nazywamy Nowym Rokiem.

P: Który miesiąc jest ostatni w roku?
A: Grudzień
B: Listopad
C: Styczeń
D: Październik
POPRAWNA: A
W: Grudzień to ostatni, dwunasty miesiąc roku. Wtedy są święta Bożego Narodzenia i Sylwester.

P: W którym miesiącu zaczyna się rok szkolny?
A: W czerwcu
B: W styczniu
C: W sierpniu
D: We wrześniu
POPRAWNA: D
W: Rok szkolny zaczyna się we wrześniu i trwa do końca czerwca. Potem są wakacje.

P: Ile groszy ma jeden złoty?
A: 10
B: 100
C: 50
D: 1000
POPRAWNA: B
W: Jeden złoty to 100 groszy, czyli 1 zł = 100 gr.

P: Ile godzin ma doba?
A: 12
B: 60
C: 24
D: 7
POPRAWNA: C
W: Doba ma 24 godziny, czyli tyle, ile trwa dzień i noc razem.

P: Ile minut ma godzina?
A: 60
B: 100
C: 30
D: 24
POPRAWNA: A
W: Godzina ma 60 minut, a minuta ma 60 sekund.

P: Która z tych liczb jest parzysta?
A: 3
B: 5
C: 9
D: 8
POPRAWNA: D
W: Liczby parzyste można podzielić na dwie równe części, a 8 to 4 + 4. Parzyste kończą się na 0, 2, 4, 6 lub 8.

P: Ola miała 6 jabłek i zjadła 2. Ile jabłek jej zostało?
A: 8
B: 4
C: 3
D: 2
POPRAWNA: B
W: Ola miała 6 jabłek i zjadła 2, więc 6 − 2 = 4.

P: Tomek miał 3 kredki i dostał jeszcze 4. Ile ma teraz kredek?
A: 1
B: 6
C: 7
D: 34
POPRAWNA: C
W: Tomek miał 3 kredki i dostał 4, więc 3 + 4 = 7.

P: Ile to jest połowa z 10?
A: 5
B: 2
C: 20
D: 4
POPRAWNA: A
W: Połowa to jedna z dwóch równych części, a 10 to 5 i 5. Połowa z 10 to więc 5.

P: Ile to jest 10 + 10 + 10?
A: 20
B: 100
C: 101010
D: 30
POPRAWNA: D
W: 10 + 10 + 10 to trzy dziesiątki, czyli 30.

P: Jaki kształt ma piłka?
A: Sześcianu
B: Kuli
C: Walca
D: Stożka
POPRAWNA: B
W: Piłka ma kształt kuli, bo jest okrągła ze wszystkich stron.

P: Ile dziesiątek ma liczba 40?
A: 40
B: 0
C: 4
D: 14
POPRAWNA: C
W: Liczba 40 składa się z 4 dziesiątek i 0 jedności.

P: Ile zapłacisz za 3 zeszyty, jeśli jeden kosztuje 2 zł?
A: 6 zł
B: 5 zł
C: 32 zł
D: 2 zł
POPRAWNA: A
W: 3 zeszyty po 2 zł to 2 + 2 + 2 = 6 zł.

P: Ile palców mają razem obie dłonie?
A: 5
B: 8
C: 20
D: 10
POPRAWNA: D
W: Każda dłoń ma 5 palców, a dwie dłonie to 5 + 5 = 10 palców.

P: Ile liter ma wyraz „kot”?
A: 2
B: 3
C: 4
D: 5
POPRAWNA: B
W: Wyraz „kot” ma 3 litery: k, o, t.

P: Która litera jest pierwsza w alfabecie?
A: B
B: Z
C: A
D: O
POPRAWNA: C
W: Alfabet zaczyna się od litery A, a kończy na Ż.

P: Jak nazywa się zbiór wszystkich liter ułożonych po kolei?
A: Alfabet
B: Słownik
C: Elementarz
D: Zeszyt
POPRAWNA: A
W: Alfabet to wszystkie litery ułożone w ustalonej kolejności. Dzięki niemu łatwo szukać słów w słowniku.

P: Która z tych liter oznacza samogłoskę?
A: B
B: K
C: M
D: A
POPRAWNA: D
W: Samogłoski to a, ą, e, ę, i, o, ó, u, y. Litery B, K, M oznaczają spółgłoski.

P: Jakim znakiem kończymy zdanie pytające?
A: Kropką
B: Znakiem zapytania
C: Przecinkiem
D: Wykrzyknikiem
POPRAWNA: B
W: Na końcu pytania stawiamy znak zapytania (?), np. „Jak masz na imię?”.

P: Jakim znakiem kończymy zwykłe zdanie oznajmujące, np. „Ala ma kota”?
A: Znakiem zapytania
B: Przecinkiem
C: Kropką
D: Dwukropkiem
POPRAWNA: C
W: Zwykłe zdanie, które o czymś informuje, kończymy kropką.

P: Jaki wyraz ma przeciwne znaczenie do wyrazu „duży”?
A: Mały
B: Wysoki
C: Gruby
D: Ogromny
POPRAWNA: A
W: Przeciwieństwem słowa „duży” jest „mały”, np. duży słoń i mała mrówka.

P: Jaki wyraz ma przeciwne znaczenie do wyrazu „wesoły”?
A: Radosny
B: Szczęśliwy
C: Uśmiechnięty
D: Smutny
POPRAWNA: D
W: Przeciwieństwem słowa „wesoły” jest „smutny”. „Radosny” i „szczęśliwy” znaczą prawie to samo co „wesoły”.

P: Który z tych wyrazów zawsze piszemy wielką literą?
A: Pies
B: Warszawa
C: Stół
D: Rower
POPRAWNA: B
W: Nazwy miast, np. Warszawa, piszemy wielką literą. Zwykłe rzeczy, np. stół czy rower, piszemy małą.

P: Na ile sylab dzielimy wyraz „mama”?
A: Na jedną
B: Na trzy
C: Na dwie
D: Na cztery
POPRAWNA: C
W: „Mama” dzielimy na 2 sylaby: ma-ma. W każdej sylabie jest jedna samogłoska.

P: Na ile sylab dzielimy wyraz „lokomotywa”?
A: Na pięć
B: Na cztery
C: Na trzy
D: Na sześć
POPRAWNA: A
W: „Lokomotywa” to lo-ko-mo-ty-wa, czyli 5 sylab. Ma też 5 samogłosek: o, o, o, y, a.

P: Kto napisał wiersz „Lokomotywa”?
A: Jan Brzechwa
B: Maria Konopnicka
C: Adam Mickiewicz
D: Julian Tuwim
POPRAWNA: D
W: Wiersz „Lokomotywa” napisał Julian Tuwim. Zaczyna się od słów „Stoi na stacji lokomotywa”.

P: Kto napisał wiersz „Kaczka Dziwaczka”?
A: Julian Tuwim
B: Jan Brzechwa
C: Wanda Chotomska
D: Maria Konopnicka
POPRAWNA: B
W: „Kaczkę Dziwaczkę” napisał Jan Brzechwa, autor „Akademii Pana Kleksa”.

P: Który wyraz rymuje się z wyrazem „kotek”?
A: Pies
B: Myszka
C: Płotek
D: Kotka
POPRAWNA: C
W: „Kotek” i „płotek” kończą się tak samo, na „-otek”, dlatego się rymują.

P: Co mówimy, gdy ktoś nam w czymś pomoże?
A: Dziękuję
B: Przepraszam
C: Do widzenia
D: Smacznego
POPRAWNA: A
W: Gdy ktoś nam pomoże, mówimy „dziękuję”. To jedno z „magicznych słów”, obok „proszę” i „przepraszam”.

P: Jak brzmi zdrobnienie wyrazu „dom”?
A: Domowy
B: Domy
C: Domownik
D: Domek
POPRAWNA: D
W: Zdrobnienie to wyraz, który oznacza coś małego albo miłego. Od „dom” tworzymy „domek”.

P: Jak brzmi wyraz „kot” w liczbie mnogiej?
A: Kotek
B: Koty
C: Kocur
D: Kocię
POPRAWNA: B
W: Liczba mnoga oznacza więcej niż jedną rzecz: jeden kot, dwa koty.

P: Jak nazywa się mała świnka, przyjaciel Kubusia Puchatka?
A: Tygrysek
B: Kłapouchy
C: Prosiaczek
D: Królik
POPRAWNA: C
W: Prosiaczek to mała, nieśmiała świnka, najlepszy przyjaciel Kubusia Puchatka.

P: Co działo się z nosem Pinokia, gdy kłamał?
A: Rósł
B: Robił się czerwony
C: Znikał
D: Kichał
POPRAWNA: A
W: Gdy Pinokio kłamał, jego nos robił się coraz dłuższy. Ta historia uczy, że kłamstwo szybko wychodzi na jaw.

P: Ile jest pór roku?
A: 2
B: 3
C: 12
D: 4
POPRAWNA: D
W: Są 4 pory roku: wiosna, lato, jesień i zima.

P: Jaka pora roku przychodzi po zimie?
A: Lato
B: Wiosna
C: Jesień
D: Znowu zima
POPRAWNA: B
W: Po zimie przychodzi wiosna. Rośliny wtedy budzą się do życia i wracają ptaki.

P: W jakiej porze roku liście na drzewach żółkną i opadają?
A: Wiosną
B: Latem
C: Jesienią
D: Zimą
POPRAWNA: C
W: Jesienią liście żółkną, czerwienieją i opadają, bo drzewa szykują się do zimy.

P: Które z tych zwierząt jest ssakiem?
A: Krowa
B: Wróbel
C: Karp
D: Mrówka
POPRAWNA: A
W: Krowa jest ssakiem, bo karmi młode mlekiem. Wróbel to ptak, karp to ryba, a mrówka to owad.

P: Z czego robi się masło?
A: Z mąki
B: Z jajek
C: Z oleju
D: Ze śmietany
POPRAWNA: D
W: Masło robi się ze śmietany, którą długo się ubija, aż oddzieli się tłuszcz.

P: Które zwierzę zasypia na zimę?
A: Wilk
B: Niedźwiedź
C: Sarna
D: Wróbel
POPRAWNA: B
W: Niedźwiedź przesypia zimę w gawrze, bo zimą trudno mu znaleźć jedzenie.

P: Ile nóg ma pająk?
A: 6
B: 4
C: 8
D: 10
POPRAWNA: C
W: Pająk ma 8 nóg, dlatego nie jest owadem. Owady mają 6 nóg.

P: Ile nóg ma owad, na przykład mrówka?
A: 6
B: 8
C: 4
D: 2
POPRAWNA: A
W: Każdy owad ma 6 nóg, np. mrówka, pszczoła i biedronka.

P: Które zwierzę woła „kukuryku”?
A: Kaczka
B: Gęś
C: Indyk
D: Kogut
POPRAWNA: D
W: „Kukuryku!” woła kogut, zwykle wcześnie rano.

P: Jak nazywa się dziecko krowy?
A: Źrebię
B: Cielę
C: Prosię
D: Jagnię
POPRAWNA: B
W: Dziecko krowy to cielę, a dziecko konia to źrebię.

P: Jak nazywa się dziecko konia?
A: Koźlę
B: Cielę
C: Źrebię
D: Szczenię
POPRAWNA: C
W: Młody koń to źrebię. Cielę to młoda krowa, a szczenię to młody pies.

P: Który ptak przylatuje do Polski wiosną i często buduje gniazda na słupach i dachach?
A: Bocian
B: Wróbel
C: Gołąb
D: Sikorka
POPRAWNA: A
W: Bocian przylatuje do Polski wiosną z ciepłej Afryki. W Polsce gniazduje bardzo dużo bocianów.

P: Które drzewo ma igły zamiast liści?
A: Dąb
B: Brzoza
C: Klon
D: Sosna
POPRAWNA: D
W: Sosna ma igły zamiast liści, jest drzewem iglastym. Dąb, brzoza i klon to drzewa liściaste.

P: Czego potrzebuje roślina, aby rosnąć?
A: Tylko ciemności
B: Wody, światła i powietrza
C: Cukru i soli
D: Muzyki
POPRAWNA: B
W: Roślina potrzebuje wody, światła i powietrza. Ze światła słonecznego wytwarza sobie pokarm.

P: Która część rośliny pobiera wodę z ziemi?
A: Kwiat
B: Liść
C: Korzeń
D: Owoc
POPRAWNA: C
W: Korzeń trzyma roślinę w ziemi i pobiera z niej wodę.

P: Na jakim drzewie rosną żołędzie?
A: Na dębie
B: Na sośnie
C: Na brzozie
D: Na jabłoni
POPRAWNA: A
W: Żołędzie to owoce dębu. Chętnie jedzą je dziki, wiewiórki i sójki.

P: Które warzywo jest pomarańczowe i rośnie w ziemi?
A: Ogórek
B: Pomidor
C: Sałata
D: Marchewka
POPRAWNA: D
W: Marchewka rośnie w ziemi, a nad ziemią widać tylko zielone liście, tzw. natkę.

P: Co pokazuje termometr?
A: Godzinę
B: Temperaturę
C: Wagę
D: Kierunek wiatru
POPRAWNA: B
W: Termometr pokazuje temperaturę, czyli jak ciepło lub zimno jest powietrze, woda albo nasze ciało.

P: Jak nazywa się planeta, na której mieszkamy?
A: Mars
B: Księżyc
C: Ziemia
D: Słońce
POPRAWNA: C
W: Mieszkamy na planecie Ziemia, trzeciej planecie od Słońca.

P: Co świeci na niebie w ciągu dnia i daje nam ciepło?
A: Słońce
B: Księżyc
C: Gwiazda Polarna
D: Chmura
POPRAWNA: A
W: Słońce to gwiazda, która daje nam światło i ciepło. Bez niej nie byłoby życia na Ziemi.

P: Z czego powstaje lód?
A: Z piasku
B: Z soli
C: Z mleka
D: Z zamarzniętej wody
POPRAWNA: D
W: Lód to zamarznięta woda. Woda zamarza w temperaturze 0 stopni.

P: Który ptak poluje nocą i ma duże, okrągłe oczy?
A: Jaskółka
B: Sowa
C: Wróbel
D: Kura
POPRAWNA: B
W: Sowa poluje nocą. Ma duże oczy, które dobrze widzą w ciemności, i świetny słuch.

P: Do pojemnika w jakim kolorze wrzucamy papier i tekturę?
A: Zielonego
B: Żółtego
C: Niebieskiego
D: Brązowego
POPRAWNA: C
W: Papier i tekturę wrzucamy do niebieskiego pojemnika. Z makulatury robi się nowy papier.

P: Do pojemnika w jakim kolorze wrzucamy szklane butelki i słoiki?
A: Zielonego
B: Niebieskiego
C: Żółtego
D: Czarnego
POPRAWNA: A
W: Szkło wrzucamy do zielonego pojemnika. Szkło można przetapiać bez końca.

P: Do pojemnika w jakim kolorze wrzucamy plastikowe butelki i puszki?
A: Niebieskiego
B: Zielonego
C: Brązowego
D: Żółtego
POPRAWNA: D
W: Plastik i metal (puszki) wrzucamy do żółtego pojemnika.

P: Jak nazywa się stolica Polski?
A: Kraków
B: Warszawa
C: Gdańsk
D: Poznań
POPRAWNA: B
W: Stolicą Polski jest Warszawa, położona nad Wisłą.

P: Jakie kolory ma flaga Polski?
A: Niebiesko-żółte
B: Czerwono-zielone
C: Biało-czerwone
D: Biało-niebieskie
POPRAWNA: C
W: Flaga Polski jest biało-czerwona: biały pas u góry, czerwony na dole.

P: Jaki ptak jest w godle Polski?
A: Orzeł biały
B: Bocian
C: Sokół
D: Gołąb
POPRAWNA: A
W: W godle Polski jest biały orzeł w złotej koronie na czerwonym tle.

P: Jak nazywa się hymn Polski?
A: „Rota”
B: „Lokomotywa”
C: „Sto lat”
D: „Mazurek Dąbrowskiego”
POPRAWNA: D
W: Hymn Polski to „Mazurek Dąbrowskiego”, który zaczyna się słowami „Jeszcze Polska nie zginęła”. Śpiewamy go na stojąco.

P: Jak nazywa się najdłuższa rzeka w Polsce?
A: Odra
B: Wisła
C: Warta
D: Bug
POPRAWNA: B
W: Wisła jest najdłuższą rzeką w Polsce. Płynie przez Kraków i Warszawę aż do Bałtyku.

P: Nad jakim morzem leży Polska?
A: Czarnym
B: Śródziemnym
C: Bałtyckim
D: Czerwonym
POPRAWNA: C
W: Polska leży nad Morzem Bałtyckim. Latem jeździmy tam nad morze.

P: Jak nazywają się najwyższe góry w Polsce?
A: Tatry
B: Sudety
C: Bieszczady
D: Alpy
POPRAWNA: A
W: Najwyższe góry w Polsce to Tatry. Ich najwyższy szczyt to Rysy.

P: Kto według legendy pokonał Smoka Wawelskiego?
A: Rycerz
B: Król Krak
C: Czarodziej
D: Szewc Skuba
POPRAWNA: D
W: Szewczyk Skuba dał smokowi barana wypchanego siarką. Smok pił tyle wody, że pękł.

P: Która postać z legendy jest symbolem Warszawy?
A: Smok
B: Syrenka
C: Złota Kaczka
D: Lajkonik
POPRAWNA: B
W: Syrenka z mieczem i tarczą jest w herbie Warszawy. Według legendy broni miasta.

P: Pod jaki numer dzwonimy w razie wypadku lub pożaru?
A: 100
B: 111
C: 112
D: 911
POPRAWNA: C
W: 112 to numer alarmowy. Dzwonimy pod niego, gdy ktoś jest w niebezpieczeństwie, a połączenie jest bezpłatne.

P: Przy jakim świetle na sygnalizatorze możemy przejść przez jezdnię?
A: Przy zielonym
B: Przy czerwonym
C: Przy żółtym
D: Przy migającym czerwonym
POPRAWNA: A
W: Przez jezdnię przechodzimy tylko przy zielonym świetle. Wcześniej rozglądamy się w lewo, w prawo i jeszcze raz w lewo.

P: Kto gasi pożary?
A: Policjant
B: Listonosz
C: Lekarz
D: Strażak
POPRAWNA: D
W: Pożary gasi strażak. Straż pożarna pomaga też przy wypadkach i powodziach.

P: Jak po angielsku powiemy „kot”?
A: Dog
B: Cat
C: Cow
D: Car
POPRAWNA: B
W: Kot po angielsku to „cat”, a czyta się to „ket”.

P: Jak po angielsku powiemy „pies”?
A: Duck
B: Pig
C: Dog
D: Doll
POPRAWNA: C
W: Pies po angielsku to „dog”.

P: Co oznacza angielskie słowo „red”?
A: Czerwony
B: Zielony
C: Niebieski
D: Żółty
POPRAWNA: A
W: „Red” znaczy czerwony. Inne kolory to blue (niebieski), green (zielony) i yellow (żółty).

P: Co oznacza angielskie słowo „one”?
A: Trzy
B: Dwa
C: Dziesięć
D: Jeden
POPRAWNA: D
W: „One” znaczy jeden. Potem są two (dwa) i three (trzy).

P: Jaki kolor powstanie, gdy zmieszamy farbę żółtą z niebieską?
A: Fioletowy
B: Zielony
C: Pomarańczowy
D: Brązowy
POPRAWNA: B
W: Z żółtej i niebieskiej farby powstaje zielona. Spróbuj na lekcji plastyki!

P: Jaki kolor powstanie, gdy zmieszamy farbę czerwoną z białą?
A: Szary
B: Zielony
C: Różowy
D: Czarny
POPRAWNA: C
W: Z czerwonej i białej farby powstaje różowa. Biały kolor rozjaśnia inne kolory.

P: Ile linii ma pięciolinia, na której zapisuje się nuty?
A: Pięć
B: Cztery
C: Sześć
D: Trzy
POPRAWNA: A
W: Pięciolinia ma 5 linii, a nuty pisze się na liniach i między nimi.

P: Na którym instrumencie gra się, uderzając w niego pałeczkami?
A: Na flecie
B: Na skrzypcach
C: Na gitarze
D: Na bębnie
POPRAWNA: D
W: Na bębnie gra się pałeczkami. To instrument perkusyjny, tak jak talerze i trójkąt.


# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł) – materiał klasy 2
POZIOM: 2

P: Ile to jest 3 · 4?
A: 7
B: 12
C: 34
D: 9
POPRAWNA: B
W: 3 · 4 to trzy razy po 4, czyli 4 + 4 + 4 = 12.

P: Ile to jest 6 · 7?
A: 36
B: 48
C: 42
D: 13
POPRAWNA: C
W: 6 · 7 = 42. Można to policzyć tak: 6 · 7 = 6 · 5 + 6 · 2 = 30 + 12 = 42.

P: Ile to jest 8 · 5?
A: 40
B: 35
C: 45
D: 13
POPRAWNA: A
W: 8 · 5 to osiem piątek: 5, 10, 15, 20, 25, 30, 35, 40.

P: Ile to jest 24 : 6?
A: 3
B: 6
C: 18
D: 4
POPRAWNA: D
W: 24 : 6 = 4, bo 4 · 6 = 24. Dzielenie sprawdzamy mnożeniem.

P: Ile to jest 35 : 5?
A: 6
B: 7
C: 8
D: 30
POPRAWNA: B
W: 35 : 5 = 7, bo 7 · 5 = 35.

P: Ile to jest 45 + 38?
A: 73
B: 82
C: 83
D: 93
POPRAWNA: C
W: 45 + 38: dziesiątki 40 + 30 = 70, jedności 5 + 8 = 13, razem 70 + 13 = 83.

P: Ile to jest 100 − 47?
A: 53
B: 63
C: 47
D: 57
POPRAWNA: A
W: 100 − 47: najpierw 100 − 40 = 60, potem 60 − 7 = 53.

P: Ile centymetrów ma jeden metr?
A: 10
B: 1000
C: 60
D: 100
POPRAWNA: D
W: Metr ma 100 centymetrów, czyli 1 m = 100 cm. Linijka ma zwykle 20 lub 30 cm.

P: Ile minut trwa kwadrans?
A: 10 minut
B: 15 minut
C: 25 minut
D: 30 minut
POPRAWNA: B
W: Kwadrans to ćwierć godziny, czyli 15 minut, bo 60 : 4 = 15.

P: Ile minut ma pół godziny?
A: 15
B: 50
C: 30
D: 20
POPRAWNA: C
W: Pół godziny to połowa z 60 minut, czyli 30 minut.

P: Duża wskazówka zegara pokazuje 12, a mała 3. Która jest godzina?
A: 3:00
B: 12:15
C: 12:03
D: 9:00
POPRAWNA: A
W: Gdy duża wskazówka jest na 12, mamy pełną godzinę, a mała wskazuje, którą. Mała na 3, więc jest 3:00 (albo 15:00).

P: Jutro jest piątek. Jaki dzień tygodnia jest dzisiaj?
A: Sobota
B: Środa
C: Wtorek
D: Czwartek
POPRAWNA: D
W: Jeśli jutro jest piątek, to dzisiaj jest dzień przed piątkiem, czyli czwartek.

P: Ile dni ma luty w roku, który nie jest przestępny?
A: 30
B: 28
C: 31
D: 29
POPRAWNA: B
W: Luty ma zwykle 28 dni. Co 4 lata, w roku przestępnym, ma 29 dni.

P: Ile dni ma zwykły rok?
A: 360
B: 366
C: 365
D: 300
POPRAWNA: C
W: Zwykły rok ma 365 dni, a przestępny 366, bo luty ma wtedy 29 dni.

P: Jaki obwód ma kwadrat o boku 5 cm?
A: 20 cm
B: 25 cm
C: 10 cm
D: 15 cm
POPRAWNA: A
W: Obwód to suma długości wszystkich boków. Kwadrat ma 4 boki po 5 cm, więc 4 · 5 = 20 cm.

P: Kasia kupiła 4 paczki, a w każdej było 6 cukierków. Ile cukierków ma Kasia?
A: 10
B: 20
C: 46
D: 24
POPRAWNA: D
W: 4 paczki po 6 cukierków to 4 · 6 = 24 cukierki.

P: Kupiłeś lody za 7 zł 50 gr i zapłaciłeś banknotem 10 zł. Ile dostaniesz reszty?
A: 3 zł 50 gr
B: 2 zł 50 gr
C: 3 zł
D: 2 zł
POPRAWNA: B
W: 10 zł − 7 zł 50 gr = 2 zł 50 gr. Sprawdzamy: 7 zł 50 gr + 2 zł 50 gr = 10 zł.

P: Jak nazywamy wyrazy, które są nazwami osób, zwierząt, roślin i rzeczy (np. „mama”, „pies”, „stół”)?
A: Czasownikami
B: Przymiotnikami
C: Rzeczownikami
D: Liczebnikami
POPRAWNA: C
W: Rzeczowniki to nazwy osób, zwierząt, roślin i rzeczy. Odpowiadają na pytania „kto?” i „co?”.

P: Który z tych wyrazów jest czasownikiem, czyli nazywa czynność?
A: Biegać
B: Wesoły
C: Rower
D: Szybki
POPRAWNA: A
W: Czasownik nazywa czynność i odpowiada na pytanie „co robi?”. „Biegać” to czasownik.

P: Który z tych wyrazów jest przymiotnikiem, czyli opisuje, jaki ktoś lub coś jest?
A: Skakać
B: Kot
C: Czytać
D: Zielony
POPRAWNA: D
W: Przymiotnik opisuje cechę i odpowiada na pytanie „jaki?”. Na przykład zielony liść.

P: Jak poprawnie zapisać nazwę zielonego płaza, który skacze i kumka?
A: Rzaba
B: Żaba
C: Źaba
D: Szaba
POPRAWNA: B
W: „Żaba” piszemy przez „ż”. To wyraz, którego pisownię trzeba zapamiętać.

P: Jak poprawnie zapisać nazwę zielonego warzywa, które się kisi?
A: Ogurek
B: Ogórrek
C: Ogórek
D: Ogurrek
POPRAWNA: C
W: „Ogórek” piszemy przez „ó”, chociaż nie wymienia się ono na „o” (ogórki też mają „ó”). To wyraz do zapamiętania.

P: Jak poprawnie zapisać nazwę gorącego napoju z liści?
A: Herbata
B: Cherbata
C: Herbatta
D: Cherbatta
POPRAWNA: A
W: „Herbata” piszemy przez „h”. To wyraz do zapamiętania.

P: Ile liter ma polski alfabet?
A: 26
B: 24
C: 30
D: 32
POPRAWNA: D
W: Polski alfabet ma 32 litery, w tym litery z ogonkami i kreskami: ą, ć, ę, ł, ń, ó, ś, ź, ż.

P: Jak nazywamy dwie litery, które razem oznaczają jedną głoskę, np. „sz”, „cz”, „rz”?
A: Sylabą
B: Dwuznakiem
C: Samogłoską
D: Wyrazem
POPRAWNA: B
W: Dwuznak to dwie litery oznaczające jedną głoskę: ch, cz, dz, dź, dż, rz, sz.

P: Jak brzmi wyraz „człowiek” w liczbie mnogiej?
A: Człowieki
B: Człowieków
C: Ludzie
D: Człowiekowie
POPRAWNA: C
W: Liczba mnoga od „człowiek” to „ludzie”. To wyjątek, bo forma jest zupełnie inna.

P: Jak miał na imię pies z książki „O psie, który jeździł koleją”?
A: Lampo
B: Reksio
C: Burek
D: Azor
POPRAWNA: A
W: Lampo to pies, który sam podróżował pociągami po Włoszech. Książkę napisał Roman Pisarski na podstawie prawdziwej historii.

P: Kto napisał książkę „Dzieci z Bullerbyn”?
A: Maria Konopnicka
B: Jan Brzechwa
C: Hans Christian Andersen
D: Astrid Lindgren
POPRAWNA: D
W: „Dzieci z Bullerbyn” napisała szwedzka pisarka Astrid Lindgren, autorka też „Pippi Pończoszanki”.

P: Gdzie mieszkał Plastuś z „Plastusiowego pamiętnika”?
A: W tornistrze
B: W piórniku
C: W szufladzie
D: W kieszeni
POPRAWNA: B
W: Plastuś, ludzik z plasteliny, mieszkał w piórniku Tosi. Książkę napisała Maria Kownacka.

P: Kto napisał „O krasnoludkach i sierotce Marysi”?
A: Julian Tuwim
B: Jan Brzechwa
C: Maria Konopnicka
D: Juliusz Słowacki
POPRAWNA: C
W: „O krasnoludkach i sierotce Marysi” napisała Maria Konopnicka, autorka też „Roty”.

P: Kto jest autorem książek o Kubusiu Puchatku?
A: Alan Alexander Milne
B: Astrid Lindgren
C: Carlo Collodi
D: Bracia Grimm
POPRAWNA: A
W: Kubusia Puchatka wymyślił angielski pisarz Alan Alexander Milne dla swojego syna Krzysia.

P: Kto napisał baśń „Brzydkie kaczątko”?
A: Charles Perrault
B: Bracia Grimm
C: Jan Brzechwa
D: Hans Christian Andersen
POPRAWNA: D
W: „Brzydkie kaczątko” napisał duński baśniopisarz Hans Christian Andersen. Kaczątko wyrosło na pięknego łabędzia.

P: W jakiej kolejności rozwija się motyl?
A: Jajo – motyl – gąsienica – poczwarka
B: Jajo – gąsienica – poczwarka – motyl
C: Gąsienica – jajo – motyl – poczwarka
D: Poczwarka – jajo – gąsienica – motyl
POPRAWNA: B
W: Motyl rozwija się tak: z jaja wychodzi gąsienica, która zamienia się w poczwarkę, a z niej wylatuje motyl.

P: Czym oddychają ryby?
A: Płucami
B: Skórą
C: Skrzelami
D: Płetwami
POPRAWNA: C
W: Ryby oddychają skrzelami, które pobierają tlen z wody.

P: Jak nazywamy zwierzę, które je tylko rośliny?
A: Roślinożerca
B: Mięsożerca
C: Wszystkożerca
D: Owadożerca
POPRAWNA: A
W: Roślinożercy jedzą tylko rośliny, np. krowa, sarna i zając. Mięsożercy jedzą mięso, a wszystkożercy jedno i drugie.

P: Które z tych zwierząt jest płazem?
A: Jaszczurka
B: Wąż
C: Ryba
D: Żaba
POPRAWNA: D
W: Żaba jest płazem: żyje i w wodzie, i na lądzie, a z jej jaj (skrzeku) wychodzą kijanki.

P: Po której stronie nieba wschodzi Słońce?
A: Na zachodzie
B: Na wschodzie
C: Na północy
D: Na południu
POPRAWNA: B
W: Słońce wschodzi na wschodzie, a zachodzi na zachodzie. Stąd nazwy tych kierunków.

P: Jak nazywa się największy ssak żyjący dziko w Polsce?
A: Jeleń
B: Niedźwiedź
C: Żubr
D: Łoś
POPRAWNA: C
W: Żubr to największy dziko żyjący ssak w Polsce. Mieszka m.in. w Puszczy Białowieskiej.

P: Które miasto było pierwszą stolicą Polski?
A: Gniezno
B: Kraków
C: Warszawa
D: Poznań
POPRAWNA: A
W: Pierwszą stolicą Polski było Gniezno. Nazwa wiąże się z gniazdem orła z legendy.

P: Co zobaczył Lech w legendzie o powstaniu państwa polskiego?
A: Złotą kaczkę
B: Smoka
C: Syrenkę
D: Białego orła w gnieździe
POPRAWNA: D
W: Według legendy Lech zobaczył białego orła w gnieździe na tle czerwonego nieba. Stąd nasze godło i barwy.

P: Od imion jakich postaci z legendy pochodzi nazwa Warszawy?
A: Lecha i Czecha
B: Warsa i Sawy
C: Kraka i Wandy
D: Piasta i Rzepichy
POPRAWNA: B
W: Według legendy rybak Wars i jego żona Sawa przyjęli w swojej chacie księcia. Na ich cześć miasto nazwano Warszawą.

P: Kto był pierwszym królem Polski?
A: Mieszko I
B: Kazimierz Wielki
C: Bolesław Chrobry
D: Władysław Jagiełło
POPRAWNA: C
W: Pierwszym królem Polski był Bolesław Chrobry, koronowany w 1025 roku. Jego ojciec Mieszko I był księciem.

P: Którego dnia obchodzimy Narodowe Święto Niepodległości?
A: 11 listopada
B: 3 maja
C: 1 września
D: 24 grudnia
POPRAWNA: A
W: 11 listopada 1918 roku Polska odzyskała niepodległość po 123 latach zaborów.

P: Którego dnia obchodzimy Święto Konstytucji 3 Maja?
A: 1 maja
B: 11 listopada
C: 15 sierpnia
D: 3 maja
POPRAWNA: D
W: 3 maja 1791 roku uchwalono Konstytucję 3 Maja, pierwszą taką ustawę w Europie.

P: Jak nazywa się najwyższy szczyt w Polsce?
A: Giewont
B: Rysy
C: Śnieżka
D: Kasprowy Wierch
POPRAWNA: B
W: Rysy w Tatrach mają 2499 m. To najwyższy szczyt Polski.

P: Który słynny polski astronom „wstrzymał Słońce, ruszył Ziemię”?
A: Fryderyk Chopin
B: Jan Matejko
C: Mikołaj Kopernik
D: Tadeusz Kościuszko
POPRAWNA: C
W: Mikołaj Kopernik odkrył, że to Ziemia krąży wokół Słońca, a nie odwrotnie. Stąd słowa, że „wstrzymał Słońce, ruszył Ziemię”.

P: Na jakim instrumencie grał słynny polski kompozytor Fryderyk Chopin?
A: Na fortepianie
B: Na skrzypcach
C: Na trąbce
D: Na gitarze
POPRAWNA: A
W: Fryderyk Chopin był genialnym pianistą i grał na fortepianie. Komponował m.in. mazurki i polonezy.

P: Jak po angielsku powiemy „dziękuję”?
A: Please
B: Sorry
C: Hello
D: Thank you
POPRAWNA: D
W: Dziękuję po angielsku to „thank you”. Proszę to „please”, a przepraszam „sorry”.

P: Co oznacza angielskie słowo „Monday”?
A: Niedziela
B: Poniedziałek
C: Piątek
D: Miesiąc
POPRAWNA: B
W: „Monday” to poniedziałek. Kolejne dni to Tuesday, Wednesday, Thursday, Friday, Saturday i Sunday.

P: Jaka nuta jest w gamie po kolei po „do, re, mi…”?
A: Sol
B: La
C: Fa
D: Si
POPRAWNA: C
W: Gama to do, re, mi, fa, sol, la, si, do. Po „mi” jest „fa”.


# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł) – materiał klasy 3
POZIOM: 3

P: Ile to jest 7 · 8?
A: 54
B: 56
C: 64
D: 48
POPRAWNA: B
W: 7 · 8 = 56. Łatwo to zapamiętać, bo cyfry idą po kolei: 5, 6, 7, 8, czyli 56 = 7 · 8.

P: Ile to jest 72 : 9?
A: 9
B: 7
C: 8
D: 6
POPRAWNA: C
W: 72 : 9 = 8, bo 8 · 9 = 72.

P: Ile to jest 250 + 375?
A: 625
B: 525
C: 615
D: 725
POPRAWNA: A
W: 250 + 375: setki 200 + 300 = 500, dziesiątki i jedności 50 + 75 = 125, razem 625.

P: Ile to jest 2 + 3 · 4?
A: 20
B: 24
C: 9
D: 14
POPRAWNA: D
W: Najpierw mnożymy, potem dodajemy: 3 · 4 = 12, a potem 2 + 12 = 14.

P: Jak zapisujemy cyframi rzymskimi liczbę 9?
A: VIIII
B: IX
C: XI
D: VIV
POPRAWNA: B
W: W liczbach rzymskich I to 1, a X to 10. I przed X oznacza „10 bez 1”, czyli 9.

P: Ile gramów ma jeden kilogram?
A: 100
B: 10
C: 1000
D: 60
POPRAWNA: C
W: 1 kilogram to 1000 gramów. Kostka masła waży zwykle 200 gramów.

P: Ile metrów ma jeden kilometr?
A: 1000
B: 100
C: 10 000
D: 10
POPRAWNA: A
W: 1 kilometr to 1000 metrów. Przejście go pieszo zajmuje ok. 12–15 minut.

P: Film zaczął się o 17:45 i trwał 1 godzinę i 30 minut. O której się skończył?
A: 18:75
B: 18:15
C: 19:30
D: 19:15
POPRAWNA: D
W: Od 17:45 mija 1 godzina i jest 18:45. Potem jeszcze 30 minut i jest 19:15.

P: Jaki obwód ma prostokąt o bokach 6 cm i 4 cm?
A: 10 cm
B: 20 cm
C: 24 cm
D: 14 cm
POPRAWNA: B
W: Obwód prostokąta to suma boków: 6 + 4 + 6 + 4 = 20 cm.

P: Jaką liczbę należy wpisać w okienko: □ · 6 = 54?
A: 8
B: 48
C: 9
D: 7
POPRAWNA: C
W: Szukamy liczby, która razy 6 da 54. 9 · 6 = 54, więc w okienku jest 9.

P: Ile pełnych tygodni jest w 30 dniach?
A: 4
B: 3
C: 5
D: 6
POPRAWNA: A
W: Tydzień ma 7 dni, a 4 tygodnie to 28 dni. 30 dni to 4 pełne tygodnie i 2 dni.

P: Jaką częścią mowy jest wyraz „szybko” w zdaniu „Kasia biegnie szybko”?
A: Rzeczownikiem
B: Przymiotnikiem
C: Czasownikiem
D: Przysłówkiem
POPRAWNA: D
W: Przysłówek opisuje, jak ktoś coś robi, i odpowiada na pytanie „jak?”. Kasia biegnie szybko.

P: Jak poprawnie zapisać nazwę zwierzęcia, które nosi skorupę?
A: Rzółw
B: Żółw
C: Żułw
D: Rzułw
POPRAWNA: B
W: „Żółw” piszemy przez „ż” i „ó”. To wyraz do zapamiętania.

P: Który wyraz pokrewny wyjaśnia, dlaczego „stół” piszemy przez „ó”?
A: Krzesło
B: Obrus
C: Stoły
D: Stołówka
POPRAWNA: C
W: W wyrazie „stół” piszemy „ó”, bo w formie „stoły” wymienia się ono na „o”.

P: W którym zdaniu „nie” jest zapisane poprawnie?
A: Nie lubię szpinaku.
B: Nielubię szpinaku.
C: Nie-lubię szpinaku.
D: Nielubie szpinaku.
POPRAWNA: A
W: „Nie” z czasownikami piszemy osobno: nie lubię, nie wiem, nie mam.

P: Jaki jest podmiot w zdaniu „Mały pies głośno szczeka”?
A: Szczeka
B: Głośno
C: Mały
D: Pies
POPRAWNA: D
W: Podmiot mówi, kto lub co wykonuje czynność. Szczeka pies, więc to „pies” jest podmiotem.

P: Jak nazywamy wyrazy o podobnym znaczeniu, np. „smutny” i „przygnębiony”?
A: Przeciwieństwami
B: Wyrazami bliskoznacznymi
C: Rymami
D: Zdrobnieniami
POPRAWNA: B
W: Wyrazy bliskoznaczne mają podobne znaczenie, np. smutny i przygnębiony albo duży i wielki.

P: Kto napisał książkę „Akademia Pana Kleksa”?
A: Julian Tuwim
B: Kornel Makuszyński
C: Jan Brzechwa
D: Maria Konopnicka
POPRAWNA: C
W: „Akademię Pana Kleksa” napisał Jan Brzechwa. Pan Kleks prowadzi w niej szkołę dla chłopców o imionach na literę A.

P: Kto wystrugał Pinokia z kawałka drewna?
A: Dżeppetto
B: Kot i Lis
C: Świerszcz Mówiący
D: Majster Wisienka
POPRAWNA: A
W: Pinokia wystrugał z drewna stary stolarz Dżeppetto, który traktował go jak syna.

P: Który kontynent jest największy?
A: Afryka
B: Europa
C: Ameryka Północna
D: Azja
POPRAWNA: D
W: Azja to największy kontynent na Ziemi. Leżą na niej m.in. Chiny i Indie.

P: Która planeta jest najbliżej Słońca?
A: Wenus
B: Merkury
C: Mars
D: Ziemia
POPRAWNA: B
W: Merkury to najbliższa Słońcu i najmniejsza planeta Układu Słonecznego.

P: Jak nazywa się stan skupienia wody w postaci pary?
A: Stały
B: Ciekły
C: Gazowy
D: Twardy
POPRAWNA: C
W: Woda może być stała (lód), ciekła (woda) i gazowa (para). Para wodna to gaz.

P: Który kierunek świata jest zwykle u góry mapy?
A: Północ
B: Południe
C: Wschód
D: Zachód
POPRAWNA: A
W: Na mapach północ jest zwykle u góry, południe na dole, wschód po prawej, a zachód po lewej.

P: Jaki kształt ma znak drogowy „ustąp pierwszeństwa”?
A: Koła
B: Ośmiokąta
C: Kwadratu
D: Trójkąta zwróconego wierzchołkiem w dół
POPRAWNA: D
W: Znak „ustąp pierwszeństwa” to trójkąt zwrócony wierzchołkiem w dół. Kierowca musi przepuścić innych.

P: Ile lat musi mieć dziecko, aby mogło samo jeździć rowerem po drodze z kartą rowerową?
A: 8 lat
B: 10 lat
C: 12 lat
D: 14 lat
POPRAWNA: B
W: Kartę rowerową można zdobyć od 10 roku życia. Wtedy dziecko może samo jeździć rowerem po drodze.

TEMAT: Polska muzyka lat 80. i 90.
MUZYKA: retro

# Polski rock, pop, disco polo i hip-hop z lat 80. i 90.: zespoły, wokaliści, przeboje,
# festiwale (Jarocin, Opole, Sopot, Przystanek Woodstock), radio i Eurowizja.

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Kto był wokalistą zespołu Lady Pank?
A: Robert Gawliński
B: Grzegorz Markowski
C: Krzysztof Cugowski
D: Janusz Panasewicz
POPRAWNA: D
W: Janusz Panasewicz śpiewa w Lady Pank od początku lat 80. Zespół założył gitarzysta Jan Borysewicz.

P: Kto śpiewał w zespole Perfect?
A: Janusz Panasewicz
B: Kazik Staszewski
C: Grzegorz Markowski
D: Ryszard Riedel
POPRAWNA: C
W: Grzegorz Markowski to głos Perfectu, a muzykę i teksty pisał często gitarzysta Zbigniew Hołdys.

P: Jak miała na pseudonim charyzmatyczna wokalistka zespołu Maanam?
A: Kayah
B: Kora
C: Urszula
D: Shazza
POPRAWNA: B
W: Kora, czyli Olga Jackowska, śpiewała w krakowskim Maanamie. Była jedną z największych gwiazd polskiego rocka.

P: Kto jest liderem i wokalistą zespołu Kult?
A: Kazik Staszewski
B: Muniek Staszczyk
C: Artur Rojek
D: Lech Janerka
POPRAWNA: A
W: Kazik Staszewski prowadzi Kult od lat 80. Nagrywał też płyty solowe, np. „Spalam się”.

P: Kto jest wokalistą zespołu T.Love?
A: Krzysztof Skiba
B: Kazik Staszewski
C: Muniek Staszczyk
D: Robert Gawliński
POPRAWNA: C
W: Muniek Staszczyk śpiewa w T.Love i pisze teksty. Zespół zaczynał w Częstochowie na początku lat 80.

P: Kto był wokalistą bluesowego zespołu Dżem?
A: Grzegorz Ciechowski
B: Ryszard Riedel
C: Marek Piekarczyk
D: Janusz Panasewicz
POPRAWNA: B
W: Ryszard Riedel to legenda Dżemu i polskiego bluesa. Zmarł w 1994 roku, a jego głos zna każdy fan rocka.

P: Kto jest wokalistką zespołu Bajm?
A: Małgorzata Ostrowska
B: Edyta Bartosiewicz
C: Kora
D: Beata Kozidrak
POPRAWNA: D
W: Beata Kozidrak śpiewa w Bajmie od lat 70. Zespół pochodzi z Lublina.

P: Kto był liderem zespołu Republika?
A: Grzegorz Ciechowski
B: Zbigniew Hołdys
C: Jan Borysewicz
D: Kazik Staszewski
POPRAWNA: A
W: Grzegorz Ciechowski pisał teksty, śpiewał i grał w Republice. Nagrywał też solo jako Obywatel G.C.

P: Kto jest wokalistką zespołu Hey?
A: Kasia Kowalska
B: Katarzyna Nosowska
C: Anita Lipnicka
D: Justyna Steczkowska
POPRAWNA: B
W: Katarzyna Nosowska śpiewa w Hey od jego debiutu w 1993 roku. Pisze też teksty, za które dostała wiele nagród.

P: Kto był wokalistą zespołu Myslovitz w latach 90.?
A: Krzysztof Skiba
B: Muniek Staszczyk
C: Robert Gawliński
D: Artur Rojek
POPRAWNA: D
W: Artur Rojek śpiewał w Myslovitz do 2011 roku. Później założył OFF Festival w Katowicach.

P: Kto jest wokalistą i liderem zespołu Wilki?
A: Janusz Panasewicz
B: Artur Rojek
C: Robert Gawliński
D: Grzegorz Markowski
POPRAWNA: C
W: Robert Gawliński założył Wilki na początku lat 90. Zespół szybko zdobył popularność balladami i rockowymi przebojami.

P: Kto przez lata był głównym wokalistą Budki Suflera?
A: Krzysztof Cugowski
B: Grzegorz Markowski
C: Ryszard Rynkowski
D: Krzysztof Krawczyk
POPRAWNA: A
W: Krzysztof Cugowski śpiewał w lubelskiej Budce Suflera przez większą część jej historii. Muzykę pisał głównie Romuald Lipko.

P: Kto była wokalistką zespołu Lombard w latach 80.?
A: Małgorzata Ostrowska
B: Beata Kozidrak
C: Urszula
D: Wanda Kwietniewska
POPRAWNA: A
W: Małgorzata Ostrowska śpiewała w poznańskim Lombardzie największe przeboje zespołu. Ma mocny, rockowy głos.

P: Który zespół nagrał przebój „Mniej niż zero”?
A: Perfect
B: Lady Pank
C: Republika
D: Kombi
POPRAWNA: B
W: „Mniej niż zero” to jeden z pierwszych wielkich przebojów Lady Pank z początku lat 80. Do dziś śpiewają go całe stadiony.

P: Który zespół nagrał piosenkę „Autobiografia”?
A: Dżem
B: Budka Suflera
C: Lady Pank
D: Perfect
POPRAWNA: D
W: „Autobiografia” Perfectu opowiada o pokoleniu dorastającym w powojennej Polsce. Śpiewa ją Grzegorz Markowski.

P: Który zespół nagrał piosenkę „Biała flaga”?
A: Maanam
B: Kult
C: Republika
D: T.Love
POPRAWNA: C
W: „Biała flaga” to jeden z pierwszych przebojów toruńskiej Republiki, z charakterystycznym głosem Grzegorza Ciechowskiego.

P: Kto śpiewał przebój „Kocham cię, kochanie moje”?
A: Lombard
B: Bajm
C: Maanam
D: Hey
POPRAWNA: C
W: Ten przebój Maanamu śpiewała Kora. To jedna z najbardziej znanych polskich piosenek o miłości.

P: Który zespół nagrał piosenkę „Arahja”?
A: T.Love
B: Kult
C: Dżem
D: Wilki
POPRAWNA: B
W: „Arahja” to jeden z najsłynniejszych utworów Kultu, z głosem Kazika Staszewskiego.

P: Który zespół nagrał piosenkę „Warszawa”?
A: Kult
B: Elektryczne Gitary
C: Perfect
D: T.Love
POPRAWNA: D
W: „Warszawa” to przebój T.Love o stolicy. Muniek Staszczyk przyjechał do niej z Częstochowy.

P: Który zespół nagrał bluesowy przebój „Whisky”?
A: Dżem
B: TSA
C: Budka Suflera
D: Turbo
POPRAWNA: A
W: „Whisky” to jedna z najbardziej znanych piosenek Dżemu. Na koncertach śpiewała ją cała publiczność.

P: Który zespół nagrał przebój „Co mi Panie dasz”?
A: Lombard
B: Varius Manx
C: Maanam
D: Bajm
POPRAWNA: D
W: „Co mi Panie dasz” to przebój Bajmu z lat 90., śpiewany przez Beatę Kozidrak.

P: Który zespół nagrał piosenkę „Teksański”?
A: Myslovitz
B: Hey
C: Wilki
D: Kult
POPRAWNA: B
W: „Teksański” znalazł się na debiutanckiej płycie Hey z 1993 roku. Dzięki niemu zespół stał się sławny.

P: Który zespół nagrał piosenkę „Długość dźwięku samotności”?
A: Myslovitz
B: Hey
C: T.Love
D: Wilki
POPRAWNA: A
W: „Długość dźwięku samotności” to jeden z największych przebojów Myslovitz z końca lat 90.

P: Który zespół nagrał piosenkę „Baśka”?
A: Big Cyc
B: Lady Pank
C: Wilki
D: Kombi
POPRAWNA: C
W: „Baśka” to rockowy przebój Wilków z początku lat 90. Śpiewa go Robert Gawliński.

P: Który zespół nagrał piosenkę „Bal wszystkich świętych”?
A: Perfect
B: Budka Suflera
C: Lady Pank
D: Republika
POPRAWNA: B
W: „Bal wszystkich świętych” to ballada Budki Suflera z lat 90., śpiewana przez Krzysztofa Cugowskiego.

P: Który zespół nagrał piosenkę „Przeżyj to sam”?
A: Lombard
B: Bajm
C: Maanam
D: Perfect
POPRAWNA: A
W: „Przeżyj to sam” to przebój Lombardu z lat 80. Ludzie traktowali go wtedy jak hymn pokolenia.

P: Który zespół nagrał przebój „Słodkiego miłego życia”?
A: Lady Pank
B: Papa Dance
C: Kombi
D: Bajm
POPRAWNA: C
W: „Słodkiego miłego życia” to przebój Kombi, zespołu znanego z brzmienia syntezatorów. Grał w nim klawiszowiec Sławomir Łosowski.

P: Który zespół nagrał piosenkę „Pocztówka z wakacji”?
A: Boys
B: Kombi
C: Bajm
D: Papa Dance
POPRAWNA: D
W: „Pocztówka z wakacji” to przebój Papa Dance, jednego z najpopularniejszych zespołów popowych lat 80.

P: Która piosenkarka śpiewa przebój „Dmuchawce, latawce, wiatr”?
A: Kayah
B: Urszula
C: Edyta Górniak
D: Kasia Kowalska
POPRAWNA: B
W: „Dmuchawce, latawce, wiatr” to jeden z największych przebojów Urszuli. Jej śpiewanie znamy od lat 80.

P: Który zespół nagrał piosenkę „Orła cień”?
A: Wilki
B: Hey
C: Varius Manx
D: Myslovitz
POPRAWNA: C
W: „Orła cień” to przebój Varius Manx z lat 90., śpiewany przez Kasię Stankiewicz.

P: Który zespół nagrał piosenkę „Kiler” do komedii o tym samym tytule?
A: Kult
B: Big Cyc
C: T.Love
D: Elektryczne Gitary
POPRAWNA: D
W: Elektryczne Gitary nagrały „Kilera” do filmu Juliusza Machulskiego z 1997 roku z Cezarym Pazurą.

P: Który zespół nagrał żartobliwy przebój „Makumba”?
A: Big Cyc
B: Elektryczne Gitary
C: Kult
D: Kombi
POPRAWNA: A
W: „Makumba” to jeden z najbardziej znanych przebojów Big Cyca, zespołu słynącego z żartobliwych tekstów.

P: Który raper nagrał przebój „Scyzoryk”?
A: Magik
B: Peja
C: Liroy
D: O.S.T.R.
POPRAWNA: C
W: „Scyzoryk” Liroya z 1995 roku był jednym z pierwszych wielkich przebojów polskiego hip-hopu.

P: Kto śpiewa przebój „Niech żyje bal”?
A: Majka Jeżowska
B: Urszula
C: Beata Kozidrak
D: Maryla Rodowicz
POPRAWNA: D
W: „Niech żyje bal” to przebój Maryli Rodowicz z lat 80. Słowa napisała Agnieszka Osiecka.

P: Kto śpiewa piosenkę „Jedzie pociąg z daleka”?
A: Krzysztof Krawczyk
B: Ryszard Rynkowski
C: Andrzej Zaucha
D: Krzysztof Cugowski
POPRAWNA: B
W: „Jedzie pociąg z daleka” to przebój Ryszarda Rynkowskiego. Wcześniej śpiewał on w zespole Vox.

P: Kto śpiewa piosenkę „Wszystkie dzieci nasze są”?
A: Majka Jeżowska
B: Natalia Kukulska
C: Urszula
D: Maryla Rodowicz
POPRAWNA: A
W: Majka Jeżowska śpiewała wiele piosenek dla dzieci. „Wszystkie dzieci nasze są” mówi o tym, że wszystkie dzieci są ważne.

P: Kto śpiewa piosenkę dla dzieci „A ja wolę moją mamę”?
A: Edyta Górniak
B: Natalia Kukulska
C: Kasia Kowalska
D: Majka Jeżowska
POPRAWNA: D
W: To kolejny przebój Majki Jeżowskiej dla dzieci. Do dziś śpiewa się go w przedszkolach.

P: Który zespół disco polo nagrał „Majteczki w kropeczki”?
A: Akcent
B: Boys
C: Bayer Full
D: Top One
POPRAWNA: C
W: „Majteczki w kropeczki” to przebój Bayer Full, zespołu Sławomira Świerzyńskiego. Był bardzo popularny w latach 90.

P: Który zespół disco polo nagrał przebój „Jesteś szalona”?
A: Bayer Full
B: Boys
C: Akcent
D: Shazza
POPRAWNA: B
W: „Jesteś szalona” to przebój zespołu Boys z Marcinem Millerem. To jedna z najbardziej znanych piosenek disco polo.

P: Jak nazywa się taneczny gatunek muzyki z prostymi melodiami, bardzo popularny w Polsce w latach 90.?
A: Disco polo
B: Hip-hop
C: Punk
D: Jazz
POPRAWNA: A
W: Disco polo grano na weselach i festynach, a w telewizji leciało w programach takich jak „Disco Relax”. Najwięcej zespołów pochodziło z Podlasia.

P: Który zespół nagrał piosenkę „Kryzysowa narzeczona”?
A: Perfect
B: Lady Pank
C: Kombi
D: Lombard
POPRAWNA: B
W: „Kryzysowa narzeczona” to przebój Lady Pank z lat 80. Zespół miał wtedy mnóstwo hitów na listach przebojów.

P: Który zespół nagrał piosenkę „Nie płacz Ewka”?
A: Perfect
B: Lady Pank
C: Budka Suflera
D: Dżem
POPRAWNA: A
W: „Nie płacz Ewka” to przebój Perfectu z lat 80., śpiewany przez Grzegorza Markowskiego.

P: Który zespół nagrał piosenkę „Cykady na Cykladach”?
A: Republika
B: Bajm
C: Lombard
D: Maanam
POPRAWNA: D
W: „Cykady na Cykladach” to wakacyjny przebój Maanamu z Korą. Cyklady to greckie wyspy.

P: Który zespół nagrał piosenkę „Telefony”?
A: Perfect
B: Kult
C: Republika
D: Kombi
POPRAWNA: C
W: „Telefony” to jeden z przebojów Republiki z lat 80. Zespół Grzegorza Ciechowskiego wyróżniał się nowoczesnym brzmieniem.

P: Który zespół nagrał piosenkę zatytułowaną po prostu „Polska”?
A: Perfect
B: Kult
C: T.Love
D: Lady Pank
POPRAWNA: B
W: „Polska” Kultu to krytyczny i ironiczny obraz kraju lat 80. To jeden z najsłynniejszych utworów zespołu.

P: Który zespół nagrał piosenkę „Wehikuł czasu”?
A: TSA
B: Budka Suflera
C: Dżem
D: Republika
POPRAWNA: C
W: „Wehikuł czasu” to jedna z najpiękniejszych piosenek Dżemu, śpiewana przez Ryszarda Riedla.

P: Który zespół nagrał piosenkę „Józek, nie daruję ci tej nocy”?
A: Bajm
B: Lombard
C: Maanam
D: Papa Dance
POPRAWNA: A
W: To przebój Bajmu z lat 80., śpiewany przez Beatę Kozidrak.

P: Który zespół nagrał piosenkę „Szklana pogoda”?
A: Republika
B: Perfect
C: Bajm
D: Lombard
POPRAWNA: D
W: „Szklana pogoda” to przebój Lombardu z Małgorzatą Ostrowską. Lombard był jednym z najpopularniejszych zespołów lat 80.

P: Który zespół nagrał anglojęzyczny przebój „Son of the Blue Sky”?
A: Wilki
B: Myslovitz
C: Hey
D: Lady Pank
POPRAWNA: A
W: „Son of the Blue Sky” to przebój Wilków z początku lat 90. Wilki śpiewały po polsku i po angielsku.

P: Który zespół nagrał piosenkę „Zanim zrozumiesz”?
A: Wilki
B: Hey
C: Bajm
D: Varius Manx
POPRAWNA: D
W: „Zanim zrozumiesz” to przebój Varius Manx z lat 90., śpiewany przez Anitę Lipnicką.

P: Kto reprezentował Polskę w pierwszym występie na Eurowizji w 1994 roku?
A: Justyna Steczkowska
B: Kasia Kowalska
C: Edyta Górniak
D: Kayah
POPRAWNA: C
W: Edyta Górniak zaśpiewała w Dublinie piosenkę „To nie ja!”. Polska debiutowała wtedy na Eurowizji.

P: Które miejsce zajęła Edyta Górniak na Eurowizji w 1994 roku?
A: Pierwsze
B: Drugie
C: Piąte
D: Dziesiąte
POPRAWNA: B
W: Edyta Górniak zajęła 2. miejsce. To najlepszy wynik Polski w historii konkursu.

P: Jaką piosenkę zaśpiewała Edyta Górniak na Eurowizji w 1994 roku?
A: „Sama”
B: „To nie ja!”
C: „Ale jestem”
D: „To takie proste”
POPRAWNA: B
W: „To nie ja!” to piosenka, z którą Górniak zajęła 2. miejsce. Pozostałe tytuły zaśpiewali reprezentanci Polski w kolejnych latach.

P: Kto nagrał z Goranem Bregoviciem przebojową płytę w 1999 roku?
A: Kayah
B: Edyta Górniak
C: Urszula
D: Kasia Kowalska
POPRAWNA: A
W: Płyta „Kayah i Bregović” sprzedała się w setkach tysięcy egzemplarzy. Znalazły się na niej przeboje „Prawy do lewego” i „Śpij kochanie, śpij”.

P: Który zespół nagrał piosenkę „Zawsze tam, gdzie ty”?
A: Kombi
B: Perfect
C: Lady Pank
D: Republika
POPRAWNA: C
W: „Zawsze tam, gdzie ty” to romantyczna ballada Lady Pank. Należy do największych przebojów zespołu.

P: Który zespół nagrał piosenkę „Chcemy być sobą”?
A: Republika
B: Lady Pank
C: Kult
D: Perfect
POPRAWNA: D
W: „Chcemy być sobą” to jeden z pierwszych przebojów Perfectu z 1981 roku. Młodzi ludzie słyszeli w nim pragnienie wolności.

P: Który zespół nagrał piosenkę „Boskie Buenos”?
A: Lombard
B: Bajm
C: Maanam
D: Republika
POPRAWNA: C
W: „Boskie Buenos” to wczesny przebój Maanamu. Kora śpiewa w nim o Buenos Aires.

P: Który zespół nagrał piosenkę „King”?
A: T.Love
B: Kult
C: Big Cyc
D: Wilki
POPRAWNA: A
W: „King” to przebój T.Love z lat 90., śpiewany przez Muńka Staszczyka.

P: Która piosenkarka śpiewa piosenkę „Konik na biegunach”?
A: Majka Jeżowska
B: Urszula
C: Maryla Rodowicz
D: Beata Kozidrak
POPRAWNA: B
W: „Konik na biegunach” to jeden z pierwszych dużych przebojów Urszuli z lat 80.

P: W jakim mieście w Wielkopolsce odbywał się słynny festiwal rockowy lat 80.?
A: W Kołobrzegu
B: W Opolu
C: W Sopocie
D: W Jarocinie
POPRAWNA: D
W: Festiwal w Jarocinie był najważniejszym miejscem polskiego rocka i punka w latach 80. Zaczynało tam wiele słynnych zespołów.

P: W jakim mieście od 1963 roku odbywa się Krajowy Festiwal Piosenki Polskiej?
A: W Krakowie
B: W Sopocie
C: W Opolu
D: W Jarocinie
POPRAWNA: C
W: Festiwal w Opolu odbywa się w amfiteatrze od 1963 roku. Na jego scenie występowały prawie wszystkie gwiazdy polskiej muzyki.

P: W którym nadmorskim mieście odbywają się festiwale w Operze Leśnej?
A: W Gdyni
B: W Sopocie
C: W Kołobrzegu
D: W Międzyzdrojach
POPRAWNA: B
W: Opera Leśna w Sopocie to amfiteatr w lesie, w którym od lat odbywa się festiwal piosenki.

P: Kto zorganizował festiwal Przystanek Woodstock?
A: Jurek Owsiak
B: Kazik Staszewski
C: Marek Niedźwiecki
D: Wojciech Mann
POPRAWNA: A
W: Jurek Owsiak, twórca Wielkiej Orkiestry Świątecznej Pomocy, zorganizował Przystanek Woodstock w 1995 roku. Był to podziękowanie dla wolontariuszy.

P: Na czym najczęściej słuchano muzyki z własnych nagrań w Polsce lat 80.?
A: W serwisach streamingowych
B: Na płytach CD
C: Na pendrive'ach
D: Na kasetach magnetofonowych
POPRAWNA: D
W: Kasety magnetofonowe były tanie i można było na nie nagrywać piosenki z radia. Płyty CD rozpowszechniły się dopiero w latach 90.

P: Kto jest liderem zespołu Ich Troje, znanym z kolorowych włosów?
A: Michał Wiśniewski
B: Krzysztof Skiba
C: Muniek Staszczyk
D: Robert Gawliński
POPRAWNA: A
W: Michał Wiśniewski założył Ich Troje w Łodzi w połowie lat 90. Wyróżniał się kolorowymi fryzurami.

P: Od nazwy jakiego miasta pochodzi nazwa zespołu Myslovitz?
A: Mielec
B: Myślenice
C: Mszana
D: Mysłowice
POPRAWNA: D
W: Myslovitz to dawna, niemiecka nazwa Mysłowic na Śląsku, miasta, z którego pochodzi zespół.

P: Który zespół nagrał piosenkę „Baranek”?
A: T.Love
B: Kult
C: Big Cyc
D: Dżem
POPRAWNA: B
W: „Baranek” to przebój Kultu. Słowa napisał Stanisław Staszewski, ojciec Kazika.

P: Który zespół nagrał piosenkę „Krakowski spleen”?
A: Bajm
B: Lombard
C: Maanam
D: Myslovitz
POPRAWNA: C
W: „Krakowski spleen” to przebój krakowskiego Maanamu. „Spleen” oznacza melancholię i smutek.

P: Który zespół nagrał piosenkę „List do M.”?
A: Wilki
B: Budka Suflera
C: Dżem
D: Hey
POPRAWNA: C
W: „List do M.” to przejmująca ballada Dżemu, śpiewana przez Ryszarda Riedla.

P: Jak nazywał się najpopularniejszy program telewizyjny Polsatu z teledyskami disco polo w latach 90.?
A: Teleranek
B: Szansa na sukces
C: Muzyczna Jedynka
D: Disco Relax
POPRAWNA: D
W: W „Disco Relax” na Polsacie można było co tydzień oglądać teledyski zespołów disco polo. Program był ogromnie popularny.

P: Jak nazywał się program TVP, w którym amatorzy śpiewali piosenki wybranej gwiazdy?
A: Idol
B: Szansa na sukces
C: Mam talent
D: Disco Relax
POPRAWNA: B
W: „Szansa na sukces” zadebiutowała w 1993 roku. Amatorzy śpiewali piosenki zaproszonej gwiazdy, a program prowadził Wojciech Mann.

P: Co oznaczał skrót „Trójka” dla fanów muzyki w Polsce?
A: Program Trzeci Polskiego Radia
B: Trzeci kanał telewizji
C: Trzecią listę przebojów Opola
D: Trzeci festiwal w Jarocinie
POPRAWNA: A
W: Program Trzeci Polskiego Radia, czyli Trójka, słynął z ambitnej muzyki i Listy Przebojów. Wiele osób nagrywało z niego piosenki na kasety.

P: Jaki instrument słychać w charakterystycznych melodiach zespołu Kombi?
A: Skrzypce
B: Akordeon
C: Syntezator
D: Harfę
POPRAWNA: C
W: Kombi słynęło z brzmienia syntezatorów, na których grał Sławomir Łosowski. Było to bardzo modne w latach 80.

P: Jaki gatunek muzyki grał zespół Dżem?
A: Disco polo
B: Blues i rock
C: Hip-hop
D: Muzykę klasyczną
POPRAWNA: B
W: Dżem gra bluesa i rocka. To jeden z najważniejszych zespołów bluesowych w historii polskiej muzyki.

P: Kto śpiewa piosenkę „Byłaś serca biciem”?
A: Zbigniew Wodecki
B: Ryszard Rynkowski
C: Krzysztof Krawczyk
D: Andrzej Zaucha
POPRAWNA: D
W: „Byłaś serca biciem” to romantyczny przebój Andrzeja Zauchy. Zaucha śpiewał z ogromnym wyczuciem jazzu i soulu.

P: Który zespół nagrał piosenkę „Statki na niebie”?
A: De Mono
B: Kombi
C: Papa Dance
D: Lady Pank
POPRAWNA: A
W: „Statki na niebie” to przebój De Mono z lat 80., śpiewany przez Andrzeja Krzywego.

P: Który zespół nagrał piosenkę „Kocham wolność”?
A: Kult
B: Lady Pank
C: Chłopcy z Placu Broni
D: Perfect
POPRAWNA: C
W: „Kocham wolność” to przebój Chłopców z Placu Broni, zespołu Bogdana Łyszkiewicza. Nazwa nawiązuje do powieści Ferenca Molnára.

P: Który zespół nagrał piosenkę „Kocham cię jak Irlandię”?
A: Republika
B: Kobranocka
C: Elektryczne Gitary
D: Big Cyc
POPRAWNA: B
W: „Kocham cię jak Irlandię” to przebój Kobranocki, zespołu z Torunia.

P: Który zespół nagrał piosenkę „Jedwab”?
A: Papa Dance
B: Republika
C: Kombi
D: Róże Europy
POPRAWNA: D
W: „Jedwab” to przebój Róż Europy z Piotrem Klattem. Utwór często grały radia.

P: Kto śpiewa piosenkę „Skłamałam”?
A: Edyta Bartosiewicz
B: Kasia Kowalska
C: Kayah
D: Urszula
POPRAWNA: A
W: Edyta Bartosiewicz to rockowa wokalistka i autorka tekstów. „Skłamałam” to jeden z jej największych przebojów lat 90.

P: Który zespół nagrał piosenkę „Hi-Fi”?
A: Bajm
B: Lombard
C: Wanda i Banda
D: Maanam
POPRAWNA: C
W: „Hi-Fi” to przebój Wandy i Bandy z lat 80. Zespołem dowodziła rockowa wokalistka Wanda Kwietniewska.

P: Który zespół nagrał piosenkę „Obudź się”?
A: Perfect
B: Oddział Zamknięty
C: Lady Pank
D: Turbo
POPRAWNA: B
W: „Obudź się” to rockowy przebój Oddziału Zamkniętego z lat 80., śpiewany przez Krzysztofa Jaryczewskiego.

P: Który heavymetalowy zespół nagrał piosenkę „Dorosłe dzieci”?
A: Dżem
B: TSA
C: Kat
D: Turbo
POPRAWNA: D
W: „Dorosłe dzieci” to przebój Turbo z 1983 roku. To jedna z najbardziej znanych ballad polskiego metalu.

P: Który zespół nagrał piosenkę „Wieża radości, wieża samotności”?
A: Sztywny Pal Azji
B: Kult
C: Republika
D: Lady Pank
POPRAWNA: A
W: To największy przebój Sztywnego Pala Azji z lat 80. Zespół ma jedną z najbardziej zaskakujących nazw w polskim rocku.

P: Pod jakim pseudonimem Grzegorz Ciechowski nagrywał płyty solowe?
A: Kapitan Toruń
B: Pan Republika
C: G.C. Band
D: Obywatel G.C.
POPRAWNA: D
W: Jako Obywatel G.C. Ciechowski nagrał m.in. przebój „Nie pytaj o Polskę”. Skrót G.C. to jego inicjały.

P: Kto śpiewa piosenkę „Nie pytaj o Polskę”?
A: Obywatel G.C.
B: Kult
C: Perfect
D: T.Love
POPRAWNA: A
W: „Nie pytaj o Polskę” Obywatela G.C., czyli Grzegorza Ciechowskiego, ukazała się w 1988 roku. To jedna z najważniejszych polskich piosenek tamtych lat.

P: Jak nazywa się zespół z Lublina, w którym śpiewa Beata Kozidrak?
A: Lombard
B: Bajm
C: Budka Suflera
D: Maanam
POPRAWNA: B
W: Bajm i Budka Suflera to dwa wielkie zespoły z Lublina. W Bajmie śpiewa Beata Kozidrak.

P: Która piosenkarka nazywana jest „królową disco polo”?
A: Urszula
B: Kayah
C: Shazza
D: Edyta Górniak
POPRAWNA: C
W: Shazza, czyli Magdalena Pańkowska, była największą gwiazdą disco polo lat 90. Dlatego nazywano ją królową tego gatunku.

P: Która piosenkarka jest córką Anny Jantar i od dziecka śpiewa na scenie?
A: Natalia Kukulska
B: Kasia Kowalska
C: Anita Lipnicka
D: Justyna Steczkowska
POPRAWNA: A
W: Natalia Kukulska jest córką Anny Jantar i kompozytora Jarosława Kukulskiego. Śpiewała już jako mała dziewczynka.

P: Która piosenkarka zaśpiewała na Eurowizji w 1995 roku piosenkę „Sama”?
A: Edyta Górniak
B: Justyna Steczkowska
C: Kasia Kowalska
D: Anna Maria Jopek
POPRAWNA: B
W: Justyna Steczkowska pojechała na Eurowizję rok po Edycie Górniak. Słynie z bardzo szerokiej skali głosu.

P: Jak nazywał się słynny utwór Jacka Kaczmarskiego, który stał się hymnem „Solidarności”?
A: „Chcemy być sobą”
B: „Polska”
C: „Autobiografia”
D: „Mury”
POPRAWNA: D
W: „Mury” Jacka Kaczmarskiego śpiewano na strajkach i manifestacjach w latach 80. Stały się symbolem walki o wolność.

P: Który zespół nagrał piosenkę „Tańcz głupia, tańcz”?
A: Kombi
B: Perfect
C: Lady Pank
D: Papa Dance
POPRAWNA: C
W: „Tańcz głupia, tańcz” to jeden z przebojów Lady Pank z lat 80. Muzykę do większości piosenek zespołu pisał Jan Borysewicz.

P: Który zespół nagrał piosenkę „Kołysanka dla nieznajomej”?
A: Dżem
B: Perfect
C: Republika
D: Budka Suflera
POPRAWNA: B
W: „Kołysanka dla nieznajomej” to spokojna ballada Perfectu, śpiewana przez Grzegorza Markowskiego.

P: Który zespół nagrał piosenkę „Śmierć w bikini”?
A: Lady Pank
B: Maanam
C: Republika
D: Kult
POPRAWNA: C
W: „Śmierć w bikini” to przebój Republiki z lat 80. Republika grała nowoczesnego rocka inspirowanego nową falą.

P: Który zespół nagrał piosenkę „Jestem z miasta”?
A: Kult
B: T.Love
C: Big Cyc
D: Elektryczne Gitary
POPRAWNA: D
W: „Jestem z miasta” to przebój Elektrycznych Gitar. Zespół zasłynął dowcipnymi tekstami o codziennym życiu.

P: Który zespół nagrał piosenkę „Sen o Victorii”?
A: Dżem
B: Budka Suflera
C: TSA
D: Perfect
POPRAWNA: A
W: „Sen o Victorii” to jedna z najbardziej znanych ballad Dżemu. Ryszard Riedel śpiewał ją z ogromnymi emocjami.

P: Który zespół nagrał piosenkę „Scenariusz dla moich sąsiadów”?
A: Myslovitz
B: Hey
C: Wilki
D: Kult
POPRAWNA: A
W: „Scenariusz dla moich sąsiadów” to przebój Myslovitz z końca lat 90. Znalazł się na tej samej płycie co „Długość dźwięku samotności”.

P: Który zespół nagrał piosenkę „Eli lama sabachtani”?
A: Hey
B: Kult
C: Armia
D: Wilki
POPRAWNA: D
W: To przebój Wilków z początku lat 90. Tytuł to słowa Jezusa na krzyżu w języku aramejskim.

P: Który artysta nagrał piosenkę „12 groszy”?
A: Muniek
B: Liroy
C: Kazik
D: Skiba
POPRAWNA: C
W: „12 groszy” to jeden z najbardziej znanych solowych utworów Kazika Staszewskiego, lidera Kultu.

P: Który zespół nagrał przebój „Black and White”?
A: Papa Dance
B: Kombi
C: Republika
D: Lady Pank
POPRAWNA: B
W: „Black and White” to jeden z przebojów Kombi z lat 80. Zespół miał nowoczesne, syntezatorowe brzmienie.

# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: Który gitarzysta założył zespół Lady Pank i skomponował większość jego przebojów?
A: Marek Jackowski
B: Zbigniew Hołdys
C: Jan Borysewicz
D: Wojciech Hoffmann
POPRAWNA: C
W: Jan Borysewicz założył Lady Pank na początku lat 80. Pisał muzykę, a teksty często tworzył Andrzej Mogielnicki.

P: Który muzyk był liderem i gitarzystą Perfectu, autorem wielu jego piosenek?
A: Romuald Lipko
B: Jan Borysewicz
C: Grzegorz Ciechowski
D: Zbigniew Hołdys
POPRAWNA: D
W: Zbigniew Hołdys założył Perfect i napisał wiele jego przebojów. Śpiewał w nim Grzegorz Markowski.

P: Jak naprawdę nazywała się Kora z zespołu Maanam?
A: Olga Jackowska
B: Katarzyna Nosowska
C: Beata Kozidrak
D: Urszula Kasprzak
POPRAWNA: A
W: Kora to Olga Jackowska. Nazwisko miała po mężu, Marku Jackowskim, gitarzyście Maanamu.

P: Który gitarzysta współtworzył Maanam razem z Korą?
A: Jan Borysewicz
B: Marek Jackowski
C: Zbigniew Hołdys
D: Wojciech Waglewski
POPRAWNA: B
W: Marek Jackowski założył Maanam i grał w nim na gitarze. Był też autorem muzyki do wielu piosenek zespołu.

P: Z jakim wyglądem kojarzyli się muzycy Republiki w latach 80.?
A: Z kolorowymi irokezami
B: Z czarno-białymi strojami
C: Z kowbojskimi kapeluszami
D: Ze strojami ludowymi
POPRAWNA: B
W: Republika występowała w czarno-białych strojach, z czarno-białymi okładkami płyt. Pasowało to do jej chłodnego, nowofalowego brzmienia.

P: Który zespół z Opola uważa się za pierwszy polski zespół heavymetalowy?
A: Turbo
B: Kat
C: TSA
D: Dżem
POPRAWNA: C
W: TSA powstało w Opolu pod koniec lat 70. Wokalistą był Marek Piekarczyk o charakterystycznym, wysokim głosie.

P: Z jakiego miasta pochodzi zespół Dżem?
A: Z Tychów
B: Z Krakowa
C: Z Gdańska
D: Z Lublina
POPRAWNA: A
W: Dżem powstał w Tychach na Śląsku. Do dziś jest jednym z najbardziej lubianych zespołów w Polsce.

P: Z jakiego miasta pochodzi zespół Maanam?
A: Z Torunia
B: Z Warszawy
C: Z Poznania
D: Z Krakowa
POPRAWNA: D
W: Maanam to zespół z Krakowa. Miasto pojawia się nawet w tytule przeboju „Krakowski spleen”.

P: Z jakiego miasta pochodzi zespół Republika?
A: Z Lublina
B: Z Gdańska
C: Z Torunia
D: Z Opola
POPRAWNA: C
W: Republika powstała w Toruniu. Z tego miasta pochodzą też Kobranocka i wielu innych muzyków rockowych.

P: Z jakiego miasta pochodzi zespół Hey?
A: Z Wrocławia
B: Ze Szczecina
C: Z Gdańska
D: Z Łodzi
POPRAWNA: B
W: Hey powstał w Szczecinie na początku lat 90. Z tego miasta pochodzi też Katarzyna Nosowska.

P: Z jakiego miasta pochodzi zespół Lombard?
A: Z Katowic
B: Z Lublina
C: Z Krakowa
D: Z Poznania
POPRAWNA: D
W: Lombard powstał w Poznaniu pod koniec lat 70. W latach 80. należał do czołówki polskiego rocka.

P: Jak naprawdę ma na imię Muniek Staszczyk z T.Love?
A: Zygmunt
B: Michał
C: Marian
D: Mieczysław
POPRAWNA: A
W: Muniek to zdrobnienie od imienia Zygmunt. Pod tym przydomkiem zna go cała Polska.

P: Jak brzmi pełne imię Kazika Staszewskiego?
A: Kajetan
B: Karol
C: Kazimierz
D: Krzysztof
POPRAWNA: C
W: Kazik to zdrobnienie od imienia Kazimierz. Wszyscy fani zwracają się do niego właśnie tak.

P: Jaki zawód poza muzyką wykonuje Kuba Sienkiewicz z Elektrycznych Gitar?
A: Jest pilotem
B: Jest lekarzem neurologiem
C: Jest nauczycielem
D: Jest prawnikiem
POPRAWNA: B
W: Kuba Sienkiewicz to lekarz neurolog, który przez lata łączył pracę w szpitalu z graniem w zespole.

P: Kto jest wokalistą zespołu Big Cyc?
A: Muniek Staszczyk
B: Kazik Staszewski
C: Kuba Sienkiewicz
D: Krzysztof Skiba
POPRAWNA: D
W: Krzysztof Skiba to wokalista Big Cyca, a także satyryk i showman. Zespół słynie z ironicznych tekstów.

P: Z jakiego miasta pochodzi raper Liroy, autor „Scyzoryka”?
A: Z Kielc
B: Z Katowic
C: Z Poznania
D: Z Łodzi
POPRAWNA: A
W: Liroy pochodzi z Kielc, a mieszkańców tego miasta żartobliwie nazywa się „scyzorykami”. Stąd tytuł jego przeboju.

P: Z jakiego miasta pochodzi hip-hopowy zespół Kaliber 44?
A: Z Katowic
B: Z Warszawy
C: Z Gdańska
D: Z Wrocławia
POPRAWNA: A
W: Kaliber 44 powstał w Katowicach. W 1996 roku wydał płytę „Księga Tajemnicza. Prolog”, która zmieniła polski hip-hop.

P: Która piosenkarka reprezentowała Polskę na Eurowizji w 1996 roku z piosenką „Chcę znać swój grzech”?
A: Justyna Steczkowska
B: Edyta Górniak
C: Kasia Kowalska
D: Anna Maria Jopek
POPRAWNA: C
W: Kasia Kowalska była jedną z największych rockowych gwiazd lat 90. Na Eurowizji zaśpiewała po polsku.

P: Która wokalistka zaśpiewała na Eurowizji w 1997 roku piosenkę „Ale jestem”?
A: Natalia Kukulska
B: Kasia Kowalska
C: Kayah
D: Anna Maria Jopek
POPRAWNA: D
W: Anna Maria Jopek śpiewa jazz i muzykę popową. Na Eurowizji wystąpiła w Dublinie.

P: Kto prowadził Listę Przebojów Programu Trzeciego Polskiego Radia?
A: Wojciech Mann
B: Marek Niedźwiecki
C: Jurek Owsiak
D: Kuba Wojewódzki
POPRAWNA: B
W: Marek Niedźwiecki prowadził Listę Przebojów Trójki od jej początku. Słuchacze co tydzień głosowali na swoje ulubione piosenki.

P: W którym roku zagrał pierwszy Finał Wielkiej Orkiestry Świątecznej Pomocy?
A: W 1999
B: W 1985
C: W 1993
D: W 2001
POPRAWNA: C
W: Pierwszy Finał WOŚP odbył się w styczniu 1993 roku. Jurek Owsiak zbierał wtedy pieniądze na sprzęt dla oddziałów kardiochirurgii dziecięcej.

P: Która stacja ruszyła w Krakowie w 1990 roku jako jedna z pierwszych prywatnych rozgłośni w Polsce?
A: Radio Eska
B: Radio Zet
C: Radio Maryja
D: RMF FM
POPRAWNA: D
W: RMF FM zaczęło nadawać w 1990 roku z Krakowa. Wcześniej w Polsce działało tylko radio państwowe.

P: W jakim musicalu zasłynęła na początku lat 90. Edyta Górniak?
A: „Metro”
B: „Koty”
C: „Upiór w operze”
D: „Skrzypek na dachu”
POPRAWNA: A
W: „Metro” Janusza Józefowicza i Janusza Stokłosy wystawiano w Teatrze Dramatycznym w Warszawie. Grało w nim wielu młodych artystów, którzy później zostali gwiazdami.

P: Który zespół nagrał w latach 80. przebój „Bananowy song”?
A: Kombi
B: Vox
C: Papa Dance
D: Lady Pank
POPRAWNA: B
W: „Bananowy song” śpiewał zespół Vox, w którym występował wtedy Ryszard Rynkowski.

P: Jaki gatunek muzyki grał warszawski zespół Dezerter?
A: Punk rock
B: Disco polo
C: Jazz
D: Bluesa
POPRAWNA: A
W: Dezerter to jeden z najważniejszych polskich zespołów punkowych lat 80. Jego teksty krytykowały władzę i cenzura często je zatrzymywała.

P: Kto śpiewa piosenkę „W domach z betonu nie ma wolnej miłości”?
A: Wanda Kwietniewska
B: Urszula
C: Kora
D: Martyna Jakubowicz
POPRAWNA: D
W: To przebój Martyny Jakubowicz z początku lat 80. Piosenka opowiada o życiu w szarych blokach z wielkiej płyty.

P: Kto jest liderem zespołu Voo Voo?
A: Lech Janerka
B: Wojciech Waglewski
C: Tomasz Budzyński
D: Robert Brylewski
POPRAWNA: B
W: Wojciech Waglewski założył Voo Voo w 1985 roku. Zespół łączy rocka, jazz i muzykę świata.

P: Od tytułu jakiej piosenki wzięła się nazwa zespołu Lady Pank?
A: „Panki z Warszawy”
B: „Lady in Red”
C: „Mała Lady Punk”
D: „Lady Madonna”
POPRAWNA: C
W: Nazwa pochodzi od piosenki „Mała Lady Punk”. Angielskie słowo „Punk” zapisano w nazwie po polsku jako „Pank”.

P: Który zespół nagrał piosenkę „Nieustanne tango”?
A: Lady Pank
B: Maanam
C: Republika
D: Kombi
POPRAWNA: C
W: „Nieustanne tango” to jeden z najbardziej znanych utworów Republiki z lat 80.

P: Który zespół nagrał piosenkę „Lucciola”?
A: Maanam
B: Bajm
C: Lombard
D: Varius Manx
POPRAWNA: A
W: „Lucciola” to przebój Maanamu z lat 80. Po włosku słowo to oznacza świetlika.

P: Który zespół nagrał piosenkę „Vademecum skauta”?
A: T.Love
B: Perfect
C: Kult
D: Lady Pank
POPRAWNA: D
W: „Vademecum skauta” to jeden z przebojów Lady Pank z lat 80. Słowo „vademecum” oznacza poradnik.

P: Który zespół nagrał piosenkę „Ale wkoło jest wesoło”?
A: Lady Pank
B: Perfect
C: Kult
D: Big Cyc
POPRAWNA: B
W: „Ale wkoło jest wesoło” to przebój Perfectu z ironicznym tekstem o szarej rzeczywistości lat 80.

P: Który zespół nagrał piosenkę „Biała armia”?
A: Maanam
B: Lombard
C: Bajm
D: Wilki
POPRAWNA: C
W: „Biała armia” to przebój Bajmu z początku lat 90., śpiewany przez Beatę Kozidrak.

P: Który zespół nagrał piosenkę „Adriatyk, ocean gorący”?
A: Maanam
B: Lombard
C: Papa Dance
D: Kombi
POPRAWNA: B
W: „Adriatyk, ocean gorący” to wakacyjny przebój Lombardu. Adriatyk był wtedy wymarzonym kierunkiem podróży dla Polaków.

P: Który zespół nagrał piosenkę „Celina”?
A: Kult
B: T.Love
C: Elektryczne Gitary
D: Dżem
POPRAWNA: A
W: „Celina” to piosenka Kultu ze słowami Stanisława Staszewskiego. Kult nagrał jego utwory na płycie „Tata Kazika”.

P: Który zespół nagrał piosenkę „IV LO”?
A: Big Cyc
B: Kult
C: Hey
D: T.Love
POPRAWNA: D
W: „IV LO” to przebój T.Love o czasach liceum. Muniek Staszczyk chodził do szkoły w Częstochowie.

P: Który zespół nagrał piosenkę „Moja i twoja nadzieja”?
A: Myslovitz
B: Hey
C: Wilki
D: Varius Manx
POPRAWNA: B
W: „Moja i twoja nadzieja” to jedna z najbardziej znanych piosenek Hey, śpiewana przez Katarzynę Nosowską.

P: Który zespół nagrał piosenkę „Piosenka księżycowa”?
A: Bajm
B: Hey
C: Varius Manx
D: Republika
POPRAWNA: C
W: „Piosenka księżycowa” to przebój Varius Manx z Kasią Stankiewicz. Zespół był jednym z najpopularniejszych w latach 90.

P: Która piosenkarka nagrała przebój „Jestem kobietą”?
A: Edyta Górniak
B: Kayah
C: Urszula
D: Kasia Kowalska
POPRAWNA: A
W: „Jestem kobietą” to przebój Edyty Górniak z lat 90. Górniak słynie z wyjątkowo mocnego głosu.

P: Która piosenkarka nagrała przebój „Supermenka”?
A: Kasia Kowalska
B: Edyta Górniak
C: Natalia Kukulska
D: Kayah
POPRAWNA: D
W: „Supermenka” to przebój Kayah z drugiej połowy lat 90. Kayah pisze dużą część swoich tekstów.

P: Która piosenkarka nagrała przebój „Im więcej ciebie, tym mniej”?
A: Anita Lipnicka
B: Kasia Kowalska
C: Natalia Kukulska
D: Justyna Steczkowska
POPRAWNA: C
W: „Im więcej ciebie, tym mniej” to przebój Natalii Kukulskiej z lat 90. Jako dorosła artystka nagrywała pop i soul.

P: Który piosenkarz i skrzypek nagrał wakacyjny przebój „Chałupy welcome to”?
A: Krzysztof Krawczyk
B: Andrzej Zaucha
C: Ryszard Rynkowski
D: Zbigniew Wodecki
POPRAWNA: D
W: Zbigniew Wodecki był skrzypkiem, trębaczem i wokalistą. „Chałupy welcome to” to żartobliwa piosenka o miejscowości na Helu.

P: Który zespół nagrał piosenkę „Gdy nie ma dzieci”?
A: Kult
B: Big Cyc
C: T.Love
D: Elektryczne Gitary
POPRAWNA: A
W: „Gdy nie ma dzieci” to jeden z przebojów Kultu. Kazik śpiewa w nim z humorem o życiu rodziców.

P: Która wokalistka zastąpiła Anitę Lipnicką w zespole Varius Manx?
A: Kasia Kowalska
B: Kasia Stankiewicz
C: Edyta Bartosiewicz
D: Katarzyna Nosowska
POPRAWNA: B
W: Gdy Anita Lipnicka odeszła, by śpiewać solo, w Varius Manx zaczęła śpiewać Kasia Stankiewicz. Z nią zespół nagrał „Orła cień”.

P: Jak brzmiało hasło festiwalu Przystanek Woodstock?
A: Graj, Śpiewaj, Pomagaj
B: Pokój, Wolność, Rock
C: Miłość, Przyjaźń, Muzyka
D: Głośniej, Szybciej, Mocniej
POPRAWNA: C
W: Hasło „Miłość, Przyjaźń, Muzyka” dobrze oddawało pokojowy klimat festiwalu. Bilety na niego były darmowe.

P: Z jakiego miasta pochodzi zespół Kombi?
A: Z Łodzi
B: Z Opola
C: Z Lublina
D: Z Gdańska
POPRAWNA: D
W: Kombi powstało w Gdańsku w latach 70. Sławomir Łosowski prowadził zespół i grał na syntezatorach.

P: Który zespół nagrał przebój „Peggy Brown”?
A: Myslovitz
B: Wilki
C: Hey
D: T.Love
POPRAWNA: A
W: „Peggy Brown” to przebój Myslovitz z lat 90. Zespół z Mysłowic stał się wtedy gwiazdą polskiego rocka.

P: Który zespół nagrał piosenkę „Nie będę Julią”?
A: Lombard
B: Wanda i Banda
C: Maanam
D: Bajm
POPRAWNA: B
W: „Nie będę Julią” to przebój Wandy i Bandy z lat 80. Tytuł nawiązuje do Szekspirowskiej Julii.

P: Który zespół nagrał przebój „Ta sama chwila”?
A: Lombard
B: Bajm
C: Hey
D: Maanam
POPRAWNA: B
W: „Ta sama chwila” to przebój Bajmu z Beatą Kozidrak. Bajm ma na koncie dziesiątki hitów od lat 80.

P: Który zespół nagrał przebój „Dwa serca, dwa smutki”?
A: Perfect
B: Budka Suflera
C: Lombard
D: Bajm
POPRAWNA: D
W: „Dwa serca, dwa smutki” to jeden z najpopularniejszych przebojów Bajmu z lat 90.

# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: Kto zaśpiewał przebój Budki Suflera „Jolka, Jolka pamiętasz”?
A: Krzysztof Cugowski
B: Ryszard Rynkowski
C: Felicjan Andrzejczak
D: Romuald Lipko
POPRAWNA: C
W: Gdy Krzysztof Cugowski na jakiś czas odszedł z Budki Suflera, piosenkę zaśpiewał Felicjan Andrzejczak. Dla wielu jest to jego najważniejszy utwór.

P: W którym zespole grał Jan Borysewicz, zanim założył Lady Pank?
A: W Budce Suflerze
B: W Perfekcie
C: W Kombi
D: W Republice
POPRAWNA: A
W: Jan Borysewicz krótko grał w Budce Suflera. Potem założył Lady Pank z Andrzejem Mogielnickim jako autorem tekstów.

P: Na jakim instrumencie oprócz klawiszy grał Grzegorz Ciechowski w Republice?
A: Na skrzypcach
B: Na saksofonie
C: Na flecie poprzecznym
D: Na harmonijce ustnej
POPRAWNA: C
W: Ciechowski grał na flecie poprzecznym. Flet nadawał piosenkom Republiki wyjątkowy charakter.

P: Do melodii jakiego artysty Jacek Kaczmarski napisał „Mury”?
A: Leonarda Cohena
B: Boba Dylana
C: Włodzimierza Wysockiego
D: Lluísa Llacha
POPRAWNA: D
W: „Mury” to polski tekst do melodii katalońskiego pieśniarza Lluísa Llacha, z jego utworu „L'estaca”. Obie pieśni mówią o walce o wolność.

P: Który zespół reprezentował Polskę na Eurowizji w 1998 roku z piosenką „To takie proste”?
A: Sixteen
B: Ich Troje
C: Varius Manx
D: Wilki
POPRAWNA: A
W: Zespół Sixteen zaśpiewał na Eurowizji w Birmingham. Polska była wtedy w konkursie po raz piąty.

P: Kto reprezentował Polskę na Eurowizji w 1999 roku z piosenką „Przytul mnie mocno”?
A: Ryszard Rynkowski
B: Mietek Szcześniak
C: Michał Wiśniewski
D: Krzysztof Kiljański
POPRAWNA: B
W: Mietek Szcześniak to wokalista o soulowym głosie. Zaśpiewał na Eurowizji w Jerozolimie.

P: W którym roku ukazała się debiutancka płyta Lady Pank?
A: W 1991
B: W 1979
C: W 1988
D: W 1983
POPRAWNA: D
W: Płyta „Lady Pank” z 1983 roku zawierała m.in. „Mniej niż zero” i „Kryzysową narzeczoną”. Szybko stała się bestsellerem.

P: W którym roku wystartowała Lista Przebojów Programu Trzeciego?
A: W 1989
B: W 1975
C: W 1982
D: W 1995
POPRAWNA: C
W: Pierwsze notowanie odbyło się w kwietniu 1982 roku, w czasie stanu wojennego. Przez kolejne dziesięciolecia była najważniejszą listą przebojów w Polsce.

P: Jak oficjalnie nazywał się festiwal w Jarocinie w latach 80.?
A: Festiwal Muzyki Młodej Generacji
B: Festiwal Polskiego Rocka
C: Festiwal Muzyki Niezależnej
D: Festiwal Piosenki Studenckiej
POPRAWNA: A
W: Oficjalna nazwa brzmiała Festiwal Muzyki Młodej Generacji. Dla młodzieży lat 80. był to symbol wolności w czasach PRL.

P: Jak naprawdę nazywa się raper Liroy?
A: Piotr Łuszcz
B: Piotr Marzec
C: Paweł Kukiz
D: Piotr Rogucki
POPRAWNA: B
W: Liroy to Piotr Marzec z Kielc. Piotr Łuszcz to prawdziwe imię i nazwisko Magika z Paktofoniki.

P: Jak brzmi nazwisko piosenkarki Urszuli?
A: Kasprzak
B: Kozidrak
C: Kowalska
D: Kukulska
POPRAWNA: A
W: Urszula to Urszula Kasprzak. Na scenie używa tylko imienia.

P: Kto był wokalistą zespołu Kombi w latach 80.?
A: Paweł Stasiak
B: Grzegorz Skawiński
C: Janusz Panasewicz
D: Krzysztof Jaryczewski
POPRAWNA: B
W: Grzegorz Skawiński śpiewał i grał na gitarze w Kombi. Później współtworzył zespół Kombii.

P: Kto był wokalistą zespołu Papa Dance?
A: Andrzej Krzywy
B: Grzegorz Skawiński
C: Paweł Stasiak
D: Piotr Klatt
POPRAWNA: C
W: Paweł Stasiak śpiewał w Papa Dance, gdy zespół święcił największe triumfy w latach 80.

P: Kto założył zespół Varius Manx?
A: Jan Borysewicz
B: Robert Gawliński
C: Wojciech Waglewski
D: Robert Janson
POPRAWNA: D
W: Robert Janson to kompozytor i multiinstrumentalista. Varius Manx za jego sprawą stał się gwiazdą lat 90.

P: Kto był liderem zespołu Brygada Kryzys?
A: Lech Janerka
B: Tomasz Budzyński
C: Robert Brylewski
D: Kazik Staszewski
POPRAWNA: C
W: Robert Brylewski, czyli „Malaria”, prowadził Brygadę Kryzys i później Armię. To jedna z najważniejszych postaci polskiego punka.

P: Kto jest wokalistą zespołu Armia?
A: Marek Piekarczyk
B: Robert Brylewski
C: Krzysztof Grabowski
D: Tomasz Budzyński
POPRAWNA: D
W: Tomasz Budzyński śpiewa w Armii od lat 80. Zespół łączy punk z ciężkim rockiem i duchowymi tekstami.

P: Wiersze którego poety śpiewa zespół Stare Dobre Małżeństwo?
A: Edwarda Stachury
B: Czesława Miłosza
C: Wisławy Szymborskiej
D: Juliana Tuwima
POPRAWNA: A
W: Stare Dobre Małżeństwo Krzysztofa Myszkowskiego śpiewa wiersze Edwarda Stachury i Jana Rybowicza. To czołowy zespół krainy łagodności.

P: Z jakiego miasta pochodzi metalowy zespół Kat?
A: Z Opola
B: Z Katowic
C: Z Poznania
D: Z Gdańska
POPRAWNA: B
W: Kat powstał w Katowicach. Jego wokalistą był Roman Kostrzewski, a zespół uważa się za pioniera polskiego thrash metalu.

P: Który gitarzysta założył i prowadzi zespół Turbo?
A: Jan Borysewicz
B: Wojciech Hoffmann
C: Andrzej Nowak
D: Zbigniew Hołdys
POPRAWNA: B
W: Wojciech Hoffmann założył Turbo w Poznaniu. Zespół grał heavy metal, a jego wokalistą był Grzegorz Kupczyk.

P: Jak brzmiała pierwotna nazwa zespołu T.Love?
A: Tylko Love
B: Teatr Love
C: Total Love
D: T.Love Alik
POPRAWNA: D
W: Zespół zaczynał jako T.Love Alik w Częstochowie. Później nazwę skrócono do T.Love.

P: Z jakiego miasta pochodzi zespół Slums Attack, którego liderem jest Peja?
A: Z Warszawy
B: Z Katowic
C: Z Poznania
D: Z Łodzi
POPRAWNA: C
W: Peja i Slums Attack wywodzą się z poznańskiego osiedla Rataje. Zespół działa od pierwszej połowy lat 90.

P: W którym zespole Magik rapował, zanim założył Paktofonikę?
A: W Kalibrze 44
B: W Slums Attack
C: W Molesta Ewenement
D: W Grammatiku
POPRAWNA: A
W: Magik, czyli Piotr Łuszcz, rapował w Kalibrze 44. Pod koniec lat 90. założył Paktofonikę z Fokusem i Rahimem.

P: Jak nazywa się debiutancka płyta zespołu Hey z 1993 roku?
A: „Sic!”
B: „Ho!”
C: „Karma”
D: „Fire”
POPRAWNA: D
W: „Fire” z 1993 roku sprzedała się bardzo dobrze i zrobiła z Hey gwiazdę. Była na niej piosenka „Teksański”.

P: Jaki zespół założył Sebastian Riedel, syn Ryszarda Riedla z Dżemu?
A: Wilki
B: Hey
C: Cree
D: Myslovitz
POPRAWNA: C
W: Sebastian Riedel założył zespół Cree, który gra bluesa i rocka. Kontynuuje w ten sposób rodzinną tradycję.

P: W jakiej miejscowości odbył się pierwszy Przystanek Woodstock w 1995 roku?
A: W Czymanowie
B: W Kostrzynie nad Odrą
C: W Żarach
D: W Jarocinie
POPRAWNA: A
W: Pierwszy Przystanek Woodstock odbył się w Czymanowie nad morzem. Potem festiwal przeniesiono do Żar, a od 2004 roku do Kostrzyna nad Odrą.

TEMAT: Polskie filmy lat 80. i 90.
MUZYKA: retro

# Pytania o fabułę polskich filmów z lat 80. i 90.: bohaterowie, wydarzenia i miejsca akcji.
# Bez pytań o reżyserów i aktorów.

# ================================== POZIOM 1 – pytania 1–5 (do 1 000 zł)
POZIOM: 1

P: Jaką funkcję pełni Ryszard Ochódzki w filmie „Miś”?
A: Jest kapitanem statku
B: Jest dyrektorem fabryki
C: Jest prezesem klubu sportowego
D: Jest burmistrzem miasta
POPRAWNA: C
W: Ochódzki to prezes klubu sportowego i sprytny kombinator. Zna wszystkie sposoby na załatwianie spraw w PRL.

P: Dokąd chce jak najszybciej wyjechać Ochódzki w filmie „Miś”?
A: Do Londynu
B: Do Paryża
C: Do Nowego Jorku
D: Do Rzymu
POPRAWNA: A
W: W londyńskim banku czekają pieniądze. Ochódzki musi się tam dostać przed kimś, kto ma do nich takie samo prawo.

P: Kogo chce uprzedzić Ochódzki, wypłacając pieniądze z londyńskiego konta w filmie „Miś”?
A: Sąsiada z bloku
B: Swojego brata
C: Kierownika banku
D: Swoją byłą żonę
POPRAWNA: D
W: Oboje mają dostęp do wspólnego konta. Kto pierwszy dotrze do banku, ten zabierze pieniądze.

P: Co była żona Ochódzkiego robi z jego paszportem w filmie „Miś”?
A: Pali go w piecu
B: Wyrywa z niego kartki
C: Wysyła go pocztą do Londynu
D: Zakopuje go w ogrodzie
POPRAWNA: B
W: Ze zniszczonym paszportem Ochódzki nie może wyjechać, więc szuka innego sposobu na wyjazd.

P: Kogo szuka Ochódzki, żeby mimo wszystko wyjechać za granicę?
A: Swojego sobowtóra
B: Pilota samolotu
C: Ambasadora
D: Prywatnego detektywa
POPRAWNA: A
W: Ochódzki szuka mężczyzny łudząco do siebie podobnego i wciąga go w swoją intrygę.

P: Jaką ogromną figurę budują bohaterowie filmu „Miś”?
A: Smoka z papieru
B: Niedźwiedzia ze słomy
C: Konia z drewna
D: Rakietę z blachy
POPRAWNA: B
W: Wielki słomiany miś stał się symbolem absurdów PRL, w którym liczyło się efektowne pokazanie się, a nie sens.

P: Jak w barze z filmu „Miś” zabezpieczono sztućce przed kradzieżą?
A: Zrobiono je z czekolady
B: Wydawano je za kaucją
C: Przymocowano je łańcuchami do stołów
D: Pilnował ich milicjant
POPRAWNA: C
W: Ta scena wyśmiewa codzienność PRL, gdy brakowało wszystkiego, a lokale bały się kradzieży.

P: W jakich czasach dzieje się akcja filmu „Miś”?
A: W dalekiej przyszłości
B: W średniowieczu
C: W czasie II wojny światowej
D: W PRL
POPRAWNA: D
W: „Miś” to satyra na PRL: kolejki, kombinatorstwo i absurdy urzędów.

P: Który bohater „Misia” wraca w komedii „Rozmowy kontrolowane”?
A: Franz Maurer
B: Henryk Kwinto
C: Jurek Kiler
D: Ryszard Ochódzki
POPRAWNA: D
W: W „Rozmowach kontrolowanych” Ochódzki trafia w sam środek wydarzeń z początku lat 80.

P: W jakim okresie dzieje się akcja filmu „Rozmowy kontrolowane”?
A: W czasie powstania listopadowego
B: W czasie stanu wojennego
C: Pod koniec lat 90.
D: W XIX wieku
POPRAWNA: B
W: Tytuł nawiązuje do komunikatu z czasów stanu wojennego, gdy rozmowy telefoniczne były podsłuchiwane.

P: Za kogo biorą Ochódzkiego w filmie „Rozmowy kontrolowane”?
A: Za ważnego działacza opozycji
B: Za cudzoziemca
C: Za księdza
D: Za pilota
POPRAWNA: A
W: Przez zbieg okoliczności Ochódzki uchodzi za jednego z przywódców podziemia, choć wcale nim nie jest.

P: W jakim eksperymencie biorą udział bohaterowie „Seksmisji”?
A: W podróży łodzią podwodną
B: W locie na Księżyc
C: W hibernacji
D: W teleportacji
POPRAWNA: C
W: Maks i Albert zgodzili się na hibernację, ale obudzili się dopiero po kilkudziesięciu latach.

P: Kto żyje w podziemnym świecie, w którym budzą się bohaterowie „Seksmisji”?
A: Marsjanie
B: Same dzieci
C: Roboty
D: Same kobiety
POPRAWNA: D
W: W świecie przyszłości mężczyźni wyginęli, a kobiety radzą sobie bez nich.

P: W którym roku budzą się Maks i Albert w „Seksmisji”?
A: W 2000
B: W 2044
C: W 2100
D: W 3000
POPRAWNA: B
W: Mieli spać tylko kilka lat, a obudzili się w 2044 roku w podziemnym mieście.

P: Jak mają na imię dwaj bohaterowie „Seksmisji”?
A: Bolek i Lolek
B: Jacek i Placek
C: Maks i Albert
D: Kwinto i Duńczyk
POPRAWNA: C
W: Maks to wesoły, bezpośredni facet, a Albert jest jego poważnym i spokojnym przeciwieństwem.

P: Kim okazuje się Jej Ekscelencja, władczyni podziemnego świata w „Seksmisji”?
A: Mężczyzną
B: Robotem
C: Babcią Maksa
D: Kosmitką
POPRAWNA: A
W: Jedynym mężczyzną, który przetrwał, była właśnie Jej Ekscelencja. Ukrywał to przed wszystkimi kobietami.

P: Czego kobiety z „Seksmisji” uczą o Koperniku?
A: Że mieszkał na Księżycu
B: Że był piekarzem
C: Że nigdy nie istniał
D: Że był kobietą
POPRAWNA: D
W: W świecie bez mężczyzn przepisano historię tak, by wszyscy wielcy ludzie byli kobietami.

P: Co według kobiet z „Seksmisji” jest na powierzchni Ziemi?
A: Wieczna zima
B: Skażenie, przy którym nie da się żyć
C: Wielki ocean
D: Pustynia bez wody
POPRAWNA: B
W: Gdy bohaterowie wydostali się na powierzchnię, okazało się, że da się tam normalnie żyć.

P: Jaki zawód ma Jurek Kiler, bohater komedii „Kiler”?
A: Jest taksówkarzem
B: Jest policjantem
C: Jest kucharzem
D: Jest listonoszem
POPRAWNA: A
W: Zwykły warszawski taksówkarz przez zbieg okoliczności zostaje wzięty za groźnego płatnego zabójcę.

P: Za kogo policja bierze Jurka w komedii „Kiler”?
A: Za księcia
B: Za szpiega
C: Za płatnego zabójcę
D: Za złodzieja samochodów
POPRAWNA: C
W: Nazwisko Kiler brzmi jak angielskie „killer”, czyli zabójca. Stąd całe nieporozumienie.

P: Jaki przydomek nosi gangster Ferdynand Lipski z komedii „Kiler”?
A: Wąski
B: Szakal
C: Siara
D: Bohun
POPRAWNA: C
W: Siara to szef gangu, który chce wykorzystać sławnego Kilera do swoich celów.

P: Co dzieje się z Jurkiem, gdy wszyscy biorą go za Kilera?
A: Staje się sławny, a gangsterzy chcą go wynająć
B: Wyjeżdża na Hawaje
C: Zostaje prezydentem
D: Leci w kosmos
POPRAWNA: A
W: Media i gangsterzy uwierzyli, że taksówkarz to groźny zabójca. Jurek musi grać tę rolę, żeby przeżyć.

P: Jak nazywa się kontynuacja komedii „Kiler”?
A: „Kiler wraca”
B: „Kiler-ów 2-óch”
C: „Kiler i syn”
D: „Kiler w kosmosie”
POPRAWNA: B
W: W drugiej części Jurek znów wpada w tarapaty z gangsterami i policją.

P: Jaką profesję ma Henryk Kwinto w filmie „Vabank”?
A: Jest nauczycielem
B: Jest pilotem
C: Jest lekarzem
D: Jest kasiarzem, czyli włamywaczem do sejfów
POPRAWNA: D
W: Kwinto to legendarny włamywacz do kas pancernych. Na początku filmu wychodzi z więzienia.

P: Na kim mści się Kwinto w filmie „Vabank”?
A: Na swoim bracie
B: Na komisarzu policji
C: Na bankierze Kramerze
D: Na sąsiedzie
POPRAWNA: C
W: Bankier Kramer zdradził dawnych wspólników. Kwinto przygotowuje sprytny plan, by go ukarać.

P: W jakich czasach dzieje się akcja filmu „Vabank”?
A: W latach 30. XX wieku
B: W średniowieczu
C: W latach 90.
D: W przyszłości
POPRAWNA: A
W: Film pokazuje przedwojenną Warszawę, eleganckie lokale, jazz i bank Kramera.

P: Jak kończy się plan Kwinty w filmie „Vabank”?
A: Kwinto wraca do więzienia
B: Kwinto zostaje bankierem
C: Wszyscy wyjeżdżają do Ameryki
D: Kramer trafia do więzienia
POPRAWNA: D
W: Kwinto urządził skok na bank tak, że podejrzenie padło na samego Kramera.

P: Jak nazywa się druga część filmu „Vabank”?
A: „Vabank wraca”
B: „Vabank II, czyli riposta”
C: „Kwinto i syn”
D: „Ostatni skok”
POPRAWNA: B
W: W drugiej części Kramer ucieka z więzienia i chce odegrać się na Kwincie.

P: Dlaczego Kasia ucieka z rodzinnej wsi w filmie „Kogel-mogel”?
A: Nie chce wyjść za mąż wbrew sobie i marzy o nauce
B: Chce zostać aktorką
C: Zgubiła się na jarmarku
D: Wygrała wycieczkę
POPRAWNA: A
W: Rodzice planowali jej ślub, a Kasia chciała się uczyć. Wyjechała więc do miasta.

P: Dokąd wyjeżdża Kasia w filmie „Kogel-mogel”?
A: Do Gdańska
B: Do Krakowa
C: Do Warszawy
D: Do Paryża
POPRAWNA: C
W: W stolicy Kasia zaczyna nowe życie i poznaje zupełnie inny świat niż na wsi.

P: Do jakiej pracy zatrudnia się Kasia w Warszawie w filmie „Kogel-mogel”?
A: Sekretarki
B: Opiekunki do dziecka i pomocy domowej
C: Kucharki w restauracji
D: Kierowcy autobusu
POPRAWNA: B
W: Kasia zamieszkała u pewnej warszawskiej rodziny i opiekowała się jej synkiem.

P: Jak nazywa się druga część filmu „Kogel-mogel”?
A: „Wakacje na wsi”
B: „Kogel-mogel wraca”
C: „Ślub Kasi”
D: „Galimatias, czyli kogel-mogel II”
POPRAWNA: D
W: Kontynuacja powstała rok po pierwszej części i opowiada dalsze losy Kasi.

P: Co oznacza słowo „kogel-mogel” z tytułu filmu?
A: Taniec ludowy
B: Deser z utartych żółtek z cukrem, a także zamieszanie
C: Imię krowy
D: Wiejskie wesele
POPRAWNA: B
W: Kogel-mogel to słodki deser z żółtek. Potocznie tak mówi się też o bałaganie i zamęcie.

P: Na jaką literę muszą zaczynać się imiona uczniów Akademii Pana Kleksa?
A: Na Z
B: Na K
C: Na A
D: Na M
POPRAWNA: C
W: Pan Kleks przyjmował tylko chłopców o imionach na literę A, takich jak Adaś czy Alfred.

P: Kim jest Mateusz w „Akademii Pana Kleksa”?
A: Robotem
B: Kotem
C: Woźnym
D: Gadającym szpakiem
POPRAWNA: D
W: Szpak Mateusz pomaga Panu Kleksowi. Okazuje się zaczarowanym królewiczem.

P: Jak ma na imię chłopiec, który opowiada o Akademii Pana Kleksa?
A: Adaś Niezgódka
B: Adam Nowak
C: Antek Kowalski
D: Alek Mądry
POPRAWNA: A
W: Adaś Niezgódka trafia do Akademii i przeżywa w niej niezwykłe przygody.

P: Dokąd prowadzą furtki w murze Akademii Pana Kleksa?
A: Do piwnicy
B: Do Warszawy
C: Do krain z bajek
D: Do kosmosu
POPRAWNA: C
W: Za furtkami mieszkają bohaterowie baśni, a uczniowie mogą ich odwiedzać.

P: Kto zamienił Mateusza w ptaka w „Akademii Pana Kleksa”?
A: Smok wawelski
B: Pan Kleks
C: Królowa Śniegu
D: Wilkołak
POPRAWNA: D
W: Wilkołak zaczarował królewicza w szpaka. Mateusz marzy o powrocie do ludzkiej postaci.

P: Jak nazywa się film, w którym Pan Kleks wyrusza poza Ziemię?
A: „Pan Kleks na Marsie”
B: „Pan Kleks w kosmosie”
C: „Gwiezdny Kleks”
D: „Kleks i rakieta”
POPRAWNA: B
W: W tym filmie z końca lat 80. bohaterowie przeżywają kosmiczną przygodę w świecie przyszłości.

P: Kim był profesor Rafał Wilczur, zanim stracił pamięć, w filmie „Znachor”?
A: Słynnym chirurgiem
B: Młynarzem
C: Hrabią
D: Nauczycielem
POPRAWNA: A
W: Wilczur był wybitnym chirurgiem. Po osobistym dramacie został napadnięty i stracił pamięć.

P: Co robi żona profesora Wilczura na początku filmu „Znachor”?
A: Odchodzi od niego, zabierając córkę
B: Wyjeżdża na wakacje
C: Zostaje lekarką
D: Kupuje młyn
POPRAWNA: A
W: Zrozpaczony Wilczur błąkał się po mieście i wpadł w ręce rabusiów. Tak zaczęło się jego nowe życie.

P: Pod jakim nazwiskiem żyje Wilczur jako wędrowny znachor?
A: Józef Prokop
B: Jan Kowalski
C: Antoni Kosiba
D: Leszek Czyński
POPRAWNA: C
W: Antoni Kosiba nie pamięta przeszłości, ale jego ręce wciąż potrafią leczyć.

P: U kogo zamieszkuje Kosiba w filmie „Znachor”?
A: U hrabiego Czyńskiego
B: U młynarza Prokopa
C: W szpitalu
D: U księdza
POPRAWNA: B
W: Kosiba wyleczył syna młynarza, więc ten przyjął go pod swój dach.

P: Kogo Kosiba leczy w młynie, zyskując wdzięczność młynarza?
A: Proboszcza
B: Konia
C: Córkę hrabiego
D: Syna Prokopa, Wasylka
POPRAWNA: D
W: Wasylko miał chore nogi. Kosiba wyleczył go, czym zasłużył na wdzięczność całej rodziny.

P: Kim okazuje się Marysia dla znachora Kosiby?
A: Jego córką
B: Jego siostrą
C: Jego wnuczką
D: Jego siostrzenicą
POPRAWNA: A
W: Kosiba nie wiedział, że poznana dziewczyna to jego córka. Prawda wychodzi na jaw pod koniec filmu.

P: Za co Kosiba trafia przed sąd w filmie „Znachor”?
A: Za podpalenie młyna
B: Za kradzież konia
C: Za leczenie bez dyplomu lekarza
D: Za zdradę
POPRAWNA: C
W: Kosiba zoperował ciężko ranną Marysię. Choć uratował jej życie, oskarżono go o nielegalne leczenie.

P: Kto zakochuje się w Marysi w filmie „Znachor”?
A: Kosiba
B: Młynarz Prokop
C: Wasylko
D: Młody hrabia Leszek Czyński
POPRAWNA: D
W: Rodzice Leszka nie chcieli, by ożenił się z dziewczyną z prostej rodziny.

P: Jak nazywa się dwór, w którym dzieje się akcja filmu „Pan Tadeusz”?
A: Nawłoć
B: Soplicowo
C: Rozłogi
D: Wiśniowiec
POPRAWNA: B
W: Soplicowo to szlachecki dwór rodziny Sopliców na Litwie.

P: Kto przyjeżdża do Soplicowa na samym początku filmu „Pan Tadeusz”?
A: Tadeusz, który skończył szkołę
B: Napoleon
C: Car
D: Generał z Paryża
POPRAWNA: A
W: Tadeusz wraca do rodzinnego dworu po latach nauki. Wkrótce poznaje tam Zosię.

P: W kim zakochuje się Tadeusz w filmie „Pan Tadeusz”?
A: W Oleńce
B: W Helenie
C: W Marysi
D: W Zosi
POPRAWNA: D
W: Choć po drodze Tadeusz ma inne zauroczenie, ostatecznie wybiera młodziutką Zosię.

P: Kim naprawdę jest ksiądz Robak z „Pana Tadeusza”?
A: Hrabią
B: Jackiem Soplicą, ojcem Tadeusza
C: Gerwazym
D: Rosyjskim szpiegiem
POPRAWNA: B
W: Jacek Soplica przed laty popełnił straszną zbrodnię. Został zakonnikiem, by odkupić winy.

P: O co spierają się Soplicowie i Hrabia w „Panu Tadeuszu”?
A: O rękę Zosi
B: O konia
C: O stary zamek
D: O wynik polowania
POPRAWNA: C
W: Spór o zamek Horeszków doprowadził do zajazdu na Soplicowo.

P: Jak nazywa się ogromny miecz klucznika Gerwazego w „Panu Tadeuszu”?
A: Ekskalibur
B: Zerwikaptur
C: Szczerbiec
D: Scyzoryk
POPRAWNA: D
W: Gerwazy żartobliwie nazywał swój wielki rapier Scyzorykiem.

P: Jakim tańcem kończy się film „Pan Tadeusz”?
A: Polonezem
B: Walcem
C: Tangiem
D: Krakowiakiem
POPRAWNA: A
W: Na koniec szlachta uroczyście tańczy poloneza w Soplicowie.

P: Na jakim instrumencie gra Jankiel w „Panu Tadeuszu”?
A: Na skrzypcach
B: Na cymbałach
C: Na fortepianie
D: Na trąbce
POPRAWNA: B
W: Koncert Jankiela na cymbałach opowiada muzyką historię Polski.

P: Kto ratuje Tadeusza i Hrabiego przed niedźwiedziem na polowaniu?
A: Gerwazy
B: Wojski
C: Ksiądz Robak
D: Jankiel
POPRAWNA: C
W: Ksiądz Robak strzelił w ostatniej chwili i uratował obu młodych mężczyzn.

P: Na co szlachta wybiera się do lasu w jednej ze scen „Pana Tadeusza”?
A: Na bal
B: Na wycinkę drzew
C: Na grzybobranie
D: Na pielgrzymkę
POPRAWNA: C
W: Grzybobranie to czas rozmów, flirtów i sporów między mieszkańcami Soplicowa.

P: Z kim szlachta walczy po zajeździe na Soplicowo?
A: Ze Szwedami
B: Z rosyjskimi żołnierzami
C: Z Krzyżakami
D: Z Tatarami
POPRAWNA: B
W: Rosyjskie wojsko chciało ukarać szlachtę za zajazd. Dawni wrogowie stanęli wtedy razem do walki.

P: Na kogo z nadzieją czekają bohaterowie „Pana Tadeusza”?
A: Na Napoleona i jego armię
B: Na cara
C: Na króla Szwecji
D: Na papieża
POPRAWNA: A
W: Akcja dzieje się w latach 1811–1812, gdy wielu Polaków liczyło, że Napoleon pomoże odzyskać niepodległość.

P: W kim zakochuje się Jan Skrzetuski w filmie „Ogniem i mieczem”?
A: W Basi
B: W Oleńce Billewiczównie
C: W Zosi
D: W Helenie Kurcewiczównie
POPRAWNA: D
W: Skrzetuski i Helena pokochali się od pierwszego spotkania, ale o dziewczynę walczył też groźny rywal.

P: Kto jest rywalem Skrzetuskiego w walce o Helenę?
A: Zagłoba
B: Kozacki ataman Bohun
C: Wołodyjowski
D: Podbipięta
POPRAWNA: B
W: Bohun pragnął Heleny tak bardzo, że porwał ją i ukrywał przed światem.

P: Przeciwko komu walczą polscy rycerze w filmie „Ogniem i mieczem”?
A: Przeciw Szwedom
B: Przeciw Krzyżakom
C: Przeciw powstaniu kozackiemu Chmielnickiego
D: Przeciw Napoleonowi
POPRAWNA: C
W: Film opowiada o powstaniu Kozaków pod wodzą Bohdana Chmielnickiego, wspieranym przez Tatarów.

P: Co ślubował Longinus Podbipięta w filmie „Ogniem i mieczem”?
A: Że pokona Bohuna
B: Że nigdy nie zje mięsa
C: Że zostanie mnichem
D: Że zetnie jednym ciosem trzy głowy
POPRAWNA: D
W: Podbipięta przysiągł, że nie ożeni się, dopóki nie zetnie jednym cięciem trzech głów.

P: Który wesoły szlachcic-gaduła ucieka z Heleną przed Bohunem?
A: Onufry Zagłoba
B: Longinus Podbipięta
C: Jan Skrzetuski
D: Jeremi Wiśniowiecki
POPRAWNA: A
W: Zagłoba słynie z przechwałek, ale też ze sprytu. Wywiózł Helenę, zanim Bohun zdążył ją porwać.

P: Jaką twierdzę bronią polscy rycerze w finale filmu „Ogniem i mieczem”?
A: Zbaraż
B: Częstochowę
C: Malbork
D: Kamieniec Podolski
POPRAWNA: A
W: Oblężony Zbaraż bronił się przed ogromną armią kozacką i tatarską.

P: Z jaką misją Skrzetuski przedostaje się z oblężonego Zbaraża?
A: Ma przynieść beczkę wina
B: Ma porwać Chmielnickiego
C: Ma zawiadomić króla i sprowadzić pomoc
D: Ma uwolnić Helenę
POPRAWNA: C
W: Skrzetuski przekradł się nocą przez obóz wroga. Wcześniej tę samą drogę próbował pokonać jeden z jego przyjaciół.

P: Kim jest Michał Wołodyjowski w filmie „Ogniem i mieczem”?
A: Księdzem
B: Kozackim atamanem
C: Tatarskim chanem
D: Niewysokim rycerzem, mistrzem szabli
POPRAWNA: D
W: Wołodyjowski jest drobny, ale to najlepszy szermierz Rzeczypospolitej i wierny przyjaciel Skrzetuskiego.

P: Kim był Franz Maurer na początku filmu „Psy”?
A: Strażakiem
B: Oficerem Służby Bezpieczeństwa
C: Taksówkarzem
D: Księdzem
POPRAWNA: B
W: Po 1989 roku dawni funkcjonariusze SB starali się o pracę w nowej policji. Franz jest jednym z nich.

P: Co robią funkcjonariusze w pierwszych scenach filmu „Psy”?
A: Malują komisariat
B: Palą tajne akta
C: Grają w piłkę
D: Świętują wesele
POPRAWNA: B
W: Niszczenie dokumentów SB po upadku komunizmu to jedna z najbardziej znanych scen filmu.

P: Przez co Tomek podgląda sąsiadkę Magdę w „Krótkim filmie o miłości”?
A: Przez peryskop
B: Przez dziurkę od klucza
C: Przez kamerę
D: Przez lunetę
POPRAWNA: D
W: Tomek patrzył przez lunetę do okna Magdy w bloku naprzeciwko.

P: Gdzie pracuje Tomek z „Krótkiego filmu o miłości”?
A: W szpitalu
B: W szkole
C: Na poczcie
D: W kinie
POPRAWNA: C
W: Dzięki pracy na poczcie Tomek znajduje sposób, by spotkać Magdę twarzą w twarz.

P: Kogo zabija młody Jacek w „Krótkim filmie o zabijaniu”?
A: Taksówkarza
B: Policjanta
C: Nauczyciela
D: Sąsiada
POPRAWNA: A
W: Film pokazuje bezsensowne zabójstwo, a potem wykonanie kary śmierci na sprawcy. To mocny głos przeciw karze śmierci.

P: Od czego zależą trzy różne wersje losu Witka w filmie „Przypadek”?
A: Od pogody
B: Od rzutu monetą
C: Od wyniku egzaminu
D: Od tego, czy zdąży na pociąg
POPRAWNA: D
W: Witek biegnie na pociąg. Film pokazuje, jak inaczej może potoczyć się jego życie w zależności od jednej chwili.

P: Kim opiekuje się bohater filmu „Korczak”?
A: Zwierzętami w zoo
B: Rannymi żołnierzami
C: Dziećmi z sierocińca
D: Starszymi ludźmi
POPRAWNA: C
W: Janusz Korczak prowadził w Warszawie dom dla sierot. W czasie wojny trafił z dziećmi do getta.

P: Co robi Korczak, gdy Niemcy wywożą jego wychowanków z getta?
A: Idzie razem z nimi
B: Ucieka za granicę
C: Ukrywa się w piwnicy
D: Wstępuje do wojska
POPRAWNA: A
W: Korczak mógł się uratować, ale nie opuścił dzieci. Zginął razem z nimi w obozie zagłady.

P: Jakie wydarzenie pokazuje film „Człowiek z żelaza”?
A: Powstanie warszawskie
B: Strajk w Stoczni Gdańskiej w 1980 roku
C: Bitwę pod Grunwaldem
D: Lądowanie na Księżycu
POPRAWNA: B
W: Film powstał na gorąco, w czasie narodzin „Solidarności”.

P: Po co dziennikarz Winkel przyjeżdża do Gdańska w filmie „Człowiek z żelaza”?
A: By odwiedzić babcię
B: By zrobić zdjęcia morza
C: By kupić statek
D: By zebrać materiały przeciw przywódcy strajku
POPRAWNA: D
W: Władze chciały skompromitować jednego ze strajkujących. Z czasem dziennikarz zaczyna rozumieć robotników.

P: Co spotyka dwóch młodych przedsiębiorców w filmie „Dług”?
A: Gangster wymusza od nich pieniądze
B: Wygrywają na loterii
C: Lecą w kosmos
D: Zostają posłami
POPRAWNA: A
W: Bandzior twierdzi, że mają wobec niego dług, i zamienia ich życie w koszmar. Film oparto na prawdziwej historii.

P: W jakiej armii służą bohaterowie filmu „C.K. Dezerterzy”?
A: W armii pruskiej
B: W armii austro-węgierskiej
C: W armii carskiej
D: W armii napoleońskiej
POPRAWNA: B
W: C.K. to skrót od „cesarsko-królewski”. Żołnierze płatają figle oficerom pod koniec I wojny światowej.

P: Gdzie mieszkają krasnoludki w filmie „Kingsajz”?
A: Na Księżycu
B: Pod grzybem w lesie
C: W Szuflandii, czyli w szufladzie
D: W zamku na Wawelu
POPRAWNA: C
W: Szuflandia to maleńki świat ukryty w szufladzie. Krasnoludki marzą o wyjściu do świata ludzi.

P: Co oznacza słowo „kingsajz” w filmie o krasnoludkach?
A: Królewską koronę
B: Duży, ludzki rozmiar
C: Ogromną ucztę
D: Pałac króla
POPRAWNA: B
W: Słowo pochodzi od angielskiego „king size”, czyli „rozmiar królewski”. Tak krasnoludki nazywają rozmiar człowieka.

P: Gdzie toczy się akcja filmu „O-bi, o-ba. Koniec cywilizacji”?
A: W dżungli
B: Na statku piratów
C: W średniowiecznym zamku
D: W podziemnym schronie po wojnie atomowej
POPRAWNA: D
W: Ludzie w schronie żyją nadzieją na ratunek, choć nikt nie wie, czy ten kiedykolwiek nadejdzie.

P: Co dzieje się w kinie w filmie „Ucieczka z kina »Wolność«”?
A: Widzowie zasypiają na sto lat
B: Kino zamienia się w statek
C: Postacie z wyświetlanego filmu buntują się przeciw scenariuszowi
D: Ekran pokazuje przyszłość
POPRAWNA: C
W: Bohaterowie na ekranie przestają grać swoje role i zaczynają mówić, co chcą. Urzędnicy nie wiedzą, co z tym zrobić.

P: Co muszą oddawać ludzie przybyszom z Marsa w filmie „Wojna światów – następne stulecie”?
A: Krew
B: Złoto
C: Książki
D: Wodę
POPRAWNA: A
W: Marsjanie przejmują władzę, a telewizja przekonuje ludzi, że oddawanie krwi to zaszczytny obowiązek.

P: W jakiej wsi na Podlasiu toczy się akcja filmu „U Pana Boga za piecem”?
A: W Sielsku
B: W Wąchocku
C: W Zalipiu
D: W Królowym Moście
POPRAWNA: D
W: Mieszkańcy Królowego Mostu goszczą dziewczynę, którą okradziono w drodze. Jej obecność wywraca życie wsi.

P: Kogo ma chronić ochroniarz Leon w filmie „Sara”?
A: Prezydenta
B: Nastoletnią córkę gangstera
C: Króla
D: Swojego psa
POPRAWNA: B
W: Były żołnierz Leon zostaje ochroniarzem Sary, córki szefa mafii.

P: Po co polscy wywiadowcy jadą do Iraku w filmie „Operacja Samum”?
A: By wywieźć z kraju amerykańskich agentów
B: By kupić ropę
C: By szukać skarbów
D: By zagrać mecz
POPRAWNA: A
W: Film nawiązuje do prawdziwej, tajnej akcji polskiego wywiadu.

P: Co wydarzyło się w kopalni, o której opowiada film „Śmierć jak kromka chleba”?
A: Wizyta króla
B: Odkrycie złota
C: Pacyfikacja strajku po wprowadzeniu stanu wojennego
D: Wielka powódź
POPRAWNA: C
W: W grudniu 1981 roku górnicy strajkowali przeciw stanowi wojennemu. Podczas pacyfikacji kopalni Wujek zginęli ludzie.

P: Kogo ukrywa Salomea w filmie „Wierna rzeka”?
A: Złodzieja
B: Zbiegłego króla
C: Rosyjskiego oficera
D: Rannego powstańca styczniowego
POPRAWNA: D
W: Salomea opiekuje się rannym powstańcem w swoim dworku, choć grozi jej za to kara.

P: Kim staje się trzydziestoletni Józio w filmie „Ferdydurke”?
A: Psem
B: Królem
C: Uczniem w szkole
D: Dyrektorem banku
POPRAWNA: C
W: Dorosły Józio zostaje siłą zabrany z powrotem do szkoły. To satyra na udawanie i role, które narzucają nam inni.

P: O czym marzy Marylka z filmu „Pociąg do Hollywood”?
A: O karierze w Hollywood
B: O podróży na Księżyc
C: O własnym sklepie
D: O zostaniu pilotką
POPRAWNA: A
W: Marylka pracuje w kolejowym barze i marzy, że zostanie wielką gwiazdą amerykańskiego kina.

P: Czym zajmuje się bohater filmu „Wielki Szu”?
A: Malowaniem obrazów
B: Oszukiwaniem w karty
C: Hodowlą róż
D: Grą na skrzypcach
POPRAWNA: B
W: Szu to zawodowy szuler, czyli karciany oszust, który rozgrywa partie o duże pieniądze.

P: Z jakim kłopotem zmaga się bohater komedii „Och, Karol”?
A: Zgubił psa
B: Nie umie pływać
C: Spotyka się z kilkoma kobietami naraz
D: Boi się latać
POPRAWNA: C
W: Karol próbuje utrzymać w tajemnicy wiele romansów jednocześnie, co prowadzi do zabawnych sytuacji.

P: Muzyką jakiego zespołu fascynują się licealiści w filmie „Yesterday”?
A: The Beatles
B: Queen
C: ABBA
D: Perfect
POPRAWNA: A
W: Tytuł to nazwa piosenki Beatlesów. Chłopcy zakładają szkolny zespół na wzór słynnej czwórki z Liverpoolu.

P: Od jakiego wydarzenia z 1944 roku zaczyna się film „Pierścionek z orłem w koronie”?
A: Od lądowania na Księżycu
B: Od bitwy pod Grunwaldem
C: Od potopu szwedzkiego
D: Od powstania warszawskiego
POPRAWNA: D
W: Film pokazuje walki powstańcze, a potem los powstańców w powojennej Polsce.

P: Na podstawie którego dramatu Mickiewicza powstał film „Lawa”?
A: „Pana Tadeusza”
B: „Dziadów”
C: „Grażyny”
D: „Konrada Wallenroda”
POPRAWNA: B
W: „Lawa” to filmowa opowieść o „Dziadach”, z obrzędem wywoływania duchów i Wielką Improwizacją.

P: Gdzie szukają lepszego życia bohaterowie filmu „Szczęśliwego Nowego Jorku”?
A: W Afryce, jako podróżnicy
B: W Ameryce, jako emigranci
C: Na Antarktydzie, jako naukowcy
D: W Chinach, jako kupcy
POPRAWNA: B
W: Film pokazuje Polaków, którzy w latach 90. wyjechali do pracy do Nowego Jorku i próbują tam przetrwać.

P: O czyich losach opowiada film „Matka Królów”?
A: Rodziny królewskiej
B: Królowej Bony
C: Matki, która samotnie wychowuje czterech synów
D: Króla Maciusia
POPRAWNA: C
W: Łucja Król wychowuje synów w trudnych czasach, od lat 30. aż po lata 50. XX wieku.

P: Kim jest Antonina, bohaterka filmu „Przesłuchanie”?
A: Pilotką
B: Lekarką
C: Nauczycielką
D: Piosenkarką aresztowaną bez winy
POPRAWNA: D
W: Akcja dzieje się w czasach stalinowskich. Antonina trafia do więzienia i jest brutalnie przesłuchiwana.

P: Gdzie rozbijają się kosmonauci w filmie „Na srebrnym globie”?
A: Na obcej planecie
B: Na dnie oceanu
C: Na Antarktydzie
D: Na dachu Pałacu Kultury
POPRAWNA: A
W: Rozbitkowie zakładają na obcej planecie nową społeczność, a ich potomkowie tworzą o nich legendy.

# ================================== POZIOM 2 – pytania 6–10 (do 32 000 zł)
POZIOM: 2

P: Jak nazywa się sobowtór Ochódzkiego w filmie „Miś”?
A: Ferdynand Lipski
B: Henryk Kwinto
C: Antoni Kosiba
D: Stanisław Paluch
POPRAWNA: D
W: Paluch był łudząco podobny do prezesa, co Ochódzki sprytnie wykorzystał w swoim planie wyjazdu.

P: Jak ma na imię była żona Ochódzkiego w filmie „Miś”?
A: Irena
B: Basia
C: Helena
D: Marysia
POPRAWNA: A
W: Irena również chce wypłacić pieniądze z londyńskiego konta, dlatego Ochódzki musi być szybszy.

P: Jak nazywa się klub sportowy, którego prezesem jest Ochódzki w filmie „Miś”?
A: „Słońce”
B: „Tęcza”
C: „Orzeł”
D: „Błyskawica”
POPRAWNA: B
W: Klub „Tęcza” służy Ochódzkiemu głównie do załatwiania własnych spraw.

P: Jak brzmi nazwisko Maksa, bohatera „Seksmisji”?
A: Kwinto
B: Starski
C: Paradys
D: Kosiba
POPRAWNA: C
W: Maksymilian Paradys i Albert Starski to jedyni mężczyźni w podziemnym świecie kobiet.

P: Kim z zawodu jest Albert Starski z „Seksmisji”?
A: Kucharzem
B: Naukowcem
C: Strażakiem
D: Piosenkarzem
POPRAWNA: B
W: Albert to naukowiec, poważny i ostrożny. Maks to jego wesołe, bezpośrednie przeciwieństwo.

P: W którym roku zaczyna się eksperyment z hibernacją w „Seksmisji”?
A: W 2001
B: W 1981
C: W 1975
D: W 1991
POPRAWNA: D
W: Hibernacja zaczęła się w 1991 roku, a bohaterowie obudzili się ponad pół wieku później.

P: Jak rodzą się dzieci w podziemnym świecie z „Seksmisji”?
A: Przynoszą je roboty
B: Klonuje się je z włosów
C: Przez dzieworództwo, bez udziału mężczyzn
D: Rodzą się z jajek
POPRAWNA: C
W: Dzieworództwo pozwalało kobietom przetrwać bez mężczyzn. Rodziły się wyłącznie dziewczynki.

P: Co władze podziemnego świata planują zrobić z Maksem i Albertem w „Seksmisji”?
A: Przerobić ich na kobiety
B: Wysłać ich na Marsa
C: Zamrozić ich na zawsze
D: Uczynić ich królami
POPRAWNA: A
W: Mężczyzn uznano za groźnych. Miała ich „naprawić” operacja, po której staliby się kobietami.

P: Który z tych bohaterów należy do ekipy Kwinty w filmie „Vabank”?
A: Paluch
B: Siara
C: Duńczyk
D: Bohun
POPRAWNA: C
W: W ekipie Kwinty są m.in. Duńczyk, Nuta i młody Moks. Każdy z nich ma w planie swoją rolę.

P: Jak nazywa się rodzina, u której pracuje Kasia w filmie „Kogel-mogel”?
A: Wolańscy
B: Kowalscy
C: Solscy
D: Kiepscy
POPRAWNA: A
W: Solscy to rodzina Kasi ze wsi. W Warszawie dziewczyna zamieszkała u Wolańskich.

P: Kto jest wrogiem Pana Kleksa w „Akademii Pana Kleksa”?
A: Szpak Mateusz
B: Golibroda Filip
C: Adaś Niezgódka
D: Królewna Śnieżka
POPRAWNA: B
W: Filip to złośliwy golibroda, który knuje przeciw Panu Kleksowi i jego Akademii.

P: Kto rozpoznaje w znachorze profesora Wilczura podczas procesu?
A: Marysia
B: Młynarz Prokop
C: Hrabia Czyński
D: Jego dawny asystent, doktor Dobraniecki
POPRAWNA: D
W: Dobraniecki przejął kiedyś klinikę Wilczura. W sądzie zrozumiał, że oskarżony to jego dawny szef.

P: Gdzie pracuje Marysia, gdy poznaje Kosibę w filmie „Znachor”?
A: W szpitalu
B: W małym sklepiku
C: W młynie
D: W szkole
POPRAWNA: B
W: Marysia była sprzedawczynią w sklepiku w miasteczku. Tam poznali ją Kosiba i młody hrabia Leszek.

P: Jak dochodzi do ciężkiego wypadku Marysi w filmie „Znachor”?
A: Spada z motocykla
B: Wpada do studni
C: Tonie w rzece
D: Spada z drzewa
POPRAWNA: A
W: Marysia jechała motocyklem z Leszkiem. Po wypadku jej życie mógł uratować tylko Kosiba.

P: W jakich warunkach Kosiba operuje Marysię po wypadku?
A: W samolocie
B: W najlepszej klinice w Warszawie
C: Bez szpitala, prostymi narzędziami
D: Wcale jej nie operuje
POPRAWNA: C
W: Nie było czasu, by wieźć ciężko ranną do szpitala. Kosiba przeprowadził operację w trudnych warunkach i uratował dziewczynę.

P: Kogo przed laty zabił Jacek Soplica w „Panu Tadeuszu”?
A: Wojskiego
B: Hrabiego
C: Gerwazego
D: Stolnika Horeszkę
POPRAWNA: D
W: Jacek zastrzelił Stolnika, gdy ten bronił zamku przed Rosjanami. Dlatego Gerwazy nienawidził Sopliców.

P: Kto w „Panu Tadeuszu” gra na rogu podczas polowania?
A: Jankiel
B: Wojski
C: Sędzia
D: Hrabia
POPRAWNA: B
W: Koncert Wojskiego na rogu niesie się echem po całej puszczy.

P: Kto był klucznikiem Horeszków i strażnikiem zamku w „Panu Tadeuszu”?
A: Gerwazy
B: Protazy
C: Maciek
D: Jankiel
POPRAWNA: A
W: Gerwazy był wierny rodowi Horeszków. Protazy to woźny Sędziego i jego odwieczny przeciwnik.

P: Z kim flirtuje Tadeusz, zanim zakocha się w Zosi?
A: Z Oleńką
B: Z Heleną
C: Z Kasią
D: Z Telimeną
POPRAWNA: D
W: Telimena była starsza od Tadeusza i szybko go oczarowała. Ostatecznie Tadeusz wybrał Zosię.

P: Kim jest Zosia dla Stolnika Horeszki w „Panu Tadeuszu”?
A: Jego siostrą
B: Jego córką
C: Jego wnuczką
D: Jego żoną
POPRAWNA: C
W: Zosia jest wnuczką Stolnika. Dlatego jej ślub z Tadeuszem kończy dawny spór rodów.

P: Kim jest Sędzia dla Tadeusza w „Panu Tadeuszu”?
A: Stryjem
B: Ojcem
C: Dziadkiem
D: Bratem
POPRAWNA: A
W: Sędzia jest bratem Jacka Soplicy, czyli stryjem Tadeusza. To on wychowywał chłopca.

P: Gdzie uczył się Tadeusz, zanim wrócił do Soplicowa?
A: W Krakowie
B: W Wilnie
C: W Paryżu
D: W Warszawie
POPRAWNA: B
W: Tadeusz skończył szkoły w Wilnie i wrócił w rodzinne strony jako młody mężczyzna.

P: Jak kończy się spór Sopliców z Horeszkami w „Panu Tadeuszu”?
A: Wyjazdem obu rodzin
B: Pojedynkiem na szable
C: Sprzedażą zamku
D: Zaręczynami Tadeusza i Zosi
POPRAWNA: D
W: Połączenie dwóch rodów przez zaręczyny młodych zakończyło dawną wojnę o zamek.

P: Kto umiera w Soplicowie po wyznaniu swojej dawnej winy?
A: Hrabia
B: Gerwazy
C: Ksiądz Robak, czyli Jacek Soplica
D: Wojski
POPRAWNA: C
W: Ranny w walce Robak opowiedział całą swoją historię. Zmarł pojednany z dawnym wrogiem.

P: Kto prowadzi poloneza na zakończenie „Pana Tadeusza”?
A: Podkomorzy
B: Tadeusz
C: Hrabia
D: Jankiel
POPRAWNA: A
W: Podkomorzy był najbardziej szanowanym gościem w Soplicowie, dlatego to on poprowadził pierwszą parę.

P: Jak nazywa się miecz Longinusa Podbipięty z filmu „Ogniem i mieczem”?
A: Szczerbiec
B: Scyzoryk
C: Zerwikaptur
D: Durendal
POPRAWNA: C
W: Zerwikaptur to ogromny miecz, którym Podbipięta chciał spełnić swój śmiały ślub.

P: Jak nazywa się wiedźma, u której Bohun ukrywa Helenę?
A: Baba Jaga
B: Horpyna
C: Telimena
D: Jędza
POPRAWNA: B
W: Horpyna była olbrzymią czarownicą, która pilnowała Heleny w ukrytym jarze.

P: Kto jest wiernym sługą Skrzetuskiego w filmie „Ogniem i mieczem”?
A: Wasylko
B: Gerwazy
C: Protazy
D: Rzędzian
POPRAWNA: D
W: Rzędzian to sprytny i wierny sługa, który pomaga odnaleźć Helenę.

P: Który książę dowodzi obroną Zbaraża w filmie „Ogniem i mieczem”?
A: Bogusław Radziwiłł
B: Jeremi Wiśniowiecki
C: Janusz Radziwiłł
D: Józef Poniatowski
POPRAWNA: B
W: Książę Jeremi był potężnym magnatem i surowym wodzem. Skrzetuski służył w jego wojsku.

P: Jak ginie Longinus Podbipięta w filmie „Ogniem i mieczem”?
A: Od strzał, gdy próbuje przedrzeć się ze Zbaraża
B: W pojedynku z Bohunem
C: Tonie w rzece
D: Od kuli armatniej na murach
POPRAWNA: A
W: Podbipięta jako pierwszy ruszył przez obóz wroga po pomoc. Zginął przeszyty strzałami.

P: Jaki tatarski wódz sprzymierza się z Chmielnickim w filmie „Ogniem i mieczem”?
A: Czyngis-chan
B: Kara Mustafa
C: Tuhaj-bej
D: Batu-chan
POPRAWNA: C
W: Tuhaj-bej był groźnym wodzem tatarskim i sojusznikiem Chmielnickiego.

P: W jakim majątku mieszka Helena na początku filmu „Ogniem i mieczem”?
A: W Zbarażu
B: W Soplicowie
C: W Wodoktach
D: W Rozłogach
POPRAWNA: D
W: W Rozłogach Helena mieszkała u krewnych. Tam poznał ją Skrzetuski.

P: W którym roku wybucha powstanie, o którym opowiada „Ogniem i mieczem”?
A: W 1794
B: W 1410
C: W 1863
D: W 1648
POPRAWNA: D
W: Powstanie Chmielnickiego wybuchło w 1648 roku i wstrząsnęło całą Rzecząpospolitą.

P: Na czym polegała weryfikacja, którą przechodzi Franz Maurer w filmie „Psy”?
A: Był to egzamin na prawo jazdy
B: Sprawdzano, czy dawny funkcjonariusz SB może pracować w policji
C: Było to badanie wzroku
D: Był to konkurs strzelecki
POPRAWNA: B
W: Po 1989 roku komisje decydowały, którzy dawni funkcjonariusze mogą służyć w nowej policji.

P: Jak Tomek z „Krótkiego filmu o miłości” sprawia, że Magda przychodzi na pocztę?
A: Pisze list miłosny
B: Dzwoni do niej z pogróżkami
C: Wysyła jej fałszywe awiza
D: Wygrywa dla niej nagrodę
POPRAWNA: C
W: Fałszywe awiza sprawiały, że Magda przychodziła na pocztę, gdzie pracował Tomek.

P: Kto broni Jacka w sądzie w „Krótkim filmie o zabijaniu”?
A: Młody adwokat, dla którego to pierwsza sprawa
B: Ojciec Jacka
C: Taksówkarz
D: Nikt go nie broni
POPRAWNA: A
W: Młody adwokat Piotr bardzo przeżył tę sprawę. Nie zdołał uratować Jacka przed karą śmierci.

P: Jakie studia przerywa Witek w filmie „Przypadek”?
A: Architekturę
B: Prawo
C: Medycynę
D: Historię
POPRAWNA: C
W: Po śmierci ojca Witek rzuca studia medyczne i wyrusza w drogę. Wtedy biegnie na pociąg.

P: Do jakiego obozu zagłady wywieziono Korczaka z dziećmi?
A: Do Stutthofu
B: Do Treblinki
C: Do Majdanka
D: Do Gross-Rosen
POPRAWNA: B
W: W sierpniu 1942 roku Korczak poszedł z dziećmi na Umschlagplatz, skąd pociąg zabrał ich do Treblinki.

P: Jak nazywa się dom, który prowadził Janusz Korczak?
A: Dom Pod Orłem
B: Dom Słońca
C: Dom Kleksa
D: Dom Sierot
POPRAWNA: D
W: Dom Sierot był wyjątkowy: dzieci miały tam własny sąd, gazetę i prawo do głosu.

P: Jak nazywa się przywódca strajku w filmie „Człowiek z żelaza”?
A: Maciej Tomczyk
B: Mateusz Birkut
C: Franz Maurer
D: Jan Skrzetuski
POPRAWNA: A
W: Maciej Tomczyk to robotnik stoczni, który walczy o prawa pracowników.

P: Kim był ojciec Macieja Tomczyka w filmie „Człowiek z żelaza”?
A: Henrykiem Kwintą
B: Profesorem Wilczurem
C: Ryszardem Ochódzkim
D: Mateuszem Birkutem, dawnym przodownikiem pracy
POPRAWNA: D
W: Birkut był bohaterem filmu „Człowiek z marmuru”. Jego syn kontynuuje walkę o sprawiedliwość.

P: Jak nazywa się gangster, który nęka bohaterów filmu „Dług”?
A: Siara
B: Gerard
C: Kramer
D: Bohun
POPRAWNA: B
W: Gerard twierdzi, że młodzi przedsiębiorcy są mu winni pieniądze, i coraz brutalniej ich zastrasza.

P: Jak kończy się konflikt bohaterów z gangsterem w filmie „Dług”?
A: Uciekają za granicę
B: Spłacają cały dług
C: Zabijają go
D: Zostają jego wspólnikami
POPRAWNA: C
W: Doprowadzeni do ostateczności zabijają prześladowcę. Film pyta, gdzie kończy się obrona, a zaczyna zbrodnia.

P: Kto zabiera dorosłego Józia z powrotem do szkoły w filmie „Ferdydurke”?
A: Profesor Pimko
B: Pan Kleks
C: Profesor Wilczur
D: Ksiądz Robak
POPRAWNA: A
W: Profesor Pimko traktuje Józia jak małego chłopca i zapisuje go do szkoły.

P: Skąd pochodzi Marusia, bohaterka filmu „U Pana Boga za piecem”?
A: Z Rosji
B: Z Francji
C: Z Ameryki
D: Z Japonii
POPRAWNA: A
W: Rosyjska dziewczyna zostaje okradziona w drodze i trafia do podlaskiej wsi, gdzie życzliwi ludzie się nią opiekują.

P: Co pozwala krasnoludkom z „Kingsajz” urosnąć do rozmiaru człowieka?
A: Zaklęcie z księgi
B: Specjalny napój
C: Promienie słońca
D: Taniec przy księżycu
POPRAWNA: B
W: Napój dawał krasnoludkom ludzki wzrost, ale władca Szuflandii pilnie strzegł tego sekretu.

P: Na co czekają ludzie w podziemnym schronie w filmie „O-bi, o-ba. Koniec cywilizacji”?
A: Na wybory
B: Na powrót słońca
C: Na wielki bal
D: Na Arkę, która ma ich uratować
POPRAWNA: D
W: Wiarę w nadchodzącą Arkę podtrzymywano, by ludzie nie stracili nadziei. Niewielu wiedziało, jak jest naprawdę.

P: Jaki zawód ma główny bohater filmu „Ucieczka z kina »Wolność«”?
A: Jest bileterem
B: Jest kinooperatorem
C: Jest cenzorem
D: Jest aktorem
POPRAWNA: C
W: Cenzor miał pilnować, by filmy nie mówiły za dużo. Gdy postacie na ekranie się buntują, sam zaczyna się zmieniać.

P: Kogo naśladuje i podziwia Marylka z filmu „Pociąg do Hollywood”?
A: Edith Piaf
B: Królową Elżbietę
C: Marię Skłodowską-Curie
D: Marilyn Monroe
POPRAWNA: D
W: Marylka chce być jak Marilyn Monroe i wierzy, że kiedyś zagra w amerykańskim filmie.

P: Jak nazywa się komisarz policji, który ściga rzekomego zabójcę w komedii „Kiler”?
A: Borewicz
B: Ryba
C: Siara
D: Kramer
POPRAWNA: B
W: Komisarz Ryba z uporem prowadzi śledztwo, ale ciągle daje się nabrać na pomyłkę z nazwiskiem Jurka.

# ================================== POZIOM 3 – pytania 11–15 (do 1 000 000 zł)
POZIOM: 3

P: Jak kończy się jedna z wersji losu Witka w filmie „Przypadek”?
A: Witek wygrywa na loterii
B: Witek zostaje królem
C: Witek ginie w wybuchu samolotu
D: Witek zostaje astronautą
POPRAWNA: C
W: W ostatniej wersji Witek żyje z dala od polityki, ale ginie w katastrofie samolotu. Film pokazuje, jak wielką rolę gra przypadek.

P: W jakim dniu żona odchodzi od profesora Wilczura w filmie „Znachor”?
A: W rocznicę ich ślubu
B: W Wigilię
C: W dniu jego urodzin
D: W Nowy Rok
POPRAWNA: A
W: Wilczur przygotował prezent na rocznicę ślubu, a zastał tylko list od żony. To był początek jego dramatu.

P: Jak ma na imię żona profesora Wilczura w filmie „Znachor”?
A: Helena
B: Irena
C: Beata
D: Telimena
POPRAWNA: C
W: Beata odeszła od męża z córeczką Marysią. Wilczur szukał ich bezskutecznie.

P: Jak nazywa się miejsce, w którym Bohun ukrywa Helenę u wiedźmy?
A: Kamienna Góra
B: Dzikie Pola
C: Wilczy Dół
D: Czarci Jar
POPRAWNA: D
W: Czarci Jar to ponure, trudno dostępne miejsce. Tam Helena czekała na ratunek.

P: Kto zabija wiedźmę Horpynę w filmie „Ogniem i mieczem”?
A: Bohun
B: Rzędzian
C: Skrzetuski
D: Zagłoba
POPRAWNA: B
W: Sługa Skrzetuskiego okazał się dzielny w decydującej chwili. Dzięki niemu Helenę udało się uwolnić.

P: Jaką funkcję pełni Jan Skrzetuski w wojsku księcia Wiśniowieckiego?
A: Jest namiestnikiem chorągwi husarskiej
B: Jest kucharzem obozowym
C: Jest kapelanem
D: Jest hetmanem wielkim koronnym
POPRAWNA: A
W: Namiestnik dowodził chorągwią pod nieobecność rotmistrza. Skrzetuski był jednym z najdzielniejszych żołnierzy księcia.

P: Kto ostatecznie przebacza Jackowi Soplicy przed jego śmiercią?
A: Telimena
B: Hrabia
C: Gerwazy
D: Car
POPRAWNA: C
W: Gerwazy usłyszał, że umierający Stolnik przebaczył Jackowi. Wtedy i on zrezygnował z zemsty.

P: Kogo kochał w młodości Jacek Soplica?
A: Ewę, córkę Stolnika
B: Telimenę
C: Zosię
D: Helenę
POPRAWNA: A
W: Stolnik nie zgodził się na ślub córki z ubogim Jackiem. Upokorzony Jacek w gniewie popełnił zbrodnię.

P: Jak nazywa się rosyjski major, który dowodzi wojskiem w Soplicowie?
A: Pugaczow
B: Kutuzow
C: Suworow
D: Płut
POPRAWNA: D
W: Major Płut chciał ukarać szlachtę po zajeździe. Bitwa skończyła się jednak jego klęską.

P: Który polski generał przybywa do Soplicowa wiosną 1812 roku?
A: Józef Bem
B: Jan Henryk Dąbrowski
C: Tadeusz Kościuszko
D: Józef Haller
POPRAWNA: B
W: Polskie wojsko przyszło razem z armią Napoleona. Generał Dąbrowski był gościem na wielkiej uczcie w Soplicowie.

P: Co Tadeusz i Zosia postanawiają zrobić z chłopami pod koniec „Pana Tadeusza”?
A: Dać im wolność i ziemię
B: Sprzedać ich sąsiadom
C: Wysłać ich do wojska
D: Zabrać ich do Paryża
POPRAWNA: A
W: Młodzi chcieli, by chłopi stali się wolni i mieli własną ziemię. W tamtych czasach był to bardzo odważny pomysł.

P: Jak nazywa się zaścianek szlachecki, którego mieszkańcy biorą udział w zajeździe na Soplicowo?
A: Nawłoć
B: Dobrzyn
C: Wodokty
D: Rozłogi
POPRAWNA: B
W: Szlachta z Dobrzyna, z Maćkiem Dobrzyńskim na czele, była uboga, ale bardzo dumna.

P: Kim jest Hrabia dla rodu Horeszków w „Panu Tadeuszu”?
A: Rosyjskim urzędnikiem
B: Synem Stolnika
C: Dalekim krewnym i spadkobiercą
D: Bratem Sędziego
POPRAWNA: C
W: Hrabia jako daleki krewny Horeszków rościł sobie prawo do zamku. To właśnie Gerwazy namówił go do zajazdu.

P: Jak nazywa się prezenter telewizyjny w filmie „Wojna światów – następne stulecie”?
A: Jan Serce
B: Iron Man
C: Max Paradys
D: Iron Idem
POPRAWNA: D
W: Iron Idem prowadzi program informacyjny i musi przekonywać widzów do współpracy z Marsjanami.

P: W którym roku zginął Mateusz Birkut, ojciec bohatera „Człowieka z żelaza”?
A: W 1981
B: W 1956
C: W 1970
D: W 1945
POPRAWNA: C
W: Birkut zginął w grudniu 1970 roku podczas robotniczych protestów na Wybrzeżu.

P: Ilu górników zginęło podczas pacyfikacji kopalni Wujek pokazanej w filmie „Śmierć jak kromka chleba”?
A: Dwóch
B: Dziewięciu
C: Dwudziestu
D: Stu
POPRAWNA: B
W: 16 grudnia 1981 roku podczas pacyfikacji zginęło dziewięciu górników. To jedno z najtragiczniejszych wydarzeń stanu wojennego.

P: W którym roku odbyła się akcja wywiadu, o której opowiada „Operacja Samum”?
A: W 1990
B: W 1970
C: W 1980
D: W 2003
POPRAWNA: A
W: W 1990 roku, po napaści Iraku na Kuwejt, polscy oficerowie wywieźli z Iraku amerykańskich agentów.

P: Jak nazywa się główny bohater filmu „C.K. Dezerterzy”, który kpi z oficerów?
A: Kosiba
B: Szwejk
C: Kwinto
D: Kania
POPRAWNA: D
W: Szeregowy Kania razem z kolegami ośmiesza austriackich oficerów i wojskowy dryl. Szwejk to bohater czeskiej powieści.

P: Ile lat ma Tomek, bohater „Krótkiego filmu o miłości”?
A: 19
B: 15
C: 25
D: 30
POPRAWNA: A
W: Dziewiętnastoletni Tomek zakochuje się w starszej od siebie sąsiadce i nie wie, jak wyrazić uczucie.

P: Jak nazywa się władca Szuflandii w filmie „Kingsajz”?
A: Kwinto
B: Pan Kleks
C: Kilkujadek
D: Gargamel
POPRAWNA: C
W: Kilkujadek rządzi Szuflandią twardą ręką i strzeże sekretu, który pozwala urosnąć do ludzkich rozmiarów.

P: Jak ma na imię główny bohater filmu „Lawa”, który wygłasza Wielką Improwizację?
A: Gustaw
B: Konrad
C: Jacek
D: Tadeusz
POPRAWNA: B
W: W „Dziadach” Gustaw przemienia się w Konrada. W Wielkiej Improwizacji Konrad buntuje się przeciw Bogu.

P: Jak nazywa się ranny powstaniec, którego ukrywa Salomea w filmie „Wierna rzeka”?
A: Michał Wołodyjowski
B: Jan Skrzetuski
C: Tadeusz Soplica
D: Józef Odrowąż
POPRAWNA: D
W: Książę Józef Odrowąż walczył w powstaniu styczniowym. Salomea pokochała go i ukrywała przed Rosjanami.

P: Jak naprawdę nazywał się Janusz Korczak, bohater filmu „Korczak”?
A: Jan Kowalski
B: Henryk Goldszmit
C: Józef Piłsudski
D: Henryk Sienkiewicz
POPRAWNA: B
W: Janusz Korczak to pseudonim lekarza i pisarza Henryka Goldszmita. Pisał też książki dla dzieci, np. „Króla Maciusia Pierwszego”.

P: Którego dnia wprowadzono stan wojenny, w czasie którego toczy się akcja „Rozmów kontrolowanych”?
A: 31 sierpnia 1980 roku
B: 1 września 1939 roku
C: 4 czerwca 1989 roku
D: 13 grudnia 1981 roku
POPRAWNA: D
W: Stan wojenny wprowadzono w nocy z 12 na 13 grudnia 1981 roku. Ochódzki próbuje odnaleźć się w nowej rzeczywistości.

P: Dokąd jedzie pociąg, na który biegnie Witek w filmie „Przypadek”?
A: Do Warszawy
B: Do Gdańska
C: Do Krakowa
D: Do Berlina
POPRAWNA: A
W: Witek biegnie na pociąg z Łodzi do Warszawy. Od tego, czy do niego wsiądzie, zależy cała jego przyszłość.

`;
