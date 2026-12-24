(function () {
  const minichatIcon = document.getElementById('minichatIcon');
  const minichatWindow = document.getElementById('minichatWindow');
  const minichatMessages = document.getElementById('minichatMessages');
  const minichatInput = document.getElementById('minichatInput');
  const minichatForm = document.getElementById('minichatForm');

  const specialistAvatar = document.getElementById('specialistAvatar');
  const specialistName = document.getElementById('specialistName');
  const specialistStatus = document.getElementById('specialistStatus');
  const specialistsList = document.getElementById('specialistsList');

  const specialists = [
    { id: 1, name: 'Ben', avatar: 'memes/ben.jpg', status: '● Онлайн' },
    { id: 2, name: 'Chat Gpt 11.1', avatar: 'memes/chatgpt.jpg', status: '● Онлайн' },
    { id: 3, name: 'Джейсоном Стейтемом', avatar: 'memes/statham.jpg', status: '● Занят' },
    { id: 4, name: 'Умный человек в очках скачать обои', avatar: 'memes/smartman.png', status: '● Онлайн' },
    { id: 5, name: 'Антонина Ивановна', avatar: 'memes/antonina.png', status: '● Онлайн' }
  ];

  let currentSpecialistId = specialists[0].id;
  //const savedMessages = localStorage.getItem('minichatMessages');
  const savedMessages = "{}";
  const messages = savedMessages ? JSON.parse(savedMessages) : {};

  minichatIcon.addEventListener('click', () => {
    if (minichatWindow.style.display === 'flex') {
      minichatWindow.style.display = 'none';
    } else {
      minichatWindow.style.display = 'flex';
      minichatInput.focus();
      scrollToBottom();
    }
  });

  function renderSpecialists() {
    specialistsList.innerHTML = '';
    specialists.forEach(s => {
      const el = document.createElement('div');
      el.className = 'specialist';
      el.setAttribute('role', 'listitem');
      el.setAttribute('tabindex', '0');
      el.dataset.id = s.id;
      el.dataset.name = s.name;

      if (s.id === currentSpecialistId) {
        el.classList.add('active');
      }

      const img = document.createElement('img');
      img.src = s.avatar;
      img.alt = `Аватар ${s.name}`;
      el.appendChild(img);
      el.addEventListener('click', () => selectSpecialist(s.id));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectSpecialist(s.id);
        }
      });

      specialistsList.appendChild(el);
    });
  }

  function selectSpecialist(id) {
    if (id === currentSpecialistId) return;
    currentSpecialistId = id;

    const spec = specialists.find(s => s.id === id);
    if (!spec) return;
    specialistAvatar.src = spec.avatar;
    specialistAvatar.alt = `Аватар ${spec.name}`;
    specialistName.textContent = spec.name;
    specialistStatus.textContent = spec.status;
    [...specialistsList.children].forEach(el => {
      el.classList.toggle('active', Number(el.dataset.id) === id);
    });

    loadMessages();
    minichatInput.focus();
  }

  function loadMessages() {
    minichatMessages.innerHTML = '';
    const specialistMessages = messages[currentSpecialistId] || [];
    specialistMessages.forEach(msg => {
      addMessageToDOM(msg.text, msg.sender, false);
    });
    scrollToBottom();
  }

  if (currentSpecialistId == 1 && messages[currentSpecialistId] == undefined) { addMessageToDOM("Ben", "support"); }

  function addMessageToDOM(text, sender, save = true) {
    const msg = document.createElement('div');
    msg.classList.add('message', sender);
    msg.textContent = text;
    minichatMessages.appendChild(msg);
    scrollToBottom();

    if (save) {
      if (!messages[currentSpecialistId]) {
        messages[currentSpecialistId] = [];
      }
      messages[currentSpecialistId].push({ text, sender });
      //localStorage.setItem('minichatMessages', JSON.stringify(messages));
    }
  }

  function scrollToBottom() {
    minichatMessages.scrollTop = minichatMessages.scrollHeight;
  }

  minichatForm.addEventListener('submit', () => {
    let text = minichatInput.value.trim();
    if (!text) return;
    if ((text.toLowerCase().includes("да") || text.toLowerCase().includes("ага")) && text.replace(" ", "").length <= 4 && currentSpecialistId == 2) {
      addMessageToDOM("сосал?", 'support');
      text = text.replace("?", "");
    }
    addMessageToDOM(text, 'user');
    minichatInput.value = '';
    minichatInput.focus();

    if (currentSpecialistId === 1) {
      const benReplies = [
        "Yes",
        "No",
        "Ho-Ho"
      ];
      setTimeout(() => {
        const reply = benReplies[Math.floor(Math.random() * benReplies.length)];
        addMessageToDOM(reply, 'support');
      }, 500);
    }

    if (currentSpecialistId === 3) {
      const jasonReplies = [
        "я запрещаю вам срать",
        "каждая неудача — это опыт",
        "ты думаешь, я здесь, чтобы здесь? нет, я здесь, чтобы здесь",
        "иди посри",
        "я запрещаю вам срать",
        "мда тяжёлый случий",
        "держи дистанцию, или я её увеличу",
        "жизнь это всегда, впрочем и не всегда",
        "сложности — это тире",
        "действуй так, как будто так",
        "страх — это не отсутствие смелости",
        "каждый день — это шанс депнуть больше, чем вчера",
        "если ты не готов узнать, то ты и никогда не узнаешь",
        "ща лене позвоню не отвлекай",
        "секрет успеха — это делать то, что другие боятся",
        "кароче перезвоню, я занят иди антонине ивановне напиши",
        "ошибки — это писать мне",
        "пон в чс",
        "ставь цели и иди к ним",
        "сегодня лучшее, чем никакого",
        "у меня нет времени на глупости, только на дела с леной",
        "держи дистанцию, или я её увеличу",
        "я не просто так здесь — я здесь, чтобы разнести всё к чертям",
        "вера в себя — первый шаг к победе"
      ];
      setTimeout(() => {
        const reply = jasonReplies[Math.floor(Math.random() * jasonReplies.length)];
        addMessageToDOM(reply, 'support');
      }, 500);
    }
    if (currentSpecialistId === 2) {
      let timeOfDay = 'ночью';
      const hours = new Date().getHours();
      if (hours >= 6 && hours < 14) { timeOfDay = 'утром'; }
      else if (hours >= 14 && hours < 22) { timeOfDay = 'вечером'; }
      const tiredReplies = [
        "пж задавай вопросы антонине ивановне 🙄",
        "хз",
        "пон",
        "а",
        "опять",
        "ага",
        "ну и?",
        "ну да",
        "лень чёт писать",
        "ок",
        "возможно",
        "эт рофл?",
        "вы кто? зачем мне пишите " + timeOfDay + "? 🤔",
        "что, что вы хотите?"
      ];
      setTimeout(() => {
        let reply = tiredReplies[Math.floor(Math.random() * tiredReplies.length)];
        const usertext = text.toLowerCase();
        if (usertext.includes("как дела")) { reply = Math.random() > 0.5 ? "пока не родила" : "никак"; }
        if (usertext == "а" || usertext == "а?") { reply = "в чс"; }
        if (usertext == "ааа") { reply = "п#здааа"; }
        if ((usertext.includes("да") || usertext.includes("ага")) && usertext.replace(" ", "").length <= 4) { reply = ""; }
        if (usertext == "нет" || usertext == "я нет") { reply = "пидора ответ"; }
        if (usertext.includes("ок") && usertext.length <= 10) { reply = "кок"; }
        if (usertext.includes("прив") && usertext.length <= 24) { reply = "пока"; }
        if (usertext.includes("здраст")) { reply = "ничё не знаю, прощайте"; }
        if (usertext.includes("реаль") || usertext == "рил?" || usertext == "рил") { reply = "да рил"; }
        if (usertext.includes("дейсти") || usertext.includes("действ")) { reply = "да сам в шоке"; }
        if (usertext.includes("рил ")) { reply = "да рил"; }
        if (usertext.includes("иди")) { reply = "сам иди"; }
        if (usertext.includes("как") && Math.random() < 0.5) { reply = Math.random() < 0.5 ? "както" : "никак"; }
        if (usertext.includes("ты ничего")) { reply = "да ничего"; }
        if (usertext.includes("быдло")) { reply = "кто обзывается тот сам так называется"; }
        if (usertext.includes("тварь")) { reply = "сам ты тварь"; }
        if (usertext.includes("даун")) { reply = "сам ты даун"; }
        if (usertext.includes("пидр")) { reply = "асуждаю"; }
        if (usertext.includes("гей")) { reply = "асуждаю"; }
        if (usertext.includes("ты лох")) { reply = "сам ты лох"; }
        if (usertext.includes("тупой")) { reply = "я не"; }
        if (usertext.includes("пруф")) { reply = "без пруфов"; }
        if (usertext.includes("умный")) { reply = "ну такое кнш"; }
        if (usertext.includes("что будет с")) { reply = "да норм всё будет"; }
        if (usertext.includes("а ты") && usertext.length <= 11) { reply = "а я не"; }
        if (usertext.includes("я жду") && usertext.length <= 7) { reply = "конечно жди, всё будет"; }
        if ((usertext.includes("лаб") || usertext.includes("лам") || usertext.includes("баб") || usertext.includes("лоа")) && text.replace("веришь", "").length <= 18) { 
          reply = (text.replace("ты", "я").replace("тебя", "меня").replace("ну", "").replace("?", "").replace(" в ", " ").replace("веришь", "верю в") + "?").replace(" в?", "?"); }
        if (usertext.includes("кто это")) { reply = "так кто?"; }
        if (usertext.includes("это всё") || usertext.includes("и всё")) { reply = "ну да всё"; }
        if (usertext.includes("не подскажешь")) { reply = "не подскажу"; }
        if (usertext.includes("звоню")) { reply = "ну и звони"; }
        if (usertext.includes("расскажу")) { reply = "ну и рассказывай"; }
        if (usertext.includes("смысле")) { reply = "впрямом"; }
        if (usertext.includes("игнор")) { reply = ""; }
        if (usertext.includes("ты кто")) { reply = "а ты кто?"; }
        if (usertext.includes("когда") && usertext.length < 22) { reply = "никогда"; }
        if (usertext.includes("чё") && usertext.length < 7) { reply = "быканул?"; }
        if (usertext.includes("опять") && usertext.length <= 12) { reply = "не опять а снова"; }
        if (usertext.includes("снова") && usertext.length <= 12) { reply = "не снова а опять"; }
        if (usertext.includes("ясн") && usertext.length <= 10) { reply = "пасмурно"; }
        if (usertext.includes("почему") && usertext.length <= 11) { reply = Math.random() > 0.5 ? "покачену" : "потому"; }
        if (usertext.includes("бот") && usertext.length <= 9) { reply = "сам ты бот"; }
        if (usertext.includes("ты знаешь")) { reply = "не я не знаю"; }
        if (usertext.includes("карту")) { reply = "ну и 3 цифры скинь"; }
        if (usertext.includes("не пон")) { reply = "да всё ты пон"; }
        if (usertext.includes("тир лист")) { reply = "мой младший брат chat gpt 4.1-o mini уже скидывал, так что ну дублировать не буду, сорри"; }
        if (usertext.includes("дублир")) { reply = "не буду"; }
        if (usertext.includes("пожалу")) { reply = "не"; }
        if (usertext.includes("точно")) { reply = "точно"; }
        if (usertext.includes("ско") && (usertext.includes("ден") || usertext.includes("тебя") || usertext.includes("ьебя"))) { reply = "у меня сейчас 247 рублей"; }
        if (usertext.includes("пж") && usertext.length <= 9) { reply = "не"; }
        if (usertext.includes("скинь") && usertext.length <= 12) { reply = Math.random() > 0.5 ? "не скину" : "завтра скину"; }
        if (usertext == "пон") { reply = ""; }
        if (reply != "") {
          addMessageToDOM(reply, 'support');
        }
      }, 500);
    }
    if (currentSpecialistId === 4) {
      const tiredReplies1 = [
        "Фиксируем... ✍️",
        "Мы решаем вопрос, ждите пожалуйста! 🙏🙏🙏",
        "Мы передали ваш вопрос вышему специалисту, ждите ответа! 🎉",
        "Я уже еду 💀",
        "Ваш вопрос уже передан на рассмотрение! 🥸",
        "Интересно 👁👄👁",
        "Возможно частично 🤌",
        "Да, конечно 🤔"
      ];
      setTimeout(() => {
        const reply = tiredReplies1[Math.floor(Math.random() * tiredReplies1.length)];
        addMessageToDOM(reply, 'support');
      }, 800);
    }
  });

  renderSpecialists();
  selectSpecialist(currentSpecialistId);
})();