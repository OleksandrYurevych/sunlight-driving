// Sunlight original vinyl collection. One paint-conforming projection per body face;
// generated locally as two-channel masks, no third-party game graphics or logos.
export const VINYL_PATTERNS=[
 ['none','—'],['stripes','Twin Track'],['vector','Vector GT'],['flame','Solar Flare'],['lightning','Thunderbolt'],
 ['wave','Ocean Flow'],['claw','Raptor'],['honeycomb','Hive'],['camo','Terrain'],['topo','Contour'],
 ['digital','Pixel Drift'],['shards','Crystal'],['checker','Finish Line'],['circuit','Cyber Circuit'],
 ['starburst','Sunburst'],['racer','Race 07'],['fade','Dot Fade'],['phoenix','Phoenix'],
 ['mountain','Alpine'],['tribal','Wild Geometry'],['orbit','Orbit'],['brush','Aero Brush'],
 ['pinstripe','Elegant Line'],['dragon','Dragon Flow'],['ribbon','Velocity Ribbon']
];
const patternIds=new Set(VINYL_PATTERNS.map(p=>p[0]));
export const VINYL_PLACEMENTS=['side','left','right','top','front','rear','all'];
// Shared labels in order: design, primary, secondary, placement, both sides, left,
// right, hood & roof, whole body, size, horizontal offset, vertical offset.
const TEXT={
en:'Vinyl design|Primary vinyl colour|Secondary vinyl colour|Placement|Both sides|Left side|Right side|Hood and roof|Whole body|Vinyl size|Horizontal position|Vertical position',
ru:'Дизайн винила|Основной цвет винила|Дополнительный цвет винила|Расположение|Оба борта|Левый борт|Правый борт|Капот и крыша|Весь кузов|Размер винила|Положение по горизонтали|Положение по вертикали',
uk:'Дизайн вінілу|Основний колір вінілу|Додатковий колір вінілу|Розташування|Обидва боки|Лівий бік|Правий бік|Капот і дах|Увесь кузов|Розмір вінілу|Положення по горизонталі|Положення по вертикалі',
pl:'Wzór winylu|Główny kolor winylu|Drugi kolor winylu|Położenie|Oba boki|Lewy bok|Prawy bok|Maska i dach|Całe nadwozie|Rozmiar winylu|Pozycja pozioma|Pozycja pionowa',
ro:'Design vinil|Culoare principală|Culoare secundară|Amplasare|Ambele părți|Partea stângă|Partea dreaptă|Capotă și plafon|Toată caroseria|Dimensiune vinil|Poziție orizontală|Poziție verticală',
de:'Vinyldesign|Hauptfarbe der Folie|Zweite Folienfarbe|Platzierung|Beide Seiten|Linke Seite|Rechte Seite|Haube und Dach|Ganze Karosserie|Foliengröße|Horizontale Position|Vertikale Position',
fr:'Motif vinyle|Couleur principale|Couleur secondaire|Emplacement|Deux côtés|Côté gauche|Côté droit|Capot et toit|Toute la carrosserie|Taille du vinyle|Position horizontale|Position verticale',
es:'Diseño de vinilo|Color principal|Color secundario|Ubicación|Ambos lados|Lado izquierdo|Lado derecho|Capó y techo|Toda la carrocería|Tamaño del vinilo|Posición horizontal|Posición vertical',
it:'Design vinile|Colore principale|Colore secondario|Posizione|Entrambi i lati|Lato sinistro|Lato destro|Cofano e tetto|Intera carrozzeria|Dimensioni vinile|Posizione orizzontale|Posizione verticale',
pt:'Design de vinil|Cor principal|Cor secundária|Posição|Ambos os lados|Lado esquerdo|Lado direito|Capô e teto|Toda a carroçaria|Tamanho do vinil|Posição horizontal|Posição vertical',
nl:'Vinyldesign|Primaire vinylkleur|Secundaire vinylkleur|Plaatsing|Beide zijden|Linkerzijde|Rechterzijde|Motorkap en dak|Hele carrosserie|Vinylgrootte|Horizontale positie|Verticale positie',
sv:'Vinyldesign|Primär vinylfärg|Sekundär vinylfärg|Placering|Båda sidor|Vänster sida|Höger sida|Huv och tak|Hela karossen|Vinylstorlek|Horisontell position|Vertikal position',
no:'Vinyldesign|Primær vinylfarge|Sekundær vinylfarge|Plassering|Begge sider|Venstre side|Høyre side|Panser og tak|Hele karosseriet|Vinylstørrelse|Horisontal posisjon|Vertikal posisjon',
da:'Vinyldesign|Primær vinylfarve|Sekundær vinylfarve|Placering|Begge sider|Venstre side|Højre side|Motorhjelm og tag|Hele karrosseriet|Vinylstørrelse|Vandret position|Lodret position',
fi:'Vinyylikuvio|Vinyylin pääväri|Toissijainen väri|Sijainti|Molemmat sivut|Vasen sivu|Oikea sivu|Konepelti ja katto|Koko kori|Vinyylin koko|Vaakasijainti|Pystysijainti',
cs:'Vzor fólie|Hlavní barva fólie|Druhá barva fólie|Umístění|Obě strany|Levá strana|Pravá strana|Kapota a střecha|Celá karoserie|Velikost fólie|Vodorovná poloha|Svislá poloha',
sk:'Vzor fólie|Hlavná farba fólie|Druhá farba fólie|Umiestnenie|Obe strany|Ľavá strana|Pravá strana|Kapota a strecha|Celá karoséria|Veľkosť fólie|Vodorovná poloha|Zvislá poloha',
hu:'Vinil minta|Elsődleges szín|Másodlagos szín|Elhelyezés|Mindkét oldal|Bal oldal|Jobb oldal|Motorháztető és tető|Teljes karosszéria|Vinil mérete|Vízszintes helyzet|Függőleges helyzet',
bg:'Винилов дизайн|Основен цвят|Втори цвят|Разположение|Двете страни|Лява страна|Дясна страна|Капак и покрив|Цялата каросерия|Размер на винила|Хоризонтална позиция|Вертикална позиция',
el:'Σχέδιο βινυλίου|Κύριο χρώμα|Δευτερεύον χρώμα|Τοποθέτηση|Και οι δύο πλευρές|Αριστερή πλευρά|Δεξιά πλευρά|Καπό και οροφή|Όλο το αμάξωμα|Μέγεθος βινυλίου|Οριζόντια θέση|Κατακόρυφη θέση',
tr:'Vinil tasarımı|Ana vinil rengi|İkinci vinil rengi|Yerleşim|Her iki yan|Sol yan|Sağ yan|Kaput ve tavan|Tüm gövde|Vinil boyutu|Yatay konum|Dikey konum',
ar:'تصميم الفينيل|اللون الأساسي|اللون الثانوي|الموضع|الجانبان|الجانب الأيسر|الجانب الأيمن|غطاء المحرك والسقف|الهيكل بالكامل|حجم الفينيل|الموضع الأفقي|الموضع الرأسي',
he:'עיצוב ויניל|צבע ראשי|צבע משני|מיקום|שני הצדדים|צד שמאל|צד ימין|מכסה מנוע וגג|כל המרכב|גודל הוויניל|מיקום אופקי|מיקום אנכי',
fa:'طرح وینیل|رنگ اصلی|رنگ دوم|محل قرارگیری|هر دو طرف|سمت چپ|سمت راست|کاپوت و سقف|کل بدنه|اندازه وینیل|موقعیت افقی|موقعیت عمودی',
hy:'Վինիլի ձևավորում|Հիմնական գույն|Երկրորդ գույն|Տեղադրում|Երկու կողմերը|Ձախ կողմ|Աջ կողմ|Կապոտ և տանիք|Ամբողջ թափք|Վինիլի չափ|Հորիզոնական դիրք|Ուղղահայաց դիրք',
ka:'ვინილის დიზაინი|ძირითადი ფერი|მეორე ფერი|განთავსება|ორივე მხარე|მარცხენა მხარე|მარჯვენა მხარე|კაპოტი და სახურავი|მთელი ძარა|ვინილის ზომა|ჰორიზონტალური პოზიცია|ვერტიკალური პოზიცია',
az:'Vinil dizaynı|Əsas rəng|İkinci rəng|Yerləşdirmə|Hər iki yan|Sol yan|Sağ yan|Kapot və dam|Bütün kuzov|Vinil ölçüsü|Üfüqi mövqe|Şaquli mövqe',
kk:'Винил дизайны|Негізгі түс|Қосымша түс|Орналасуы|Екі жағы|Сол жағы|Оң жағы|Капот пен шатыр|Бүкіл шанақ|Винил өлшемі|Көлденең орналасу|Тік орналасу',
zh:'车身贴纸设计|主色|副色|贴纸位置|两侧|左侧|右侧|引擎盖和车顶|整个车身|贴纸尺寸|水平位置|垂直位置',
ja:'ビニールデザイン|メインカラー|サブカラー|配置|両側|左側|右側|ボンネットとルーフ|車体全体|ビニールサイズ|水平位置|垂直位置',
ko:'비닐 디자인|기본 색상|보조 색상|배치|양쪽|왼쪽|오른쪽|보닛과 지붕|차체 전체|비닐 크기|가로 위치|세로 위치',
hi:'विनाइल डिज़ाइन|मुख्य रंग|दूसरा रंग|स्थान|दोनों ओर|बाईं ओर|दाईं ओर|बोनट और छत|पूरी बॉडी|विनाइल का आकार|क्षैतिज स्थिति|ऊर्ध्वाधर स्थिति',
bn:'ভিনাইল ডিজাইন|প্রধান রং|দ্বিতীয় রং|অবস্থান|উভয় পাশ|বাম পাশ|ডান পাশ|বনেট ও ছাদ|সম্পূর্ণ বডি|ভিনাইলের আকার|অনুভূমিক অবস্থান|উল্লম্ব অবস্থান',
ur:'ونائل ڈیزائن|بنیادی رنگ|ثانوی رنگ|جگہ|دونوں اطراف|بائیں طرف|دائیں طرف|بونٹ اور چھت|پوری باڈی|ونائل کا سائز|افقی مقام|عمودی مقام',
id:'Desain vinil|Warna utama|Warna kedua|Penempatan|Kedua sisi|Sisi kiri|Sisi kanan|Kap dan atap|Seluruh bodi|Ukuran vinil|Posisi horizontal|Posisi vertikal',
vi:'Thiết kế decal|Màu chính|Màu phụ|Vị trí dán|Hai bên|Bên trái|Bên phải|Nắp ca-pô và nóc|Toàn bộ thân xe|Kích thước decal|Vị trí ngang|Vị trí dọc',
th:'ลายไวนิล|สีหลัก|สีรอง|ตำแหน่ง|ทั้งสองด้าน|ด้านซ้าย|ด้านขวา|ฝากระโปรงและหลังคา|ตัวถังทั้งหมด|ขนาดไวนิล|ตำแหน่งแนวนอน|ตำแหน่งแนวตั้ง',
fil:'Disenyo ng vinyl|Pangunahing kulay|Pangalawang kulay|Paglalagay|Magkabilang panig|Kaliwang panig|Kanang panig|Kapot at bubong|Buong katawan|Laki ng vinyl|Pahalang na posisyon|Patayong posisyon',
sw:'Muundo wa vinili|Rangi kuu|Rangi ya pili|Mahali|Pande zote mbili|Upande wa kushoto|Upande wa kulia|Boneti na paa|Mwili mzima|Ukubwa wa vinili|Nafasi ya mlalo|Nafasi ya wima',
sr:'Dizajn vinila|Glavna boja|Druga boja|Položaj|Obe strane|Leva strana|Desna strana|Hauba i krov|Cela karoserija|Veličina vinila|Horizontalni položaj|Vertikalni položaj'
};
const NAMES={
ru:'Двойная трасса|Вектор GT|Солнечное пламя|Молния|Океанская волна|Когти|Соты|Камуфляж|Контуры|Пиксельный дрифт|Кристалл|Финишная линия|Киберсхема|Солнечные лучи|Гонщик 07|Точки|Феникс|Горный пейзаж|Дикая геометрия|Орбита|Аэрографика|Тонкие линии|Поток дракона|Лента скорости',
uk:'Подвійна траса|Вектор GT|Сонячне полум’я|Блискавка|Океанська хвиля|Кігті|Соти|Камуфляж|Контури|Піксельний дрифт|Кристал|Фінішна лінія|Кіберсхема|Сонячні промені|Гонщик 07|Крапки|Фенікс|Гірський пейзаж|Дика геометрія|Орбіта|Аерографіка|Тонкі лінії|Потік дракона|Стрічка швидкості',
pl:'Podwójny tor|Wektor GT|Słoneczny płomień|Błyskawica|Fala oceanu|Pazury|Plaster miodu|Kamuflaż|Kontury|Pikselowy drift|Kryształ|Linia mety|Cyberobwód|Promienie słońca|Rajd 07|Zanikające kropki|Feniks|Góry|Dzika geometria|Orbita|Aerograf|Cienkie linie|Smoczy przepływ|Wstęga prędkości',
ro:'Traseu dublu|Vector GT|Flacără solară|Fulger|Val oceanic|Gheare|Fagure|Camuflaj|Contur|Derivă pixeli|Cristal|Linia de sosire|Circuit cibernetic|Raze solare|Cursa 07|Puncte estompate|Phoenix|Peisaj alpin|Geometrie sălbatică|Orbită|Aerografică|Linii fine|Flux de dragon|Panglica vitezei',
de:'Doppelspur|Vektor GT|Sonnenflamme|Blitz|Meereswelle|Krallen|Waben|Tarnmuster|Konturen|Pixel-Drift|Kristall|Ziellinie|Cyber-Schaltkreis|Sonnenstrahlen|Rennen 07|Punktverlauf|Phönix|Alpen|Wilde Geometrie|Umlaufbahn|Airbrush|Feine Linien|Drachenfluss|Geschwindigkeitsband',
fr:'Double piste|Vecteur GT|Flamme solaire|Foudre|Vague océanique|Griffes|Nid d’abeilles|Camouflage|Contours|Dérive pixel|Cristal|Ligne d’arrivée|Circuit cyber|Rayons solaires|Course 07|Points dégradés|Phénix|Montagnes|Géométrie sauvage|Orbite|Aérographe|Lignes fines|Flux du dragon|Ruban de vitesse',
es:'Doble pista|Vector GT|Llama solar|Relámpago|Ola oceánica|Garras|Panal|Camuflaje|Contornos|Derrape píxel|Cristal|Línea de meta|Circuito cibernético|Rayos solares|Carrera 07|Puntos degradados|Fénix|Montañas|Geometría salvaje|Órbita|Aerógrafo|Líneas finas|Flujo de dragón|Cinta de velocidad',
it:'Doppia pista|Vettore GT|Fiamma solare|Fulmine|Onda oceanica|Artigli|Alveare|Mimetica|Contorni|Drift pixel|Cristallo|Traguardo|Circuito cyber|Raggi solari|Gara 07|Punti sfumati|Fenice|Montagne|Geometria selvaggia|Orbita|Aerografo|Linee sottili|Flusso del drago|Nastro di velocità',
pt:"Pista dupla|Vetor GT|Chama solar|Raio|Onda oceânica|Garras|Favo de mel|Camuflagem|Contornos|Drift pixel|Cristal|Linha de chegada|Circuito cibernético|Raios solares|Corrida 07|Pontos em degradé|Fénix|Montanhas|Geometria selvagem|Órbita|Aerógrafo|Linhas finas|Fluxo do dragão|Fita de velocidade",
nl:"Dubbel spoor|Vector GT|Zonnevlam|Bliksem|Oceaangolf|Klauwen|Honingraat|Camouflage|Contouren|Pixeldrift|Kristal|Finishlijn|Cybercircuit|Zonnestralen|Race 07|Stippenverloop|Feniks|Bergen|Wilde geometrie|Baan|Airbrush|Fijne lijnen|Drakenstroom|Snelheidslint",
sv:"Dubbel bana|Vektor GT|Solflamma|Blixt|Havsvåg|Klor|Bikaka|Kamouflage|Konturer|Pixeldrift|Kristall|Mållinje|Cyberkrets|Solstrålar|Lopp 07|Tonade prickar|Fenix|Fjäll|Vild geometri|Omloppsbana|Airbrush|Tunna linjer|Drakflöde|Fartband",
no:"Dobbelt spor|Vektor GT|Solflamme|Lyn|Havbølge|Klør|Bikake|Kamuflasje|Konturer|Pikseldrift|Krystall|Mållinje|Cyberkrets|Solstråler|Løp 07|Prikkforløp|Føniks|Fjell|Vill geometri|Bane|Airbrush|Tynne linjer|Drageflyt|Fartsbånd",
da:"Dobbeltspor|Vektor GT|Solflamme|Lyn|Havbølge|Kløer|Bikube|Camouflage|Konturer|Pixeldrift|Krystal|Mållinje|Cyberkredsløb|Solstråler|Løb 07|Priktoning|Føniks|Bjerge|Vild geometri|Kredsløb|Airbrush|Fine linjer|Drageflow|Fartbånd",
fi:"Kaksoisrata|Vektori GT|Auringon liekki|Salama|Meren aalto|Kynnet|Hunajakenno|Maastokuvio|Ääriviivat|Pikselidrifti|Kristalli|Maaliviiva|Kyberpiiri|Auringonsäteet|Kilpa 07|Häivytetyt pisteet|Feeniks|Vuoristo|Villi geometria|Kiertorata|Airbrush|Ohuet viivat|Lohikäärmevirta|Nopeusnauha",
cs:"Dvojitá dráha|Vektor GT|Sluneční plamen|Blesk|Oceánská vlna|Drápy|Plástev|Kamufláž|Kontury|Pixelový drift|Krystal|Cílová čára|Kybernetický obvod|Sluneční paprsky|Závod 07|Mizící tečky|Fénix|Hory|Divoká geometrie|Oběžná dráha|Airbrush|Tenké čáry|Dračí proud|Stuha rychlosti",
sk:"Dvojitá dráha|Vektor GT|Slnečný plameň|Blesk|Oceánska vlna|Pazúry|Medový plást|Kamufláž|Kontúry|Pixelový drift|Kryštál|Cieľová čiara|Kybernetický obvod|Slnečné lúče|Preteky 07|Miznúce bodky|Fénix|Hory|Divoká geometria|Orbita|Airbrush|Tenké čiary|Dračí prúd|Stuha rýchlosti",
hu:"Kettős pálya|Vektor GT|Napláng|Villám|Óceánhullám|Karmok|Méhsejt|Álcázás|Kontúrok|Pixeldrift|Kristály|Célvonal|Kiberáramkör|Napsugarak|Verseny 07|Halványuló pontok|Főnix|Hegyek|Vad geometria|Pálya|Airbrush|Vékony vonalak|Sárkányáram|Sebességszalag",
bg:"Двойна писта|Вектор GT|Слънчев пламък|Светкавица|Океанска вълна|Нокти|Пчелна пита|Камуфлаж|Контури|Пикселен дрифт|Кристал|Финална линия|Кибер схема|Слънчеви лъчи|Гонка 07|Преливащи точки|Феникс|Планини|Дива геометрия|Орбита|Аерографика|Тънки линии|Драконов поток|Лента на скоростта",
el:"Διπλή πίστα|Διάνυσμα GT|Ηλιακή φλόγα|Κεραυνός|Ωκεάνιο κύμα|Νύχια|Κηρήθρα|Καμουφλάζ|Περιγράμματα|Pixel Drift|Κρύσταλλος|Γραμμή τερματισμού|Κυβερνοκύκλωμα|Ηλιακές ακτίνες|Αγώνας 07|Σβήσιμο κουκκίδων|Φοίνικας|Βουνά|Άγρια γεωμετρία|Τροχιά|Αερογράφος|Λεπτές γραμμές|Ροή δράκου|Κορδέλα ταχύτητας",
tr:"Çift pist|Vektör GT|Güneş alevi|Şimşek|Okyanus dalgası|Pençeler|Petek|Kamuflaj|Konturlar|Piksel drift|Kristal|Bitiş çizgisi|Siber devre|Güneş ışınları|Yarış 07|Solan noktalar|Anka|Dağlar|Vahşi geometri|Yörünge|Airbrush|İnce çizgiler|Ejder akışı|Hız şeridi",
ar:"مسار مزدوج|فيكتور GT|لهب الشمس|برق|موجة المحيط|مخالب|خلية النحل|تمويه|خطوط تضاريس|انجراف رقمي|كريستال|خط النهاية|دائرة إلكترونية|أشعة الشمس|سباق 07|نقاط متدرجة|عنقاء|جبال|هندسة برية|مدار|رذاذ فني|خطوط رفيعة|تدفق التنين|شريط السرعة",
he:"מסלול כפול|וקטור GT|להבת שמש|ברק|גל אוקיינוס|טפרים|כוורת|הסוואה|קווי מתאר|דריפט פיקסל|גביש|קו סיום|מעגל סייבר|קרני שמש|מרוץ 07|נקודות מדורגות|עוף החול|הרים|גאומטריה פראית|מסלול|מברשת אוויר|קווים דקים|זרימת דרקון|סרט מהירות",
fa:"مسیر دوتایی|بردار GT|شعله خورشید|صاعقه|موج اقیانوس|چنگال‌ها|لانه زنبوری|استتار|خطوط تراز|دریفت پیکسلی|کریستال|خط پایان|مدار سایبری|پرتوهای خورشید|مسابقه 07|نقاط محوشونده|ققنوس|کوه‌ها|هندسه وحشی|مدار|ایربراش|خطوط نازک|جریان اژدها|روبان سرعت",
hy:"Կրկնակի ուղի|Վեկտոր GT|Արևային բոց|Կայծակ|Օվկիանոսի ալիք|Ճանկեր|Մեղրախորիսխ|Քողարկում|Ուրվագծեր|Պիքսելային դրիֆտ|Բյուրեղ|Վերջնագիծ|Կիբեր սխեմա|Արևի ճառագայթներ|Մրցավազք 07|Մարող կետեր|Փյունիկ|Լեռներ|Վայրի երկրաչափություն|Ուղեծիր|Աէրոգրաֆ|Բարակ գծեր|Վիշապի հոսք|Արագության ժապավեն",
ka:"ორმაგი ტრასა|ვექტორი GT|მზის ალი|ელვა|ოკეანის ტალღა|ბრჭყალები|ფიჭა|კამუფლაჟი|კონტურები|პიქსელ დრიფტი|კრისტალი|ფინიშის ხაზი|კიბერსქემა|მზის სხივები|რბოლა 07|გაქრობადი წერტილები|ფენიქსი|მთები|ველური გეომეტრია|ორბიტა|აეროგრაფი|თხელი ხაზები|დრაკონის ნაკადი|სიჩქარის ლენტი",
az:"İkiqat yol|Vektor GT|Günəş alovu|Şimşək|Okean dalğası|Caynaqlar|Arı pətəyi|Kamuflyaj|Konturlar|Piksel drift|Kristal|Finiş xətti|Kiber dövrə|Günəş şüaları|Yarış 07|Solan nöqtələr|Feniks|Dağlar|Vəhşi həndəsə|Orbit|Aeroqraf|Nazik xətlər|Əjdaha axını|Sürət lenti",
kk:"Қос жолақ|Вектор GT|Күн жалыны|Найзағай|Мұхит толқыны|Тырнақтар|Бал ұясы|Камуфляж|Контурлар|Пиксельді дрифт|Кристалл|Мәре сызығы|Кибер тізбек|Күн сәулелері|Жарыс 07|Солғын нүктелер|Феникс|Таулар|Жабайы геометрия|Орбита|Аэрографика|Жіңішке сызықтар|Айдаһар ағыны|Жылдамдық таспасы",
zh:"双轨|矢量 GT|太阳火焰|闪电|海浪|利爪|蜂巢|迷彩|等高线|像素漂移|水晶|终点线|赛博电路|阳光四射|赛车 07|渐变圆点|凤凰|高山|狂野几何|轨道|喷绘|细纹|龙之流|速度飘带",
ja:"ダブルトラック|ベクターGT|太陽の炎|稲妻|オーシャンウェーブ|爪痕|ハニカム|迷彩|等高線|ピクセルドリフト|クリスタル|フィニッシュライン|サイバー回路|太陽光線|レース07|ドットフェード|フェニックス|山岳|ワイルド幾何学|軌道|エアブラシ|ピンストライプ|ドラゴンフロー|スピードリボン",
ko:"더블 트랙|벡터 GT|태양 불꽃|번개|바다 물결|발톱|벌집|위장 무늬|등고선|픽셀 드리프트|크리스탈|결승선|사이버 회로|햇살|레이스 07|점 그라데이션|불사조|산악|야생 기하|궤도|에어브러시|가는 줄무늬|용의 흐름|속도 리본",
hi:"दोहरी पट्टी|वेक्टर GT|सौर ज्वाला|बिजली|समुद्री लहर|पंजे|मधुकोश|छलावरण|समोच्च रेखाएँ|पिक्सेल ड्रिफ्ट|क्रिस्टल|फिनिश लाइन|साइबर सर्किट|सूर्य की किरणें|रेस 07|मद्धम बिंदु|फ़ीनिक्स|पहाड़|जंगली ज्यामिति|कक्षा|एयरब्रश|पतली रेखाएँ|ड्रैगन प्रवाह|गति रिबन",
bn:"দ্বৈত ট্র্যাক|ভেক্টর GT|সৌর শিখা|বজ্রপাত|সমুদ্রের ঢেউ|নখর|মৌচাক|ছদ্মবেশ|কনট্যুর|পিক্সেল ড্রিফট|স্ফটিক|ফিনিশ লাইন|সাইবার সার্কিট|সূর্যরশ্মি|রেস 07|ফিকে বিন্দু|ফিনিক্স|পর্বত|বন্য জ্যামিতি|কক্ষপথ|এয়ারব্রাশ|পাতলা রেখা|ড্রাগন প্রবাহ|গতির ফিতা",
ur:"دوہری پٹی|ویکٹر GT|شمسی شعلہ|بجلی|سمندری لہر|پنجے|شہد کا چھتہ|چھلاوا|کنٹور|پکسل ڈرفٹ|کرسٹل|اختتامی لکیر|سائبر سرکٹ|سورج کی کرنیں|ریس 07|مدھم نقطے|فینکس|پہاڑ|جنگلی جیومیٹری|مدار|ایئر برش|باریک لکیریں|ڈریگن کا بہاؤ|رفتار کی پٹی",
id:"Lintasan ganda|Vektor GT|Api matahari|Petir|Gelombang laut|Cakar|Sarang lebah|Kamuflase|Kontur|Drift piksel|Kristal|Garis finis|Sirkuit siber|Sinar matahari|Balap 07|Titik gradasi|Phoenix|Pegunungan|Geometri liar|Orbit|Airbrush|Garis tipis|Aliran naga|Pita kecepatan",
vi:"Đường đua đôi|Vector GT|Ngọn lửa mặt trời|Tia chớp|Sóng biển|Móng vuốt|Tổ ong|Rằn ri|Đường đồng mức|Drift pixel|Pha lê|Vạch đích|Mạch cyber|Tia nắng|Đua 07|Chấm chuyển sắc|Phượng hoàng|Núi cao|Hình học hoang dã|Quỹ đạo|Phun sơn|Đường kẻ mảnh|Dòng rồng|Dải tốc độ",
th:"ทางคู่|เวกเตอร์ GT|เปลวสุริยะ|สายฟ้า|คลื่นมหาสมุทร|กรงเล็บ|รวงผึ้ง|ลายพราง|เส้นชั้นความสูง|พิกเซลดริฟต์|คริสตัล|เส้นชัย|วงจรไซเบอร์|รังสีดวงอาทิตย์|แข่ง 07|จุดไล่ระดับ|ฟีนิกซ์|ภูเขา|เรขาคณิตป่า|วงโคจร|แอร์บรัช|เส้นบาง|มังกรไหล|ริบบอนความเร็ว",
fil:"Dobleng track|Vector GT|Apoy ng araw|Kidlat|Alon ng dagat|Kuko|Pukyutan|Kamuflaha|Mga contour|Pixel drift|Kristal|Finish line|Cyber circuit|Sinag ng araw|Karera 07|Kumukupas na tuldok|Phoenix|Mga bundok|Ligaw na heometriya|Orbit|Airbrush|Manipis na guhit|Daloy ng dragon|Ribbon ng bilis",
sw:"Njia mbili|Vekta GT|Moto wa jua|Umeme|Wimbi la bahari|Makucha|Sega la asali|Kuficha rangi|Kontua|Pixel drift|Fuwele|Mstari wa mwisho|Saketi ya kidijitali|Miale ya jua|Mbio 07|Nukta zinazofifia|Phoenix|Milima|Jiometri ya porini|Obiti|Brashi ya hewa|Mistari myembamba|Mtiririko wa joka|Utepe wa kasi",
sr:"Dvostruka staza|Vektor GT|Sunčev plamen|Munja|Okeanski talas|Kandže|Saće|Kamuflaža|Konture|Piksel drift|Kristal|Ciljna linija|Sajber kolo|Sunčevi zraci|Trka 07|Bledi krugovi|Feniks|Planine|Divlja geometrija|Orbita|Aerograf|Tanke linije|Zmajev tok|Traka brzine"
};
export function vinylText(locale,i){if(i<12)return (TEXT[locale]||TEXT.en).split('|')[i];const k=i-12;return (NAMES[locale]||'').split('|')[k]||VINYL_PATTERNS[k+1]?.[1]||''}
export function vinylPatternName(id,locale){const i=VINYL_PATTERNS.findIndex(p=>p[0]===id);return i>0?vinylText(locale,11+i):'—'}
const PI=Math.PI;
const rand=(i,j)=>{let n=Math.sin(i*113.17+j*79.33+27.78)*43758.5453;return n-Math.floor(n)};
function path(ctx,p,color,width){ctx.beginPath();const shape=new Path2D(p);if(width){ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=color;ctx.stroke(shape)}else{ctx.fillStyle=color;ctx.fill(shape)}}
function poly(ctx,pts,color){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=color;ctx.fill()}
function rect(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function circle(ctx,x,y,r,c,stroke=0){ctx.beginPath();ctx.arc(x,y,r,0,2*PI);if(stroke){ctx.lineWidth=stroke;ctx.strokeStyle=c;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}}
function hex(ctx,x,y,r,c){ctx.beginPath();for(let a=0;a<6;a++){const k=PI/3*a,xx=x+Math.cos(k)*r,yy=y+Math.sin(k)*r;a?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.closePath();ctx.strokeStyle=c;ctx.lineWidth=4;ctx.stroke()}
export function drawVinyl(ctx,id,A,B,W=1024,H=512){
 ctx.save();ctx.clearRect(0,0,W,H);ctx.scale(W/1000,H/500);
 switch(id){
 case 'stripes':
  rect(ctx,0,195,1000,40,A);rect(ctx,0,263,1000,40,A);rect(ctx,0,243,1000,8,B);rect(ctx,0,310,1000,4,B);break;
 case 'vector':
  poly(ctx,[[0,390],[405,352],[745,154],[1000,121],[1000,194],[790,230],[450,423],[0,454]],A);
  poly(ctx,[[0,352],[388,315],[724,117],[1000,95],[1000,111],[745,142],[404,340],[0,372]],B);
  poly(ctx,[[610,400],[780,290],[1000,248],[1000,272],[790,315],[669,400]],B);break;
 case 'flame':
  path(ctx,'M0 330 C120 244 162 386 277 320 C340 284 326 235 395 244 C443 252 426 294 484 282 C575 259 570 137 690 156 C733 162 722 212 778 196 C853 174 894 89 1000 71 L1000 256 C913 246 856 312 787 305 C729 300 746 268 676 285 C588 308 590 387 478 377 C412 370 435 341 373 361 C280 392 143 433 0 405 Z',A);
  path(ctx,'M9 377 C183 374 194 392 313 340 C398 302 388 321 470 312 C569 300 585 235 688 236 C724 236 744 254 788 240 C872 213 922 156 1000 151 L1000 185 C882 207 864 271 782 277 C740 281 729 259 675 274 C581 296 574 341 478 341 C377 339 406 367 302 376 C208 390 169 396 9 395Z',B);break;
 case 'lightning':
  poly(ctx,[[0,340],[178,164],[420,202],[536,72],[1000,139],[629,177],[530,320],[337,277],[190,435],[0,415]],A);
  poly(ctx,[[40,334],[184,189],[408,224],[541,95],[874,136],[562,129],[427,253],[190,220],[90,344]],B);
  poly(ctx,[[565,320],[665,202],[936,185],[697,238],[611,344]],B);break;
 case 'wave':
  path(ctx,'M0 300 C150 120 267 130 400 275 C508 382 662 392 1000 176 L1000 244 C711 461 510 448 364 328 C216 205 114 213 0 365Z',A);
  path(ctx,'M0 267 C145 89 277 94 418 248 C579 416 763 280 1000 141',B,18);
  path(ctx,'M0 425 C154 276 238 271 348 366 C526 474 747 444 1000 270',B,8);break;
 case 'claw':
  for(let i=0;i<3;i++){const x=285+i*145,y=45+i*16;poly(ctx,[[x,y],[x+90,y+15],[x+27,y+110],[x+58,y+101],[x-178,462],[x-110,240],[x-154,254]],A);poly(ctx,[[x+67,y+22],[x+80,y+28],[x-120,388],[x-82,236]],B)}break;
 case 'honeycomb':
  for(let j=0;j<8;j++)for(let i=0;i<17;i++){const x=i*62-22,y=j*55+(i%2)*27-26;if(rand(i,j)>.27 && (x>200||rand(i,j)>.72))hex(ctx,x,y,34,rand(j,i)>.77?B:A)}break;
 case 'camo':
  for(let j=0;j<5;j++)for(let i=0;i<9;i++){const x=i*128-90+rand(i,j)*42,y=j*110-70+rand(j,i)*18;const points=Array.from({length:8},(_,k)=>{const a=k*PI/4,r=40+rand(i*10+k,j)*44;return [x+Math.cos(a)*r*1.6,y+Math.sin(a)*r]});poly(ctx,points,rand(i+2,j)>.55?A:B)}break;
 case 'topo':
  for(let i=0;i<28;i++){let p='M-80 '+(i*20-100);for(let x=0;x<=1100;x+=30){const y=i*20-100+Math.sin(x/135+i*.17)*54+Math.sin(x/63+i*.11)*19;p+=' L'+x+' '+y}path(ctx,p,i%5===0?B:A,i%5===0?5:2.2)}break;
 case 'digital':
  for(let j=0;j<13;j++)for(let i=0;i<28;i++){const chance=.27+.44*(i/28);if(rand(i,j)<chance&&j>2&&j<11){let c=rand(j+12,i)>.63?B:A;rect(ctx,i*36,j*36,33,33,c);if(rand(i+27,j)>.55)rect(ctx,i*36+24,j*36-18,28,16,c)}}break;
 case 'shards':
  for(let i=0;i<19;i++){const x=80+i*49,y=110+rand(i,2)*130,s=45+rand(i,4)*110;poly(ctx,[[x,y],[x+s,y-s*.43],[x+s*.18,y+s*1.5]],i%4===0?B:A);poly(ctx,[[x+s*.10,y+s*.1],[x+s*.48,y],[x+s*.18,y+s*.98]],i%4===0?A:B)}break;
 case 'checker':
  for(let j=0;j<5;j++)for(let i=0;i<16;i++)if((j+i)%2===0){const x=i*68,y=154+j*47+Math.sin(i*.55)*28;poly(ctx,[[x,y],[x+57,y+11],[x+54,y+48],[x-3,y+38]],i>5?A:B)}break;
 case 'circuit':
  for(let i=0;i<10;i++){const y=55+i*43,x=125+rand(i,2)*220;path(ctx,'M0 '+y+' H'+x+' l60 '+(i%2===0?60:-60)+' H'+(650+rand(i,5)*290),i%3===0?B:A,6);circle(ctx,710+rand(i,5)*290,y+(i%2===0?60:-60),9,i%3===0?B:A,4)}
  for(let i=0;i<7;i++){const x=530+i*60,y=105+rand(i,8)*240;path(ctx,'M'+x+' '+y+' l34 34 v92',B,4);circle(ctx,x+34,y+126,6,B)}break;
 case 'starburst':
  circle(ctx,780,250,85,A);circle(ctx,780,250,106,B,4);for(let i=0;i<20;i++){const a=i*PI/10,r=180+(i%3)*130;poly(ctx,[[780+Math.cos(a-.05)*121,250+Math.sin(a-.05)*121],[780+Math.cos(a+.05)*121,250+Math.sin(a+.05)*121],[780+Math.cos(a)*r,250+Math.sin(a)*r]],i%3===0?B:A)}
  path(ctx,'M0 390 C290 390 460 300 666 260',A,12);path(ctx,'M0 416 C290 415 470 330 666 274',B,4);break;
 case 'racer':
  rect(ctx,0,195,1000,110,A);rect(ctx,0,177,1000,8,B);rect(ctx,0,315,1000,8,B);circle(ctx,505,250,126,B);circle(ctx,505,250,111,A);circle(ctx,505,250,101,B,3);
  ctx.font='bold italic 130px Arial,sans-serif';ctx.fillStyle=B;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('07',501,250);break;
 case 'fade':
  for(let j=0;j<11;j++)for(let i=0;i<26;i++){const x=i*42-16,y=j*43,rad=2+20*Math.pow(i/25,1.45);circle(ctx,x,y,rad,(i+j)%5===0?B:A)}break;
 case 'phoenix':
  path(ctx,'M25 250 C170 255 207 89 384 78 C312 134 280 174 387 179 C319 220 318 240 403 239 L474 280 L500 169 L526 280 L597 239 C682 240 681 220 613 179 C720 174 688 134 616 78 C793 89 830 255 975 250 C928 315 837 343 723 337 C639 397 560 415 500 376 C440 415 361 397 277 337 C163 343 72 315 25 250Z',A);
  path(ctx,'M46 260 C183 304 295 261 385 210 M954 260 C817 304 705 261 615 210 M398 337 Q500 385 602 337 M500 209 L500 362',B,8);break;
 case 'mountain':
  poly(ctx,[[0,357],[132,254],[209,288],[345,91],[472,270],[565,185],[710,340],[844,220],[1000,355],[1000,430],[0,430]],A);
  poly(ctx,[[230,251],[345,91],[425,215],[353,184],[318,224],[293,209]],B);poly(ctx,[[504,248],[565,185],[623,259],[564,227],[553,250]],B);circle(ctx,760,113,65,B);break;
 case 'tribal':
  path(ctx,'M0 350 L130 350 300 242 198 231 430 163 370 235 610 130 565 222 835 75 772 198 1000 147 883 278 1000 281 731 421 777 310 516 403 590 283 313 417 393 304 138 421Z',A);
  path(ctx,'M0 378 L161 377 365 267 549 247 733 175 681 273 928 225 792 329 732 316 599 373 640 299 420 376 467 293 179 403Z',B);break;
 case 'orbit':
  for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(500,250,435-i*56,86+i*23,-.28+i*.14,0,2*PI);ctx.strokeStyle=i%2?B:A;ctx.lineWidth=i===0?14:6;ctx.stroke()}
  circle(ctx,725,136,22,A);circle(ctx,243,351,14,B);break;
 case 'brush':
  for(let i=0;i<22;i++){const y=128+i*13,dx=rand(i,5)*205;path(ctx,'M'+(-50+dx)+' '+y+' Q'+(440+dx)+' '+(y-90)+' '+(1090-dx)+' '+(y+50),i%5===0?B:A,4+rand(i,3)*18)}break;
 case 'pinstripe':
  path(ctx,'M0 318 H285 Q365 318 400 278 T515 260 H1000',A,10);
  path(ctx,'M0 338 H285 Q365 338 410 298 T523 281 H1000',B,3);
  path(ctx,'M0 308 H270 Q360 308 396 266 T512 250 H1000',B,3);break;
 case 'dragon':
  path(ctx,'M0 375 C160 450 158 130 345 158 C531 186 331 414 553 390 C779 366 673 99 840 112 L912 60 1000 110 922 143 1000 172 903 198 869 174 C779 151 825 426 588 452 C291 482 476 245 331 226 C218 211 215 461 0 435Z',A);
  path(ctx,'M0 402 C177 448 204 160 343 190 C500 224 342 439 558 420 C809 395 722 110 868 140',B,10);
  for(let i=0;i<12;i++){const x=400+i*32,y=346+Math.sin(i*.6)*47;poly(ctx,[[x,y],[x+15,y-36],[x+29,y+4]],B)}
  circle(ctx,911,126,10,B);break;
 case 'ribbon':
  path(ctx,'M-20 304 C184 358 249 116 474 176 S760 310 1020 100 L1020 185 C770 388 626 253 471 245 S220 435 -20 389Z',A);
  path(ctx,'M-20 330 C160 391 272 153 477 205 S755 337 1020 134',B,14);
  path(ctx,'M-20 397 C174 444 295 210 477 271 S762 396 1020 204',B,5);break;
 }
 ctx.restore();
}
export function makeVinylPreview(id,A='#f3c667',B='#59c6ef'){let c=document.createElement('canvas');c.width=180;c.height=90;c.className='vinyl-preview';c.setAttribute('aria-hidden','true');drawVinyl(c.getContext('2d'),id,A,B,c.width,c.height);return c}
export function repaintVinylPreview(c,id,A,B){drawVinyl(c.getContext('2d'),id,A,B,c.width,c.height)}
const VERT=String.raw`
varying vec3 slVinylWorld;
varying vec3 slVinylNormal;
`;
const FRAG=VERT+String.raw`
uniform sampler2D slVinylMap;
uniform float slVinylEnabled;
uniform vec3 slVinylColor1;
uniform vec3 slVinylColor2;
uniform vec3 slVinylMin;
uniform vec3 slVinylSpan;
uniform vec4 slVinylFaces;
uniform float slVinylRear;
uniform float slVinylSize;
uniform vec2 slVinylShift;
vec2 slVinylSample(vec2 uv){
 uv=(uv-vec2(.5)-slVinylShift)/slVinylSize+vec2(.5);
 if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return vec2(0.);
 vec4 mask=texture2D(slVinylMap,uv);
 return mask.rg*mask.a;
}
void slApplyVinyl(inout vec3 color){
 if(slVinylEnabled<.5)return;
 vec3 n=normalize(slVinylNormal);
 vec3 p=(slVinylWorld-slVinylMin)/slVinylSpan;
 vec3 w=pow(abs(n),vec3(5.));w/=max(w.x+w.y+w.z,.0001);
 float side=n.x>0.?slVinylFaces.y:slVinylFaces.x;
 vec2 a=slVinylSample(vec2(n.x>0.?1.-p.z:p.z,p.y))*w.x*side;
 vec2 b=slVinylSample(vec2(p.z,1.-p.x))*w.y*slVinylFaces.z*step(0.01,n.y);
 float end=n.z>0.?slVinylFaces.w:slVinylRear;
 vec2 c=slVinylSample(vec2(n.z>0.?p.x:1.-p.x,p.y))*w.z*end;
 vec2 mask=a+b+c;
 float coverage=clamp(mask.x+mask.y,0.,1.);
 color=mix(color,(slVinylColor1*mask.x+slVinylColor2*mask.y)/max(mask.x+mask.y,.0001),coverage);
}
`;
export function createVinylController(THREE,entries,car){
 const can=document.createElement('canvas');can.width=1024;can.height=512;const ctx=can.getContext('2d',{alpha:true});
 const map=new THREE.CanvasTexture(can);map.colorSpace=THREE.NoColorSpace;map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;map.magFilter=THREE.LinearFilter;map.minFilter=THREE.LinearMipmapLinearFilter;
 const bounds=new THREE.Box3();for(const e of entries||[])if(e.node)bounds.union(new THREE.Box3().setFromObject(e.node));
 if(bounds.isEmpty())bounds.setFromObject(car);const span=bounds.getSize(new THREE.Vector3());span.set(Math.max(span.x,.01),Math.max(span.y,.01),Math.max(span.z,.01));
 const uniforms={slVinylMap:{value:map},slVinylEnabled:{value:0},slVinylColor1:{value:new THREE.Color('#f3c667')},slVinylColor2:{value:new THREE.Color('#59c6ef')},slVinylMin:{value:bounds.min.clone()},slVinylSpan:{value:span},slVinylFaces:{value:new THREE.Vector4(1,1,0,0)},slVinylRear:{value:0},slVinylSize:{value:1},slVinylShift:{value:new THREE.Vector2()}};
 for(const m of new Set((entries||[]).map(e=>e.m).filter(Boolean))){
   // Preserve upstream material processing; vinyl affects the actual PBR diffuse colour.
   const previous=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.onBeforeCompile=function(shader,renderer){
     previous.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);
     shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\n'+VERT).replace('#include <project_vertex>','#include <project_vertex>\nslVinylWorld=(modelMatrix*vec4(transformed,1.0)).xyz;\nslVinylNormal=normalize(mat3(modelMatrix)*objectNormal);');
     shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\n'+FRAG).replace('#include <color_fragment>','#include <color_fragment>\nslApplyVinyl(diffuseColor.rgb);');
   };m.customProgramCacheKey=()=>key+'|sl-body-vinyl-v1';m.needsUpdate=true;
 }
 let previousId=null;
 return {
 update(state){
  const id=patternIds.has(state.vinyl)?state.vinyl:'none';
  if(id!==previousId){drawVinyl(ctx,id,'#ff0000','#00ff00',can.width,can.height);map.needsUpdate=true;previousId=id;}
  uniforms.slVinylEnabled.value=id==='none'?0:1;
  uniforms.slVinylColor1.value.set(state.vinylPrimary);uniforms.slVinylColor2.value.set(state.vinylSecondary);
  const f=uniforms.slVinylFaces.value,r=uniforms.slVinylRear;
  const pos=state.vinylPlacement;f.set(+(pos==='side'||pos==='right'||pos==='all'),+(pos==='side'||pos==='left'||pos==='all'),+(pos==='top'||pos==='all'),+(pos==='front'||pos==='all'));r.value=+(pos==='rear'||pos==='all');
  const size=Number.isFinite(state.vinylSize)?state.vinylSize:50;uniforms.slVinylSize.value=.45+size*.011;
  uniforms.slVinylShift.value.set(((state.vinylShift??50)-50)*.006,((state.vinylHeight??50)-50)*.005);
 },dispose(){map.dispose()}
 };
}
