/* LITTLE ENGLISH A1 — "Grammar Land" content: 4 sections.
   window.LEA_GRAMMAR_DATA = { sections:[...], audio:[{id,text,who}] }
   Picture spec (pic): { id: wordId, n: count (default 1), size: 'big'|'small', far: true, rel: 'in'|'on'|'under'|'next to', ref: wordId }
   Every English text that is spoken has an audio id; texts are FINAL (audio is recorded from grammar-audio.json). */
window.LEA_GRAMMAR_DATA = (function () {
  'use strict';
  var audio = [];
  var seen = {};
  function A(id, text, who) {
    if (seen[id]) throw new Error('duplicate audio id ' + id);
    seen[id] = 1;
    audio.push({ id: id, text: text, who: who || 'narrator' });
    return id;
  }
  function fill(q, a) { return q.replace('___', a); }

  /* ---------------- 1. BRIDGE: «Соедини слова» ---------------- */
  function bridgeUnit(id, en, ru, items) {
    return { id: id, en: en, ru: ru, items: items.map(function (it, i) {
      return { text: it[0], pic: it[1], audio: A(id + '_' + (i + 1), it[0].charAt(0).toUpperCase() + it[0].slice(1) + '.') };
    }) };
  }
  var bridge = {
    id: 'bridge', en: 'Word Bridge', ru: 'Соедини слова', icon: 'bridge', color: '#5FB7E8',
    hint: 'Соедини слова с картинкой',
    units: [
      bridgeUnit('br_num', 'Numbers + things', 'Число + предмет', [
        ['one cat', { id: 'cat', n: 1 }], ['two dogs', { id: 'dog', n: 2 }], ['three apples', { id: 'apple', n: 3 }],
        ['four balls', { id: 'ball', n: 4 }], ['five birds', { id: 'bird', n: 5 }], ['two mice', { id: 'mouse', n: 2 }],
        ['three fish', { id: 'fish', n: 3 }], ['two sheep', { id: 'sheep', n: 2 }], ['four cars', { id: 'car', n: 4 }],
        ['three books', { id: 'book', n: 3 }]
      ]),
      bridgeUnit('br_adj', 'Describing words', 'Какой? Прилагательное + предмет', [
        ['a big dog', { id: 'dog', size: 'big' }], ['a small dog', { id: 'dog', size: 'small' }], ['a tall giraffe', { id: 'giraffe' }],
        ['a long snake', { id: 'snake' }], ['an old man', { id: 'grandad' }], ['a big ball', { id: 'ball', size: 'big' }],
        ['a small ball', { id: 'ball', size: 'small' }], ['a happy child', { id: 'laugh' }], ['a sad child', { id: 'cry' }],
        ['a fast car', { id: 'car' }]
      ]),
      bridgeUnit('br_col', 'Colours', 'Цвет + предмет', [
        ['a red apple', { id: 'apple' }], ['a yellow banana', { id: 'banana' }], ['a green frog', { id: 'frog' }],
        ['an orange carrot', { id: 'carrot' }], ['a white sheep', { id: 'sheep' }], ['a pink pig', { id: 'pig' }],
        ['a brown bear', { id: 'bear' }], ['a blue whale', { id: 'whale' }], ['purple grapes', { id: 'grapes' }],
        ['a grey elephant', { id: 'elephant' }]
      ]),
      bridgeUnit('br_verb', 'Action + thing', 'Действие + предмет', [
        ['play football', { id: 'football' }], ['ride a bike', { id: 'bike' }], ['watch TV', { id: 'tv' }],
        ['read a book', { id: 'book' }], ['drink milk', { id: 'milk' }], ['eat an apple', { id: 'apple' }],
        ['brush your teeth', { id: 'brushteeth' }], ['play chess', { id: 'chess' }], ['fly a kite', { id: 'kite' }],
        ['do homework', { id: 'homework' }]
      ])
    ]
  };

  /* ---------------- 2. SENTENCES: «Собери предложение» ---------------- */
  function sentUnit(id, en, ru, list) {
    return { id: id, en: en, ru: ru, items: list.map(function (it, i) {
      return { text: it[0], pic: { id: it[1] }, ru: it[2], audio: A(id + '_' + (i + 1), it[0]) };
    }) };
  }
  var sentences = {
    id: 'sentences', en: 'Sentence Builder', ru: 'Собери предложение', icon: 'sentence', color: '#7CC36E',
    hint: 'Нажимай на слова по порядку',
    units: [
      sentUnit('s1', 'Short sentences', 'Короткие предложения', [
        ['I like apples.', 'apple', 'Я люблю яблоки.'], ['It is a cat.', 'cat', 'Это кошка.'], ['She is happy.', 'laugh', 'Она счастлива.'],
        ['I can swim.', 'swim', 'Я умею плавать.'], ['We play football.', 'football', 'Мы играем в футбол.'], ['The sun is hot.', 'sun', 'Солнце горячее.'],
        ['Dogs can run.', 'run', 'Собаки умеют бегать.'], ['This is my bag.', 'bag', 'Это моя сумка.'], ['I love my mum.', 'mum', 'Я люблю мою маму.'],
        ['He plays tennis.', 'tennis', 'Он играет в теннис.']
      ]),
      sentUnit('s2', 'Four or five words', 'Четыре-пять слов', [
        ['My sister is tall.', 'sister', 'Моя сестра высокая.'], ['I have got a pet.', 'pet', 'У меня есть питомец.'],
        ['The bus is red.', 'bus', 'Автобус красный.'], ['It is cold today.', 'cold', 'Сегодня холодно.'],
        ['I go to school.', 'gotoschool', 'Я хожу в школу.'], ['She has got long hair.', 'hair', 'У неё длинные волосы.'],
        ['They are my friends.', 'friend', 'Они мои друзья.'], ['Can you help me?', 'canyouhelp', 'Ты можешь мне помочь?'],
        ["I don't like milk.", 'milk', 'Я не люблю молоко.'], ['Birds can fly.', 'bird', 'Птицы умеют летать.']
      ]),
      sentUnit('s3', 'Longer sentences', 'Предложения подлиннее', [
        ['The cat is under the table.', 'cat', 'Кошка под столом.'], ['My dad is a doctor.', 'doctor', 'Мой папа врач.'],
        ['There are three apples.', 'apple', 'Там три яблока.'], ["I get up at seven o'clock.", 'getup', 'Я встаю в семь часов.'],
        ['We have lunch at school.', 'lunch', 'Мы обедаем в школе.'], ['My favourite colour is blue.', 'blue', 'Мой любимый цвет синий.'],
        ['She plays the guitar very well.', 'guitar', 'Она очень хорошо играет на гитаре.'], ['There is a park near my house.', 'park', 'Рядом с моим домом есть парк.'],
        ['Lulu can jump very high.', 'jump', 'Лулу умеет прыгать очень высоко.'], ['What is your name?', 'name', 'Как тебя зовут?']
      ]),
      sentUnit('s4', 'Big sentences', 'Большие предложения', [
        ['I brush my teeth every morning.', 'brushteeth', 'Я чищу зубы каждое утро.'], ['My brother has got a new bike.', 'bike', 'У моего брата новый велосипед.'],
        ['We go to the zoo on Sunday.', 'zoo', 'В воскресенье мы идём в зоопарк.'], ['It is sunny and warm today.', 'sunny', 'Сегодня солнечно и тепло.'],
        ['The library is next to the school.', 'library', 'Библиотека рядом со школой.'], ['I do my homework in the evening.', 'dohomework', 'Я делаю уроки вечером.'],
        ['My grandparents live in a small village.', 'village', 'Мои бабушка и дедушка живут в маленькой деревне.'],
        ['Can you play chess with me?', 'chess', 'Ты можешь сыграть со мной в шахматы?'],
        ['In winter we go skiing in the mountains.', 'skiing', 'Зимой мы катаемся на лыжах в горах.'],
        ['Tom is my best friend at school.', 'bestfriend', 'Том — мой лучший друг в школе.']
      ])
    ]
  };

  /* ---------------- 3. GRAMMAR A1 ---------------- */
  // exercise helpers: gap, tf (true/false listening), pick (listen, choose picture)
  var gU; // current unit id
  var gN = 0;
  function gap(q, opts, a, pic) { gN++; return { t: 'gap', q: q, opts: opts, a: a, pic: pic, audio: A(gU + '_q' + gN, fill(q, a)) }; }
  function tf(text, pic, truth) { gN++; return { t: 'tf', text: text, pic: pic, a: truth, audio: A(gU + '_q' + gN, text) }; }
  function pick(text, pics, ans) { gN++; return { t: 'pick', text: text, pics: pics, a: ans, audio: A(gU + '_q' + gN, text) }; }
  function unit(id, en, ru, explain, examples, makeEx) {
    gU = id; gN = 0;
    var ex = examples.map(function (e, i) { return { en: e[0], ru: e[1], hl: e[2], audio: A(id + '_e' + (i + 1), e[0]) }; });
    return { id: id, en: en, ru: ru, explain: explain, examples: ex, exercises: makeEx() };
  }
  var grammar = {
    id: 'grammar', en: 'Grammar A1', ru: 'Грамматика A1', icon: 'grammar', color: '#9C8FE0',
    hint: 'Прочитай правило и выполни задания',
    units: [
      unit('g_tobe', 'to be: am / is / are', 'Глагол to be', [
        'Глагол to be значит «быть, являться». По-русски мы его пропускаем («Я ученик»), а в английском он нужен всегда: «I am a student».',
        'I → am.  He / she / it → is.  We / you / they → are.'
      ], [['I am ten.', 'Мне десять лет.', 'am'], ['She is my sister.', 'Она моя сестра.', 'is'], ['They are happy.', 'Они счастливы.', 'are']], function () {
        return [
          gap('I ___ a student.', ['am', 'is', 'are'], 'am', { id: 'student' }),
          gap('Lulu ___ a bunny.', ['am', 'is', 'are'], 'is', { id: 'rabbit' }),
          gap('We ___ friends.', ['am', 'is', 'are'], 'are', { id: 'friend' }),
          gap('The cat ___ black.', ['am', 'is', 'are'], 'is', { id: 'cat' }),
          gap('You ___ my best friend.', ['am', 'is', 'are'], 'are', { id: 'bestfriend' }),
          gap('It ___ cold today.', ['am', 'is', 'are'], 'is', { id: 'cold' }),
          tf('It is a dog.', { id: 'dog' }, true),
          tf('They are elephants.', { id: 'giraffe', n: 2 }, false)
        ];
      }),
      unit('g_have', 'have got / has got', 'У меня есть: have got', [
        'Have got значит «у меня есть». I / you / we / they → have got. He / she / it → has got.',
        'Коротко можно сказать: I\'ve got, she\'s got. «У меня нет» — I haven\'t got.'
      ], [['I have got a dog.', 'У меня есть собака.', 'have got'], ['She has got a red bike.', 'У неё есть красный велосипед.', 'has got'], ['They have got two cats.', 'У них есть две кошки.', 'have got']], function () {
        return [
          gap('I ___ got a pet.', ['have', 'has'], 'have', { id: 'pet' }),
          gap('My brother ___ got a new ball.', ['have', 'has'], 'has', { id: 'ball' }),
          gap('We ___ got a big house.', ['have', 'has'], 'have', { id: 'house' }),
          gap('Tom ___ got a guitar.', ['have', 'has'], 'has', { id: 'guitar' }),
          gap('The giraffe ___ got a long neck.', ['have', 'has'], 'has', { id: 'giraffe' }),
          gap('You ___ got a nice T-shirt.', ['have', 'has'], 'have', { id: 'tshirt' }),
          pick('She has got two cats.', [{ id: 'cat', n: 2 }, { id: 'cat', n: 3 }, { id: 'dog', n: 2 }], 0),
          tf('He has got a kite.', { id: 'kite' }, true)
        ];
      }),
      unit('g_can', 'can / can\'t', 'Умею: can / can\'t', [
        'Can значит «умею, могу». После can глагол не меняется: I can swim, she can swim (без -s!).',
        'Can\'t (cannot) — «не умею, не могу»: Fish can\'t walk.'
      ], [['I can swim.', 'Я умею плавать.', 'can'], ['Birds can fly.', 'Птицы умеют летать.', 'can'], ["Fish can't walk.", 'Рыбы не умеют ходить.', "can't"]], function () {
        return [
          gap('A bird ___ fly.', ['can', "can't"], 'can', { id: 'bird' }),
          gap('A fish ___ climb trees.', ['can', "can't"], "can't", { id: 'fish' }),
          gap('A monkey ___ climb.', ['can', "can't"], 'can', { id: 'monkey' }),
          gap('A snake ___ run.', ['can', "can't"], "can't", { id: 'snake' }),
          gap('A kangaroo ___ jump.', ['can', "can't"], 'can', { id: 'kangaroo' }),
          gap('A baby ___ drive a car.', ['can', "can't"], "can't", { id: 'baby' }),
          tf('A penguin can fly.', { id: 'penguin' }, false),
          pick('She can ride a bike.', [{ id: 'ride' }, { id: 'swim' }, { id: 'read' }], 0)
        ];
      }),
      unit('g_present', 'Present Simple', 'Что мы делаем обычно', [
        'Present Simple — это то, что мы делаем обычно, каждый день: I play football.',
        'С he / she / it добавляем -s: I play → she plays. После ch, sh, o → -es: he watches, she goes.'
      ], [['I play football every day.', 'Я играю в футбол каждый день.', 'play'], ['She plays tennis.', 'Она играет в теннис.', 'plays'], ['He watches TV in the evening.', 'Вечером он смотрит телевизор.', 'watches']], function () {
        return [
          gap('I ___ to school every day.', ['go', 'goes'], 'go', { id: 'gotoschool' }),
          gap('My sister ___ tennis.', ['play', 'plays'], 'plays', { id: 'tennis' }),
          gap('We ___ breakfast at seven.', ['have', 'has'], 'have', { id: 'breakfast' }),
          gap('Tom ___ his teeth every morning.', ['brush', 'brushes'], 'brushes', { id: 'brushteeth' }),
          gap('They ___ in a big city.', ['live', 'lives'], 'live', { id: 'city' }),
          gap('The cat ___ milk.', ['drink', 'drinks'], 'drinks', { id: 'milk' }),
          gap('Dad ___ dinner in the evening.', ['cook', 'cooks'], 'cooks', { id: 'cook_a1' }),
          tf('She reads a book every evening.', { id: 'read' }, true)
        ];
      }),
      unit('g_this', 'this / that / these / those', 'Это и то', [
        'This — «это» (рядом, один предмет). These — «эти» (рядом, много).',
        'That — «то» (далеко, один). Those — «те» (далеко, много).'
      ], [['This is my pen.', 'Это моя ручка.', 'This'], ['These are my books.', 'Это мои книги.', 'These'], ['That is a big bus.', 'Вон там большой автобус.', 'That']], function () {
        return [
          gap('___ is my pen.', ['This', 'These'], 'This', { id: 'pen' }),
          gap('___ are my shoes.', ['This', 'These'], 'These', { id: 'shoes' }),
          gap('___ is a plane.', ['That', 'Those'], 'That', { id: 'plane', far: true }),
          gap('___ are birds.', ['That', 'Those'], 'Those', { id: 'bird', n: 3, far: true }),
          gap('___ is my school.', ['This', 'That'], 'That', { id: 'school_a1', far: true }),
          gap('___ apples are red.', ['This', 'These'], 'These', { id: 'apple', n: 3 }),
          gap('___ is a nice T-shirt.', ['This', 'Those'], 'This', { id: 'tshirt' }),
          gap('___ hills are green.', ['That', 'Those'], 'Those', { id: 'hill', n: 2, far: true })
        ];
      }),
      unit('g_plural', 'Plurals', 'Много предметов', [
        'Если предметов много, добавляем -s: cat → cats. После s, x, ch, sh добавляем -es: box → boxes.',
        'Запомни исключения: child → children, mouse → mice, man → men, foot → feet, sheep → sheep, fish → fish.'
      ], [['one cat, two cats', 'одна кошка, две кошки', 'cats'], ['one box, three boxes', 'одна коробка, три коробки', 'boxes'], ['one child, five children', 'один ребёнок, пять детей', 'children']], function () {
        return [
          gap('two ___', ['dogs', 'doges'], 'dogs', { id: 'dog', n: 2 }),
          gap('three ___', ['boxs', 'boxes'], 'boxes', { id: 'box', n: 3 }),
          gap('two ___', ['childs', 'children'], 'children', { id: 'children' }),
          gap('two ___', ['mouses', 'mice'], 'mice', { id: 'mouse', n: 2 }),
          gap('four ___', ['sheep', 'sheeps'], 'sheep', { id: 'sheep', n: 4 }),
          gap('two ___', ['buses', 'buss'], 'buses', { id: 'bus', n: 2 }),
          gap('two ___', ['foots', 'feet'], 'feet', { id: 'foot', n: 2 }),
          gap('five ___', ['apples', 'appleses'], 'apples', { id: 'apple', n: 5 })
        ];
      }),
      unit('g_prep', 'in / on / under / next to', 'Где? Предлоги места', [
        'in — внутри (в), on — сверху (на), under — под, next to — рядом с.',
        'The cat is in the box. — Кошка в коробке.'
      ], [['The cat is in the box.', 'Кошка в коробке.', 'in'], ['The ball is on the table.', 'Мяч на столе.', 'on'], ['The dog is under the bed.', 'Собака под кроватью.', 'under']], function () {
        return [
          gap('The cat is ___ the box.', ['in', 'on', 'under'], 'in', { id: 'cat', rel: 'in', ref: 'box' }),
          gap('The ball is ___ the table.', ['in', 'on', 'under'], 'on', { id: 'ball', rel: 'on', ref: 'table' }),
          gap('The dog is ___ the bed.', ['in', 'on', 'under'], 'under', { id: 'dog', rel: 'under', ref: 'bed' }),
          gap('The bag is ___ the chair.', ['in', 'next to', 'under'], 'next to', { id: 'bag', rel: 'next to', ref: 'chair' }),
          gap('The book is ___ the desk.', ['on', 'in', 'under'], 'on', { id: 'book', rel: 'on', ref: 'desk' }),
          gap('The mouse is ___ the sofa.', ['on', 'next to', 'under'], 'under', { id: 'mouse', rel: 'under', ref: 'sofa' }),
          pick('The cat is on the sofa.', [{ id: 'cat', rel: 'on', ref: 'sofa' }, { id: 'cat', rel: 'under', ref: 'sofa' }, { id: 'cat', rel: 'next to', ref: 'sofa' }], 0),
          tf('The apple is in the bag.', { id: 'apple', rel: 'next to', ref: 'bag' }, false)
        ];
      }),
      unit('g_there', 'there is / there are', 'Там есть: there is / are', [
        'There is — «есть, находится» про один предмет. There are — про много предметов.',
        'There is a cat. — Там кошка. There are two cats. — Там две кошки.'
      ], [['There is a book on the desk.', 'На парте лежит книга.', 'There is'], ['There are three apples.', 'Там три яблока.', 'There are'], ['There is a park in my town.', 'В моём городе есть парк.', 'There is']], function () {
        return [
          gap('There ___ a cat.', ['is', 'are'], 'is', { id: 'cat' }),
          gap('There ___ two dogs.', ['is', 'are'], 'are', { id: 'dog', n: 2 }),
          gap('There ___ five pens.', ['is', 'are'], 'are', { id: 'pen', n: 5 }),
          gap('There ___ a big tree.', ['is', 'are'], 'is', { id: 'tree', size: 'big' }),
          gap('There ___ a hospital in my town.', ['is', 'are'], 'is', { id: 'hospital' }),
          gap('There ___ four chairs in the kitchen.', ['is', 'are'], 'are', { id: 'chair', n: 4 }),
          pick('There are three birds.', [{ id: 'bird', n: 3 }, { id: 'bird', n: 1 }, { id: 'bird', n: 2 }], 0),
          tf('There is one apple.', { id: 'apple', n: 2 }, false)
        ];
      }),
      unit('g_poss', 'my / your / his / her', 'Чей? my, your, his, her', [
        'my — мой, your — твой, his — его (у мальчика или мужчины), her — её (у девочки или женщины).',
        'Tom has got a dog. His dog is big. Anna has got a bike. Her bike is red.'
      ], [['This is my bag.', 'Это моя сумка.', 'my'], ['Tom has got a dog. His dog is big.', 'У Тома есть собака. Его собака большая.', 'His'], ['Anna has got a bike. Her bike is red.', 'У Анны есть велосипед. Её велосипед красный.', 'Her']], function () {
        return [
          gap('Tom has got a cat. ___ cat is black.', ['His', 'Her'], 'His', { id: 'cat' }),
          gap('Anna has got a dog. ___ dog is small.', ['His', 'Her'], 'Her', { id: 'dog', size: 'small' }),
          gap('I have got a ball. This is ___ ball.', ['my', 'your'], 'my', { id: 'ball' }),
          gap('Is this ___ pen, Lulu?', ['your', 'his'], 'your', { id: 'pen' }),
          gap('My dad has got a car. ___ car is blue.', ['His', 'Her'], 'His', { id: 'car' }),
          gap('Mum has got a bag. ___ bag is new.', ['His', 'Her'], 'Her', { id: 'bag' }),
          gap('This is ___ schoolbag. I love it!', ['my', 'his'], 'my', { id: 'schoolbag' }),
          gap('My sister has got a dress. ___ dress is pink.', ['His', 'Her'], 'Her', { id: 'dress' })
        ];
      }),
      unit('g_quest', 'What? Where? Who? How many?', 'Вопросы', [
        'What — что? Where — где? Who — кто? How many — сколько (если можно посчитать)?',
        'What is it? Where is the cat? Who is she? How many apples are there?'
      ], [['What is it?', 'Что это?', 'What'], ['Where is my bag?', 'Где моя сумка?', 'Where'], ['How many cats are there?', 'Сколько там кошек?', 'How many']], function () {
        return [
          gap('___ is your name?', ['What', 'Where', 'Who'], 'What', { id: 'name' }),
          gap('___ do you live?', ['Where', 'Who', 'What'], 'Where', { id: 'house' }),
          gap('___ is she? She is my sister.', ['Who', 'What', 'Where'], 'Who', { id: 'sister' }),
          gap('___ apples are there? Three.', ['How many', 'What', 'Who'], 'How many', { id: 'apple', n: 3 }),
          gap("___ is the cat? It's under the table.", ['Where', 'Who', 'How many'], 'Where', { id: 'cat', rel: 'under', ref: 'table' }),
          gap("___ is that? It's a zebra.", ['What', 'Who', 'Where'], 'What', { id: 'zebra' }),
          gap('___ legs has a spider got? Eight.', ['How many', 'What', 'Where'], 'How many', { id: 'spider' }),
          gap('___ is your best friend? Tom.', ['Who', 'What', 'Where'], 'Who', { id: 'bestfriend' })
        ];
      })
    ]
  };

  /* ---------------- 4. DIALOGUES: «Мини-диалоги» ---------------- */
  // turns: [lulu line, [correct reply, wrong, wrong]] x3. Only Lulu lines and correct replies are spoken.
  function dialog(id, en, ru, role, pic, turns) {
    var out = [];
    turns.forEach(function (t, i) {
      out.push({ who: 'lulu', text: t[0], audio: A(id + '_l' + (i + 1), t[0], 'lulu') });
      out.push({ who: 'me', options: t[1].map(function (o, j) { return j === 0 ? { text: o, ok: true, audio: A(id + '_r' + (i + 1), o, 'child') } : { text: o, ok: false }; }) });
    });
    return { id: id, en: en, ru: ru, role: role, pic: { id: pic }, turns: out };
  }
  var dialogues = {
    id: 'dialogues', en: 'Mini Dialogues', ru: 'Мини-диалоги', icon: 'dialogue', color: '#F28FA6',
    hint: 'Лулу говорит, а ты выбираешь ответ',
    units: [
      dialog('d_hello', 'Hello!', 'Знакомство', 'Ты — Сэм (Sam)', 'hello', [
        ["Hello! I'm Lulu. What's your name?", ["Hi! My name's Sam.", "I'm ten.", 'Goodbye!']],
        ['Nice to meet you, Sam! How are you?', ["I'm fine, thank you.", "I'm Sam.", 'Yes, it is.']],
        ['Great! See you later!', ['Bye! See you!', 'Thank you, I am hungry.', 'Three apples.']]
      ]),
      dialog('d_age', 'About me', 'О себе', 'Ты живёшь в Ташкенте', 'city', [
        ['How old are you?', ["I'm ten years old.", "I'm fine.", "It's Monday."]],
        ['Where do you live?', ['I live in Tashkent.', 'I like pizza.', 'Yes, I do.']],
        ['Wow! Tashkent is a beautiful city!', ['Yes, it is!', "No, I can't.", 'Three cats.']]
      ]),
      dialog('d_family', 'My family', 'Моя семья', 'У тебя есть сестра Анна, ей семь лет', 'family', [
        ['Have you got any brothers or sisters?', ["Yes, I've got one sister.", 'Yes, I am.', "It's a cat."]],
        ["What's her name?", ['Her name is Anna.', 'His name is Anna.', "It's blue."]],
        ['How old is she?', ["She's seven.", "She's got seven.", "It's seven o'clock."]]
      ]),
      dialog('d_like', 'I like…', 'Что ты любишь', 'Ты любишь футбол и плавание', 'football', [
        ['What do you like doing?', ['I like playing football.', "I'm from Tashkent.", 'Yes, please.']],
        ['Do you like swimming?', ['Yes, I do. I love it!', 'Yes, I am.', "No, it isn't."]],
        ["Me too! Let's go to the swimming pool!", ['Great idea!', 'Good night!', "It's my pen."]]
      ]),
      dialog('d_cafe', 'In a café', 'В кафе', 'Ты заказываешь еду в кафе', 'cafe', [
        ['Hello! What would you like?', ['A sandwich, please.', "I'm ten.", 'Yes, I can.']],
        ['Would you like a drink?', ['Orange juice, please.', "No, I'm a student.", "It's sunny."]],
        ['Here you are.', ['Thank you very much!', 'How old are you?', "I'm a pilot."]]
      ]),
      dialog('d_shop', 'Shopping', 'В магазине', 'Ты покупаешь футболку', 'shop', [
        ['Hello! Can I help you?', ['Yes, please. How much is this T-shirt?', "No, I'm a bunny.", 'I go to school.']],
        ["It's ten pounds.", ["OK, I'll take it.", "I'm fine.", "It's Tuesday."]],
        ["Here's your T-shirt. Have a nice day!", ['Thanks! You too!', 'Yes, I have.', "Three o'clock."]]
      ]),
      dialog('d_time', 'What time is it?', 'Который час?', 'У тебя есть часы, сейчас три часа', 'clock', [
        ['Excuse me, what time is it?', ["It's three o'clock.", "It's Monday.", "I'm three."]],
        ["Oh no! I'm late for school!", ['Hurry up, Lulu!', 'Nice to meet you!', 'I like pizza.']],
        ['Thank you! Bye!', ['Bye, Lulu!', 'Yes, please.', 'Here you are.']]
      ]),
      dialog('d_weather', 'The weather', 'Погода', 'Сегодня солнечно и жарко', 'sunny', [
        ["What's the weather like today?", ["It's sunny and hot.", "It's my bag.", "It's ten o'clock."]],
        ["Let's go to the park!", ["Good idea! Let's go!", 'Yes, it is.', "I've got a cat."]],
        ["Don't forget your cap!", ['OK, thank you!', 'My name is Sam.', 'How old are you?']]
      ]),
      dialog('d_town', 'In town', 'Как пройти?', 'Библиотека рядом со школой', 'library', [
        ['Excuse me, where is the library?', ["It's next to the school.", "It's a book.", 'I like reading.']],
        ['Is it far?', ["No, it isn't. It's very near.", 'Yes, I can.', "It's blue."]],
        ['Thank you very much!', ["You're welcome!", 'Good morning!', "I'm ten."]]
      ]),
      dialog('d_school', 'My school day', 'Мой школьный день', 'Твой любимый предмет — английский', 'classroom', [
        ["What's your favourite subject?", ['My favourite subject is English.', "I've got a ruler.", "It's Friday."]],
        ['When have you got English?', ['On Monday and Wednesday.', 'In the kitchen.', 'Yes, I have.']],
        ['Do you do your homework every day?', ['Yes, I do.', 'Yes, I am.', "No, it isn't."]]
      ])
    ]
  };

  return { sections: [bridge, sentences, grammar, dialogues], audio: audio };
})();
