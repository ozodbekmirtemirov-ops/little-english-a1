/* LITTLE ENGLISH ADVENTURE — data: islands, 320 words, 30-day plan, stickers.
   ES5 only (old Android browsers). */
var LEA_DATA = (function () {

  // Islands (worlds) for level A1 (learner ~10 years old). order = map order.
  var ISLANDS = [
    { id: 'school',    en: 'School Island',     ru: 'Школьный остров',    color: '#5FB7E8', bg: '#DFF1FB', icon: 'schoolbag' },
    { id: 'home',      en: 'Home Sweet Home',   ru: 'Дом, милый дом',     color: '#E7A6C8', bg: '#FBE7F1', icon: 'kitchen' },
    { id: 'clothes',   en: 'Clothes Castle',    ru: 'Замок одежды',       color: '#B48CE0', bg: '#EFE4FB', icon: 'tshirt' },
    { id: 'food',      en: 'Food Market',       ru: 'Продуктовый рынок',  color: '#F3C64B', bg: '#FFF4D2', icon: 'pizza_a1' },
    { id: 'animals',   en: 'Wild Animal Park',  ru: 'Парк диких зверей',  color: '#F6A04D', bg: '#FFE7C7', icon: 'zebra' },
    { id: 'people',    en: 'Family & Friends',  ru: 'Семья и друзья',     color: '#F28FA6', bg: '#FDE4EA', icon: 'parents' },
    { id: 'jobs',      en: 'Job Town',          ru: 'Город профессий',    color: '#7CC36E', bg: '#E3F5DA', icon: 'firefighter' },
    { id: 'town',      en: 'City Streets',      ru: 'Улицы города',       color: '#8A9BE8', bg: '#E6EAFB', icon: 'library' },
    { id: 'sports',    en: 'Sports Stadium',    ru: 'Стадион',            color: '#EE7F6B', bg: '#FDE2DD', icon: 'football' },
    { id: 'days',      en: 'Days & Time',       ru: 'Дни и время',        color: '#6CC5D6', bg: '#DDF4F8', icon: 'monday' },
    { id: 'months',    en: 'Seasons Valley',    ru: 'Долина времён года', color: '#62B26A', bg: '#DFF2E0', icon: 'spring' },
    { id: 'adjectives',en: 'Opposite Hills',    ru: 'Холмы противоположностей', color: '#D9A35B', bg: '#F8EBD7', icon: 'big' },
    { id: 'verbs',     en: 'Daily Routine',     ru: 'Мой день',           color: '#F0915A', bg: '#FDE6D8', icon: 'getup' },
    { id: 'numbers',   en: 'Number Tower',      ru: 'Башня чисел',        color: '#9C8FE0', bg: '#ECE9FB', icon: 'hundred' },
    { id: 'nature',    en: 'Planet Earth',      ru: 'Планета Земля',      color: '#4FA3E0', bg: '#DCEEFB', icon: 'planet' },
    { id: 'phrases',   en: 'Talk Harbour',      ru: 'Гавань разговоров',  color: '#C98AD6', bg: '#F6E8FA', icon: 'dontunderstand' }
  ];

  // id|english|russian|level  (level 1 = easiest inside A1 … 5 = hardest)
  var RAW = {
    school: 'pen|pen|ручка|1;pencil_a1|pencil case|пенал|1;ruler|ruler|линейка|1;rubber|rubber|ластик|1;notebook|notebook|тетрадь|1;desk|desk|парта|1;board|board|доска|1;schoolbag|schoolbag|рюкзак для школы|1;classroom|classroom|класс|2;student|student|ученик|2;lesson|lesson|урок|2;homework|homework|домашнее задание|2;scissors|scissors|ножницы|2;glue|glue|клей|2;dictionary|dictionary|словарь|3;test|test|контрольная|3;question|question|вопрос|3;answer|answer|ответ|3;timetable|timetable|расписание|4;breaktime|break time|перемена|4',
    home: 'kitchen|kitchen|кухня|1;bedroom|bedroom|спальня|1;bathroom|bathroom|ванная|1;livingroom|living room|гостиная|1;garden|garden|сад|1;stairs|stairs|лестница|2;wall|wall|стена|2;floor|floor|пол|2;roof|roof|крыша|2;cupboard|cupboard|шкафчик|2;shelf|shelf|полка|2;sink|sink|раковина|3;shower|shower|душ|3;carpet|carpet|ковёр|3;curtains|curtains|шторы|3;wardrobe|wardrobe|шкаф для одежды|3;garage|garage|гараж|3;balcony|balcony|балкон|4;flat|flat|квартира|4;armchair|armchair|кресло|4',
    clothes: 'tshirt|T-shirt|футболка|1;shirt|shirt|рубашка|1;trousers|trousers|брюки|1;jeans|jeans|джинсы|1;skirt|skirt|юбка|1;dress|dress|платье|1;jacket|jacket|куртка|2;jumper|jumper|свитер|2;shorts|shorts|шорты|2;socks|socks|носки|2;shoes|shoes|туфли|2;trainers|trainers|кроссовки|2;cap|cap|кепка|3;belt|belt|ремень|3;pyjamas|pyjamas|пижама|3;uniform|uniform|школьная форма|3;raincoat|raincoat|плащ|4;sandals|sandals|сандалии|4;slippers|slippers|тапочки|4;tracksuit|tracksuit|спортивный костюм|4',
    food: 'breakfast|breakfast|завтрак|1;lunch|lunch|обед|1;dinner|dinner|ужин|1;meat|meat|мясо|1;salad|salad|салат|1;pasta|pasta|макароны|1;pizza_a1|burger|бургер|2;chips|chips|картофель фри|2;sausage|sausage|сосиска|2;yoghurt|yoghurt|йогурт|2;cereal|cereal|хлопья|2;butter|butter|сливочное масло|2;jam|jam|варенье|3;coffee|coffee|кофе|3;lemonade|lemonade|лимонад|3;vegetables|vegetables|овощи|3;sugar|sugar|сахар|3;salt|salt|соль|4;onion|onion|лук|4;pancakes|pancakes|блины|4',
    animals: 'zebra|zebra|зебра|1;kangaroo|kangaroo|кенгуру|1;crocodile|crocodile|крокодил|1;hippo|hippo|бегемот|1;parrot|parrot|попугай|1;wolf|wolf|волк|1;fox|fox|лиса|2;squirrel|squirrel|белка|2;hedgehog|hedgehog|ёжик|2;deer|deer|олень|2;goat|goat|коза|2;donkey|donkey|ослик|2;camel|camel|верблюд|3;polarbear|polar bear|белый медведь|3;panda|panda|панда|3;koala|koala|коала|3;eagle|eagle|орёл|3;bat|bat|летучая мышь|4;puppy|puppy|щенок|4;kitten|kitten|котёнок|4',
    people: 'parents|parents|родители|1;grandparents|grandparents|бабушка и дедушка|1;son|son|сын|1;daughter|daughter|дочь|1;uncle|uncle|дядя|1;aunt|aunt|тётя|1;cousin|cousin|двоюродный брат|2;twins|twins|близнецы|2;husband|husband|муж|2;wife|wife|жена|2;children|children|дети|2;bestfriend|best friend|лучший друг|2;neighbour|neighbour|сосед|3;pet|pet|домашний питомец|3;name|name|имя|3;surname|surname|фамилия|3;age|age|возраст|3;address|address|адрес|4;phonenumber|phone number|номер телефона|4;email|email|электронная почта|4',
    jobs: 'nurse|nurse|медсестра|1;dentist|dentist|стоматолог|1;pilot|pilot|пилот|1;driver|driver|водитель|1;firefighter|firefighter|пожарный|1;policeofficer|police officer|полицейский|1;singer|singer|певец|2;artist|artist|художник|2;vet|vet|ветеринар|2;waiter|waiter|официант|2;builder|builder|строитель|2;chef|chef|шеф-повар|2;scientist|scientist|учёный|3;footballer|footballer|футболист|3;photographer|photographer|фотограф|3;writer|writer|писатель|3;actor|actor|актёр|3;shopassistant|shop assistant|продавец|4;engineer|engineer|инженер|4;mechanic|mechanic|механик|4',
    town: 'school_a1|school|школа|1;hospital|hospital|больница|1;park|park|парк|1;shop|shop|магазин|1;supermarket|supermarket|супермаркет|1;library|library|библиотека|1;cinema|cinema|кинотеатр|2;museum|museum|музей|2;zoo|zoo|зоопарк|2;restaurant|restaurant|ресторан|2;cafe|café|кафе|2;bank|bank|банк|2;postoffice|post office|почта|3;station|station|вокзал|3;airport|airport|аэропорт|3;street|street|улица|3;bridge|bridge|мост|3;playground|playground|детская площадка|4;swimmingpool|swimming pool|бассейн|4;hotel|hotel|гостиница|4',
    sports: 'football|football|футбол|1;basketball|basketball|баскетбол|1;tennis|tennis|теннис|1;volleyball|volleyball|волейбол|1;swimming|swimming|плавание|1;skating|skating|катание на коньках|1;skiing|skiing|катание на лыжах|2;cycling|cycling|велоспорт|2;chess|chess|шахматы|2;karate|karate|карате|2;gymnastics|gymnastics|гимнастика|2;music|music|музыка|2;painting|painting|рисование красками|3;computergames|computer games|компьютерные игры|3;fishing|fishing|рыбалка|3;camping|camping|поход с палатками|3;horseriding|horse riding|верховая езда|3;team|team|команда|4;match|match|матч|4;winner|winner|победитель|4',
    days: 'monday|Monday|понедельник|1;tuesday|Tuesday|вторник|1;wednesday|Wednesday|среда|1;thursday|Thursday|четверг|1;friday|Friday|пятница|1;saturday|Saturday|суббота|1;sunday|Sunday|воскресенье|1;morning|morning|утро|2;afternoon|afternoon|день (после обеда)|2;evening|evening|вечер|2;night|night|ночь|2;today|today|сегодня|2;tomorrow|tomorrow|завтра|3;yesterday|yesterday|вчера|3;week|week|неделя|3;month|month|месяц|3;year|year|год|3;weekend|weekend|выходные|4;birthday|birthday|день рождения|4;hour|hour|час|4',
    months: 'spring|spring|весна|1;summer|summer|лето|1;autumn|autumn|осень|1;winter|winter|зима|1;january|January|январь|2;february|February|февраль|2;march|March|март|2;april|April|апрель|2;may|May|май|2;june|June|июнь|2;july|July|июль|3;august|August|август|3;september|September|сентябрь|3;october|October|октябрь|3;november|November|ноябрь|3;december|December|декабрь|3;season|season|время года|4;holiday|holiday|каникулы|4;calendar|calendar|календарь|4;date|date|дата|4',
    adjectives: 'big|big|большой|1;small|small|маленький|1;tall|tall|высокий|1;short|short|низкий / короткий|1;long|long|длинный|1;fast|fast|быстрый|1;slow|slow|медленный|2;young|young|молодой|2;old|old|старый|2;new|new|новый|2;happy_a1|happy|счастливый|2;sad|sad|грустный|2;tired|tired|уставший|3;angry|angry|сердитый|3;clean|clean|чистый|3;dirty|dirty|грязный|3;easy|easy|лёгкий|3;difficult|difficult|трудный|4;strong|strong|сильный|4;beautiful|beautiful|красивый|4',
    verbs: 'getup|get up|вставать|1;wash|wash|мыться|1;brushteeth|brush teeth|чистить зубы|1;getdressed|get dressed|одеваться|1;havebreakfast|have breakfast|завтракать|1;gotoschool|go to school|идти в школу|1;study|study|учиться|2;listen|listen|слушать|2;speak|speak|говорить|2;watchtv|watch TV|смотреть телевизор|2;cook_a1|cook|готовить|2;cleanroom|clean the room|убирать комнату|2;open|open|открывать|3;close|close|закрывать|3;help|help|помогать|3;buy|buy|покупать|3;ride|ride a bike|кататься на велосипеде|3;gotobed|go to bed|ложиться спать|4;dohomework|do homework|делать уроки|4;playfootball|play football|играть в футбол|4',
    numbers: 'twentyone|twenty-one|двадцать один|1;thirty|thirty|тридцать|1;forty|forty|сорок|1;fifty|fifty|пятьдесят|1;sixty|sixty|шестьдесят|2;seventy|seventy|семьдесят|2;eighty|eighty|восемьдесят|2;ninety|ninety|девяносто|2;hundred|one hundred|сто|2;first|first|первый|3;second|second|второй|3;third|third|третий|3;fourth|fourth|четвёртый|3;fifth|fifth|пятый|3;sixth|sixth|шестой|4;seventh|seventh|седьмой|4;eighth|eighth|восьмой|4;ninth|ninth|девятый|4;tenth|tenth|десятый|4;thousand|one thousand|тысяча|4',
    nature: 'country|country|страна|1;city|city|город|1;village|village|деревня|1;forest|forest|лес|1;lake|lake|озеро|1;hill|hill|холм|1;desert|desert|пустыня|2;field|field|поле|2;farm|farm|ферма|2;jungle|jungle|джунгли|2;cave|cave|пещера|2;waterfall|waterfall|водопад|2;planet|planet|планета|3;earth|Earth|Земля|3;sunny|sunny|солнечно|3;rainy|rainy|дождливо|3;windy|windy|ветрено|3;cloudy|cloudy|облачно|4;snowy|snowy|снежно|4;foggy|foggy|туманно|4',
    phrases: 'dontunderstand|I don\'t understand.|Я не понимаю.|1;canyouhelp|Can you help me, please?|Помогите мне, пожалуйста.|1;repeat|Can you repeat, please?|Повторите, пожалуйста.|1;howoldareyou|How old are you?|Сколько тебе лет?|1;imten|I\'m ten years old.|Мне десять лет.|1;wheredoyoulive|Where do you live?|Где ты живёшь?|2;ilivein|I live in Tashkent.|Я живу в Ташкенте.|2;whattime|What time is it?|Который час?|2;itsthreeoclock|It\'s three o\'clock.|Сейчас три часа.|2;howmuch|How much is it?|Сколько это стоит?|2;whatsweather|What\'s the weather like?|Какая погода?|3;itssunny|It\'s sunny today.|Сегодня солнечно.|3;whatdoyoulike|What do you like?|Что тебе нравится?|3;ilikefootball|I like playing football.|Я люблю играть в футбол.|3;seeyoutomorrow|See you tomorrow!|До завтра!|3;haveaniceday|Have a nice day!|Хорошего дня!|4;excuseme|Excuse me!|Извините!|4;sorry|I\'m sorry.|Простите.|4;nicetomeetyou|Nice to meet you!|Приятно познакомиться!|4;welldone|Well done!|Молодец!|4'
  };
  var WORDS = [];
  var BY_ID = {};
  var ISLAND_WORDS = {};
  var i, j, parts, w;
  for (i = 0; i < ISLANDS.length; i++) {
    var isl = ISLANDS[i];
    ISLAND_WORDS[isl.id] = [];
    parts = RAW[isl.id].split(';');
    for (j = 0; j < parts.length; j++) {
      var f = parts[j].split('|');
      w = {
        id: f[0], en: f[1], ru: f[2], level: parseInt(f[3], 10),
        island: isl.id, category: isl.id,
        phrase: isl.id === 'phrases',
        art: f[0],          // key in LEA_ART
        audio: 'assets/audio/en/' + f[0] + '.mp3',
        custom: false
      };
      WORDS.push(w);
      BY_ID[w.id] = w;
      ISLAND_WORDS[isl.id].push(w.id);
    }
  }

  // ---- Island order: one island per day, easiest words first --------------------
  var ISLAND_ORDER = ['school', 'home', 'clothes', 'food', 'animals', 'people', 'jobs', 'town',
    'sports', 'days', 'months', 'adjectives', 'verbs', 'numbers', 'nature', 'phrases'];
  var BATCH = 10; // new words per lesson = stars per lesson
  function islandSorted(iid) {
    return ISLAND_WORDS[iid].slice().sort(function (a, b) {
      return BY_ID[a].level - BY_ID[b].level || ISLAND_WORDS[iid].indexOf(a) - ISLAND_WORDS[iid].indexOf(b);
    });
  }
  // LEARN_ORDER: island by island, easiest first (used for parent overview and fallbacks)
  var LEARN_ORDER = [];
  for (i = 0; i < ISLAND_ORDER.length; i++) LEARN_ORDER = LEARN_ORDER.concat(islandSorted(ISLAND_ORDER[i]));

  // ---- 30-day starter plan ---------------------------------------------------------
  // Days 1-16: a new island each day (its 10 easiest words). Days 17-30: second halves of
  // the islands. Every lesson starts with a check of old words; extra 10 words on the same
  // day unlock only after a 100% check. The app adapts: the plan is a guide, not a race.
  var GAME_ROT = [['listen', 'memory'], ['whatisit', 'puzzle'], ['tap', 'disappear'], ['animal', 'sort'], ['world', 'adventure']];
  var PLAN = [], seenBefore = [];
  for (i = 0; i < 30; i++) {
    var half = i < 16 ? 0 : 1, iid = ISLAND_ORDER[half ? i - 16 : i];
    var words = islandSorted(iid).slice(half * BATCH, half * BATCH + BATCH);
    PLAN.push({
      day: i + 1, island: iid, newWords: words,
      review: seenBefore.slice(-BATCH),           // previous lesson's words are checked first
      games: GAME_ROT[i % GAME_ROT.length],
      goal: (half ? 'Ещё 10 слов: ' : 'Новый остров: ') + ISLANDS.filter(function (x) { return x.id === iid; })[0].en + ' — 10 новых слов, 10 звёзд',
      reward: i === 29 ? 'golden_trophy' : null
    });
    seenBefore = seenBefore.concat(words);
  }
  var PLAN_GAMES = GAME_ROT;

  // ---- Stickers -------------------------------------------------------------
  // type: what is counted; n: threshold. why: shown/spoken to the child.
  var STICKERS = [
    { id: 'happy_tiger',   en: 'Happy Lulu',   type: 'sessions', n: 1,  why: 'за первое занятие' },
    { id: 'little_apple',  en: 'Little Apple',  type: 'words',    n: 1,  why: 'за первое выученное слово' },
    { id: 'happy_banana',  en: 'Happy Banana',  type: 'sessions', n: 3,  why: 'за три занятия' },
    { id: 'super_cat',     en: 'Super Cat',     type: 'words',    n: 5,  why: 'за пять новых слов' },
    { id: 'butterfly',     en: 'Butterfly',     type: 'games',    n: 1,  why: 'за первую игру' },
    { id: 'sunny',         en: 'Sunny Day',     type: 'streak',   n: 3,  why: 'за три дня подряд' },
    { id: 'rainbow',       en: 'Rainbow',       type: 'words',    n: 10, why: 'за десять слов' },
    { id: 'dinosaur',      en: 'Dinosaur',      type: 'sessions', n: 7,  why: 'за семь занятий' },
    { id: 'little_star',   en: 'Little Star',   type: 'stars',    n: 50, why: 'за пятьдесят звёзд' },
    { id: 'teddy_bear',    en: 'Teddy Bear',    type: 'games',    n: 5,  why: 'за пять игр' },
    { id: 'explorer',      en: 'Explorer',      type: 'islands',  n: 3,  why: 'за три открытых острова' },
    { id: 'gold_medal',    en: 'Gold Medal',    type: 'mastered', n: 1,  why: 'за первое освоенное слово' },
    { id: 'rocket',        en: 'Rocket',        type: 'words',    n: 20, why: 'за двадцать слов' },
    { id: 'treasure_chest',en: 'Treasure',      type: 'adventure',n: 1,  why: 'за первое приключение' },
    { id: 'memory_owl',    en: 'Memory Owl',    type: 'memory',   n: 3,  why: 'за три игры «Найди пару»' },
    { id: 'super_week',    en: 'Super Week',    type: 'streak',   n: 7,  why: 'за неделю без пропусков' },
    { id: 'ocean_friend',  en: 'Ocean Friend',  type: 'island:ocean', n: 1, why: 'за открытие Мира океана' },
    { id: 'big_moon',      en: 'Big Moon',      type: 'stars',    n: 150,why: 'за сто пятьдесят звёзд' },
    { id: 'super_brain',   en: 'Super Brain',   type: 'mastered', n: 10, why: 'за десять освоенных слов' },
    { id: 'magic_crown',   en: 'Magic Crown',   type: 'words',    n: 50, why: 'за пятьдесят слов' },
    { id: 'island_master', en: 'Island Master', type: 'completeIsland', n: 1, why: 'за целый пройденный остров' },
    { id: 'golden_trophy', en: 'Golden Trophy', type: 'sessions', n: 30, why: 'за тридцать занятий' },
    { id: 'unicorn',       en: 'Unicorn',       type: 'words',    n: 100,why: 'за сто слов' },
    { id: 'world_star',    en: 'World Star',    type: 'words',    n: 300,why: 'за все слова приключения' }
  ];

  var GAMES = [
    { id: 'listen',    en: 'Listen and Find',     ru: 'Послушай и найди',    icon: 'ear',       color: '#5FB7E8' },
    { id: 'disappear', en: 'What Disappeared?',   ru: 'Что пропало?',        icon: 'box',       color: '#B48CE0' },
    { id: 'memory',    en: 'Memory Match',        ru: 'Найди пару',          icon: 'owl',       color: '#F28FA6' },
    { id: 'animal',    en: 'Find the Animal',     ru: 'Найди зверька',       icon: 'lion',      color: '#F6A04D' },
    { id: 'tap',       en: 'Listen and Tap',      ru: 'Лопни шарик',         icon: 'balloon',   color: '#EE7F6B' },
    { id: 'puzzle',    en: 'Picture Puzzle',      ru: 'Собери картинку',     icon: 'puzzle',    color: '#7CC36E' },
    { id: 'sort',      en: 'Sort the Things',     ru: 'Разложи по домикам',  icon: 'toybox',    color: '#F3C64B' },
    { id: 'whatisit',  en: 'What Is It?',         ru: 'Что это?',            icon: 'bell',      color: '#8A9BE8' },
    { id: 'world',     en: 'Find It in the World',ru: 'Найди на острове',    icon: 'map',       color: '#6CC5D6' },
    { id: 'adventure', en: 'Little Adventure',    ru: 'Маленькое приключение',icon: 'treasure', color: '#D9A35B' }
  ];

  var PRAISE = ['Fantastic!', 'Great job!', 'Well done!', "You're amazing!", "That's right!", 'Brilliant!', 'Super!', 'Excellent!', 'Lovely!', 'Wonderful!'];
  var PRAISE_RU = ['Молодец', 'Умница', 'Отлично', 'Здорово', 'Супер', 'Ура', 'Прекрасно', 'Великолепно'];

  return {
    ISLANDS: ISLANDS, WORDS: WORDS, BY_ID: BY_ID, ISLAND_WORDS: ISLAND_WORDS,
    PLAN: PLAN, LEARN_ORDER: LEARN_ORDER, ISLAND_ORDER: ISLAND_ORDER, BATCH: BATCH, islandSorted: islandSorted, STICKERS: STICKERS, GAMES: GAMES,
    PRAISE: PRAISE, PRAISE_RU: PRAISE_RU
  };
})();
