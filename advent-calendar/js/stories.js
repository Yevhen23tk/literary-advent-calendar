// js/stories.js - 24 festliche Geschichten & Gedichte
const STORIES = [
  {
    title: "Не обязательно знать смысл праздника, чтобы однажды стать его частью.",
    text: `\"Ель\" Туве Янсон `,
    link: "https://vseskazki.su/janson-tuve/el-chitat.html"
  },
  {
    title: "Иногда несколько мгновений человеческой доброты согревают сильнее зимнего солнца.",
    text: `Рюноскэ Акутагава — «Мандарины»`,
    link: "https://lib.ru/INOFANT/RUNOSKE/4a-11.txt"
  },
  {
    title: "Даже на далёких планетах подготовка к Рождеству может превратиться в настоящее приключение.",
    text: `Айзек Азимов — «Рождество на Ганимеде»`,
    link: "https://asimovonline.ru/short-stories/rozhdestvo-na-ganimede/read/"
  },
  {
    title: "Есть вещи, ценность которых не измеряется деньгами.",
    text: `Николай Лесков — «Неразменный рубль»`,
    link: "https://arheve.org/details/leskov-ns/nerazmennyy-rubl"
  },
  {
    title: "Память обладает удивительным талантом превращать даже самые нелепые события в прекрасные воспоминания.",
    text: `Тэффи — «Сладкие воспоминания»`,
    link: "http://az.lib.ru/t/teffi/text_1925_vosp.shtml"

  },
  {
    title: "Порой самая невероятная загадка прячется там, где её меньше всего ожидаешь.",
    text: `Артур Конан Дойл — «Голубой карбункул»`,
    link: "https://conan-doyle.narod.ru/ash/karbun.ru.htm"
  },
  {
    title: "Иногда стоит хорошенько подумать, прежде чем просить об исполнении желания.",
    text: `Роберт Янг — «Санта-Клаус»`,
    link: "https://homeread.net/book/santa-klaus-robert-yang"
  },
  {
    title: "За блеском праздничных огней порой скрывается совсем не сказочная история.",
    text: `Фёдор Достоевский — «Ёлка и свадьба»`,
    link: "https://knigityt.ru/33339-elka-i-svadba.html"
  },
  {
    title: "В рождественскую ночь порой случается то, чему даже разум не в силах найти объяснение.",
    text: `Ги де Мопассан — «Рождественская сказка»`,
    link: "https://skazkisomnoi.ru/rasskazy/mopassan-rozhdestvenskaya-skazka"
  },
  {
    title: "Самые дорогие воспоминания пахнут детством, зимой и чем-то очень родным.",
    text: `Трумен Капоте — «Воспоминания об одном Рождестве»`,
    link: "https://lib.ru/INPROZ/KAPOTE/kapote_rem.txt"
  },
  {
    title: "Настоящее чудо открывается тем, кто умеет смотреть на мир с добрым сердцем.",
    text: `Сельма Лагерлёф — «Святая ночь»`,
    link: "https://deti-online.com/skazki/svyataya-noch/"
  },
  {
    title: "Самые удивительные подарки не всегда можно завернуть в красивую бумагу.",
    text: ` Рэй Брэдбери — «Подарок»`,
    link: "https://share.google/j7FNbQj3M1JxjZMqx"
  },
  {
    title: "Что, если в погоне за Рождеством мы забыли о самом Рождестве?",
    text: `"Слишком много Рождества" Дино Буццати`,
    link: "https://readli.net/chitat-online/?b=8728&pg=1"
  },
  {
    title: "Иногда один вечер, одна мелодия и одна встреча могут изменить целую жизнь.",
    text: `Александр Куприн — «Тапёр»`,
    link: "https://ilibrary.ru/text/1760/p.1/index.html"
  },
  {
    title: "Не всякая встреча в зимнюю ночь бывает случайной. Некоторые меняют человека навсегда.",
    text: `Чарльз Диккенс — «История о том, как гоблины похитили могильщика»`,
    link: "https://astra-nova.org/issues/horisont/n005/%D1%87%D0%B0%D1%80%D0%BB%D1%8C%D0%B7-%D0%B4%D0%B8%D0%BA%D0%BA%D0%B5%D0%BD%D1%81-%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%8F-%D0%BE-%D1%82%D0%BE%D0%BC-%D0%BA%D0%B0%D0%BA-%D0%B3%D0%BE%D0%B1%D0%BB%D0%B8/"
  },
  {
    title: "У каждой звезды есть своя история. И не каждая из них похожа на рождественскую сказку.",
    text: `Артур Кларк — «Звезда»`,
    link: "https://knizhin.com/books/122254-artur-klark-zvezda/read"
  },
  {
    title: "Волшебство начинается там, где кто-то очень хочет подарить радость другому.",
    text: `Александр Грин — «Новогодний праздник отца и маленькой дочери»`,
    link: "https://svetapp.rusneb.ru/catalog/novogodnii-prazdnik-otca-i-malenkoi-docheri"
  },
  {
    title: "Будущее всегда кажется загадкой. Особенно когда встречаешь его на пороге нового года.",
    text: `Александр Беляев «Встреча Нового, 1954 года»`,
    link: "https://bookchain.ai/belyaev-a-r/vstrecha-novogo-1954-goda"
  },
];
