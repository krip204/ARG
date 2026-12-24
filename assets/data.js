const jsonStaticData = JSON.parse(`[
  {
    "id": 1,
    "datetime": "2025-09-09T11:47",
    "username": "vlad",
    "userpublickey": "",
    "usersign": "",
    "title": "Мэддисон СТРЕЛЯЕТ НА СТРИМЕ",
    "description": "Мэддисон СТРЕЛЯЕТ НА СТРИМЕ (за это забанили Мэддисона)",
    "views": 528,
    "emotions": "😁68",
    "preview": "./memes/video/meddison_pistol.jpg",
    "fileurl": "./memes/video/meddison_pistol.mp4",
    "filetype": "mp4",
    "comments": [
      { "id": 1, "datetime": "2025-09-09T00:00", "username": "Vlad", "userpublickey": "", "usersign": "", "value": "мощно", "emotions": "😁3", "avatar": "" }
    ],
    "category": "deepweb",
    "tags": "mEddison"
  },
  {
    "id": 2,
    "datetime": "2025-09-09T17:00",
    "username": "vlad-ai",
    "userpublickey": "",
    "usersign": "",
    "title": "Кот спасает женщину 😱",
    "description": "Молодая девушка в ярко-красном платье мчится на велосипеде по улице, дурачится и радуется жизни. 😍 Вдруг – бац! Она теряет равновесие и падает прямо в огромную лужу, полную грязи и... о ужас! 😱 – девушка оказывается обмазана с верх до низ, обосрана и обассана от макушки до пяток! 💩😔 Вонь несусветная 😶‍🌫️, она в шоке, слезы流的, лицо в грязи – гарафическое зрелище 😭💨 Но тут появляется настоящий герой! Милый пушистый кот (с глазами величиной с тарелку от удивления 🤪) не растерялся ни на секунду! 🐱‍🚀💯",
    "views": 1433,
    "emotions": "😁309",
    "preview": "./memes/video/catsavegirl.jpg",
    "fileurl": "./memes/video/catsavegirl.mp4",
    "filetype": "mp4",
    "comments": [
      {"id": 1,"datetime": "2025-09-09T00:12","username": "Ирина","value": "Мне очень понравилось это видео! Такой позитив и доброта. Котик-молодец! 😊👍","emotions": "😊3", "avatar": ""},
      {"id": 2,"datetime": "2025-09-09T00:01","username": "Алексей","value": "Кот-герой! Это просто эпично, он как супергерой в шерсти! 😂😻","emotions": "😂25", "avatar": ""},
      {"id": 3,"datetime": "2025-09-09T00:02","username": "Марина","value": "Сердце тает! Какой милый котик, настоящий спасатель! Меня просто разбила эта нежность 😍❤️","emotions": "😍18", "avatar": ""},
      {"id": 4,"datetime": "2025-09-09T00:03","username": "Дмитрий","value": "Я думал, кошки только спят и едят, а тут настоящий подвиг! 😱👍","emotions": "😱30", "avatar": ""},
      {"id": 5,"datetime": "2025-09-09T00:04","username": "Ольга","value": "Ахаха, котику медаль надо дать! Он точно не homo sapiens, а homo feline hero! 😂🐱","emotions": "😂22", "avatar": ""},
      {"id": 6,"datetime": "2025-09-09T00:05","username": "Игорь","value": "Волнение на максимум! Кот спас жизнь, это лучше любого фильма! Как мне хочется погладить его геройскую шерстку! 😻","emotions": "😻15", "avatar": ""},
      {"id": 7,"datetime": "2025-09-09T00:06","username": "Анна","value": "Какая трогательная сцена! Кот словно знал, что делать. Спасибо, маленький пушистик! 😔❤️","emotions": "😔14", "avatar": ""},
      {"id": 8,"datetime": "2025-09-09T00:07","username": "Сергей","value": "Упал от смеха! Кот-кидсохранитель? Нет, кот-спасатель! 😂😹","emotions": "😂20", "avatar": ""},
      {"id": 9,"datetime": "2025-09-09T00:08","username": "Екатерина","value": "Это видео – чистый восторг! Кто знал, что кошки такие умные? Поделись ещё подобными! 😱😁","emotions": "😱12", "avatar": ""},
      {"id": 10,"datetime": "2025-09-09T00:09","username": "Владимир","value": "Столько эмоций! Кот настоящий герой дня, а женщина в безопасности благодаря ему. Круто, просто круто! ❤️🙌","emotions": "🙌16", "avatar": ""},
      {"id": 11,"datetime": "2025-09-09T00:10","username": "Татьяна","value": "Хохочу и умиляюсь одновременно! Этот кот – звезда Шерлок Холмс в шерстяном пальто! 😂😸","emotions": "😸19", "avatar": ""},
      {"id": 12,"datetime": "2025-09-09T00:11","username": "Андрей","value": "Шок-контент! Кошачьи инстинкты – это нечто! Постепенно Hereos меняют мир, а что насчёт котов здесь? 😱😺","emotions": "😱21", "avatar": ""},
      {"id": 13,"datetime": "2025-09-09T00:13","username": "Михаил","value": "Волнующий момент! Кот буквально спас жизнь – это не шутка, а реальная история. Хочу видео с концовкой! 😢😍","emotions": "😢13", "avatar": ""},
      {"id": 14,"datetime": "2025-09-09T00:14","username": "Юлия","value": "Ах как мило! Кот-герой – это лучшее, что я видела сегодня. Спасибо за положительные эмоции! ❤️😻","emotions": "❤️24", "avatar": ""},
      {"id": 15,"datetime": "2025-09-09T00:15","username": "Роман","value": "Этот кот – комбо из Шрека и Супермена. Делай продолжение! 😂💪","emotions": "💪23", "avatar": ""}
    ],
    "category": "ai",
    "tags": "ai"
  },
  {
    "id": 3,
    "datetime": "2025-09-09T17:03",
    "username": "vlad",
    "userpublickey": "",
    "usersign": "",
    "title": "САНБОЙ спасает оператора, который чудом не упал",
    "description": "Оператор который чудом остался жив, совсем чу-чуть и ГРОХНУЛСЯ БЫ",
    "views": 232,
    "emotions": "😁29",
    "preview": "./memes/video/sanboy_drop.jpg",
    "fileurl": "./memes/video/sanboy_drop.mp4",
    "filetype": "mp4",
    "comments": [
      { "id": 1, "datetime": "2025-09-09T00:00", "username": "Vlad", "userpublickey": "", "usersign": "", "value": "ничё", "emotions": "😁3", "avatar": "" }
    ],
    "category": "deepweb",
    "tags": "sanboy"
  },
  {
    "id": 4,
    "datetime": "2025-09-09T17:03",
    "username": "vlad",
    "userpublickey": "",
    "usersign": "",
    "title": "Фирамир плачет из-за двери",
    "description": "Фирамир смог выжить от натиска хейтеров",
    "views": 92,
    "emotions": "😁11",
    "preview": "./memes/video/firamir_door.jpg",
    "fileurl": "./memes/video/firamir_door.mp4",
    "filetype": "mp4",
    "comments": [
      { "id": 1, "datetime": "2025-09-09T00:00", "username": "lol", "userpublickey": "", "usersign": "", "value": "жаль, дверь", "emotions": "😁0", "avatar": "" }
    ],
    "category": "deepweb",
    "tags": "firamir"
  },
  {
    "id": 5,
    "datetime": "2025-09-09T12:00",
    "username": "vlad",
    "userpublickey": "",
    "usersign": "",
    "title": "",
    "description": "",
    "views": 0,
    "emotions": "😁0",
    "preview": "",
    "fileurl": "./memes/video/hamster.gif",
    "filetype": "gif",
    "comments": [],
    "category": "haha",
    "tags": "haha"
  }
]`);