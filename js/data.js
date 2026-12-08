/* Ассортимент из прайс-листа «Зелёного Бора».
   Чтобы поставить настоящее фото культуры: положите файл в папку img/
   и впишите путь в поле photo, например photo: 'img/goroh.jpg'.
   Пока photo пустое, на карточке рисуется иллюстрация. */
window.CULTURES = [
  { id: 'goroh',      name: 'Горох',               price: '180 ₽', group: 'classic', kind: 'pea',
    taste: 'Сладкий, сочный и хрустящий. Любимец детей и шефов.',
    use: 'салаты, боулы, гарнир к мясу', photo: 'img/m/p-pea.jpg' },
  { id: 'podsolnuh',  name: 'Подсолнечник',        price: '180 ₽', group: 'classic', kind: 'sunflower',
    taste: 'Ореховый вкус и плотные мясистые листья.',
    use: 'салаты, сэндвичи, тосты', photo: 'img/m/p-sunflower.jpg' },
  { id: 'rukkola',    name: 'Руккола',             price: '180 ₽', group: 'classic', kind: 'arugula',
    taste: 'Пикантная горчинка с ореховыми нотами.',
    use: 'пицца, паста, карпаччо', photo: '' },
  { id: 'kress',      name: 'Кресс-салат',         price: '180 ₽', group: 'classic', kind: 'cress',
    taste: 'Яркая острота, как у горчицы.',
    use: 'сэндвичи, яйца, соусы', photo: 'img/m/p-kress.jpg' },
  { id: 'petrushka',  name: 'Петрушка',            price: '180 ₽', group: 'classic', kind: 'parsley',
    taste: 'Нежный росток с выразительным ароматом петрушки.',
    use: 'супы, рыба, тартары', photo: '' },

  { id: 'redis',      name: 'Редис (микс)',        price: '210 ₽', group: 'spicy', kind: 'radish',
    taste: 'Острый вкус и цветные стебли — розовые и фиолетовые.',
    use: 'тартары, роллы, яркая подача', photo: 'img/m/p-radish.jpg' },
  { id: 'daikon',     name: 'Дайкон',              price: '210 ₽', group: 'spicy', kind: 'daikon',
    taste: 'Мягкая редисная острота, сочный белый стебель.',
    use: 'азиатская кухня, рыба', photo: 'img/m/p-daikon.jpg' },
  { id: 'brokkoli',   name: 'Брокколи',            price: '210 ₽', group: 'spicy', kind: 'broccoli',
    taste: 'Нежный капустный вкус. Источник сульфорафана.',
    use: 'салаты, смузи, боулы', photo: '' },
  { id: 'micuna',     name: 'Мицуна',              price: '210 ₽', group: 'spicy', kind: 'mizuna',
    taste: 'Японская горчичная зелень с мягкой остротой.',
    use: 'салаты, супы, суши', photo: 'img/m/p-micuna.jpg' },
  { id: 'kolrabi',    name: 'Кольраби',            price: '210 ₽', group: 'spicy', kind: 'kohlrabi',
    taste: 'Сладковато-капустный вкус, фиолетовые стебли.',
    use: 'салаты, декор блюд', photo: 'img/m/p-kolrabi.jpg' },

  { id: 'miks',       name: 'Микс',                price: '230 ₽', group: 'aroma', kind: 'mix',
    taste: 'Несколько культур в одном лотке — вкус и цвет сразу.',
    use: 'салаты, подача, закуски', photo: 'img/m/p-mix.jpg' },
  { id: 'kinza',      name: 'Кинза',               price: '230 ₽', group: 'aroma', kind: 'cilantro',
    taste: 'Яркий аромат кинзы в нежном ростке.',
    use: 'азиатская и мексиканская кухня', photo: 'img/m/p-kinza.jpg' },
  { id: 'fenhel',     name: 'Фенхель',             price: '230 ₽', group: 'aroma', kind: 'fennel',
    taste: 'Сладкий анисовый аромат, тонкие перистые листья.',
    use: 'рыба, морепродукты, десерты', photo: 'img/m/p-fennel.jpg' },
  { id: 'kervel',     name: 'Кервель',             price: '230 ₽', group: 'aroma', kind: 'chervil',
    taste: 'Деликатный анисово-петрушечный вкус, классика французской кухни.',
    use: 'соусы, омлеты, рыба', photo: '' },

  { id: 'bazilik',    name: 'Базилик Дженовезе',   price: '2 000 ₽/кг', group: 'greens', kind: 'basil',
    taste: 'Классический итальянский базилик с сильным ароматом.',
    use: 'песто, пицца, паста', photo: 'img/m/p-basil.jpg' },
  { id: 'shavel',     name: 'Щавель красножильный', price: '330 ₽', group: 'greens', kind: 'sorrel', note: 'срез',
    taste: 'Свежая кислинка и эффектные бордовые прожилки.',
    use: 'декор, рыба, десерты', photo: 'img/m/p-sorrel.jpg' },
  { id: 'salat',      name: 'Салат в ассортименте', price: '1 000 ₽/кг', group: 'greens', kind: 'lettuce',
    taste: 'Листовые салаты с фермы: зелёные и красные сорта.',
    use: 'салаты, бургеры, гарниры', photo: 'img/m/p-salad.jpg' },

  { id: 'vitgrass',   name: 'Витграсс',            price: 'по запросу', group: 'special', kind: 'wheatgrass',
    taste: 'Молодые проростки пшеницы для свежего сока и смузи. Для тех, кто следит за здоровьем.',
    use: 'соки, шоты, смузи', photo: '' },
  { id: 'imbir',      name: 'Имбирь',              price: 'по запросу', group: 'special', kind: 'ginger',
    taste: 'Свежий имбирь с фермы — яркий, жгучий, ароматный.',
    use: 'чай, напитки, маринады, азиатская кухня', photo: '' },
  { id: 'sol',        name: 'Соль с микрозеленью', price: 'по запросу', group: 'special', kind: 'salt',
    taste: 'Авторская соль с сушёной микрозеленью. Готовый акцент для блюда.',
    use: 'мясо, рыба, овощи, салаты', photo: 'img/m/p-salt.jpg' },
  { id: 'sol-limon',  name: 'Соль с лимоном и имбирём', price: 'по запросу', group: 'special', kind: 'salt',
    taste: 'Авторская соль с цедрой лимона и имбирём — свежая кислинка и лёгкая острота.',
    use: 'рыба, морепродукты, курица, подарок', photo: '' }
];

window.GROUPS = [
  { id: 'all',     label: 'Все' },
  { id: 'classic', label: 'Классика · 180 ₽' },
  { id: 'spicy',   label: 'Пикантные · 210 ₽' },
  { id: 'aroma',   label: 'Ароматные · 230 ₽' },
  { id: 'greens',  label: 'Зелень и салаты' },
  { id: 'special', label: 'Витграсс, имбирь, соль' }
];

/* Ярмарки и мастер-классы. Фото: положите в img/events/ и впишите путь в photo. */
window.EVENTS = [
  { title: 'Ярмарки', text: 'Привожу свежую микрозелень прямо с фермы: можно попробовать, выбрать и забрать домой.', photo: 'img/m/fair-stand.jpg' },
  { title: 'Мастер-классы', text: 'Показываю, как вырастить микрозелень дома: агровата, посев, свет и полив.', photo: 'img/m/mk-class.jpg' },
  { title: 'Ферма на подоконнике', text: 'Рассказываю, сколько микрозелени нужно семье и как устроить мини-ферму дома без сложного оборудования.', photo: 'img/m/mk-kids.jpg' },
  { title: 'Гости на ферме', text: 'Принимаю гостей на ситиферме: показываю, как устроено выращивание, и отвечаю на вопросы.', photo: 'img/m/guests.jpg' },
  { title: 'Пригласите меня', text: 'Открыта к приглашениям на ярмарки, фестивали и мастер-классы — пишите, обсудим.', photo: 'img/m/fair-mybiz.jpg' }
];
