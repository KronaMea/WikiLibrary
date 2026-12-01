<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Книжная полка путешественника</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; color: #f4e7d3;
    font-family: "Segoe UI", Roboto, Arial, sans-serif;
    background: #2b1c12 radial-gradient(ellipse at 50% 0%, #4a3120 0%, #24170f 70%);
  }
  header { text-align: center; padding: 28px 16px 10px; }
  h1 { margin: 0 0 6px; font-size: clamp(22px, 4vw, 34px); }
  .subtitle { margin: 0 0 18px; opacity: .75; font-size: 15px; }

  .panel { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: center; }
  .progress-wrap { width: min(320px, 80vw); }
  .bar { height: 10px; background: rgba(0,0,0,.35); border-radius: 20px; overflow: hidden; }
  .bar span { display: block; height: 100%; width: 0; border-radius: 20px;
    background: linear-gradient(90deg, #e8b04b, #f6dd9a); transition: width .4s; }
  .progress-text { font-size: 13px; opacity: .8; margin-top: 6px; }

  .btn { border: 1px solid rgba(255,255,255,.25); background: rgba(255,255,255,.08);
    color: #f4e7d3; padding: 9px 16px; border-radius: 30px; cursor: pointer;
    font-size: 14px; transition: .2s; }
  .btn:hover { background: rgba(255,255,255,.2); }

  main { max-width: 900px; margin: 0 auto; padding: 10px 14px 50px; }
  .shelf { margin-bottom: 30px; }
  .plaque { display: inline-block; margin: 0 0 8px 8px; padding: 3px 14px; font-size: 13px;
    letter-spacing: 1px; text-transform: uppercase; color: #3a2a12; border-radius: 4px;
    background: linear-gradient(#f0cf8c, #c99b45); box-shadow: 0 2px 4px rgba(0,0,0,.4); }
  .books { display: flex; align-items: flex-end; gap: 9px; padding: 0 16px;
    min-height: 250px; overflow-x: auto; }
  .board { height: 16px; border-radius: 3px;
    background: linear-gradient(#96612f, #5d3a1a);
    box-shadow: 0 12px 20px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.2); }
  .decor { margin-left: auto; padding-left: 18px; font-size: 34px; opacity: .85; user-select: none; }

  /* КНИГА (корешок) */
  .book {
    position: relative; flex: 0 0 auto; width: 60px; border: 0; cursor: pointer;
    padding: 12px 6px; color: #fff; background-color: var(--c);
    background-image: linear-gradient(90deg, rgba(0,0,0,.4), rgba(255,255,255,.18) 20%,
      rgba(255,255,255,0) 50%, rgba(0,0,0,.3));
    border-radius: 4px 8px 8px 4px;
    box-shadow: inset 0 0 0 1px rgba(0,0,0,.3), 3px 5px 12px rgba(0,0,0,.5);
    writing-mode: vertical-rl; text-orientation: mixed;
    display: flex; align-items: center; gap: 10px;
    font-size: 15px; font-weight: 600; text-shadow: 0 1px 2px rgba(0,0,0,.5);
    transform-origin: bottom center; transition: transform .25s, box-shadow .25s;
  }
  .book:hover, .book:focus-visible { transform: translateY(-20px) rotate(-2deg);
    box-shadow: 0 14px 22px rgba(0,0,0,.55); outline: none; }
  .book .icon { font-size: 20px; }
  .book.read::after { content: "★"; writing-mode: horizontal-tb; position: absolute;
    bottom: 5px; left: 50%; transform: translateX(-50%); color: #ffdd8a; font-size: 14px; }

  /* КАРТОЧКА СТРАНЫ */
  .overlay { position: fixed; inset: 0; display: none; place-items: center; padding: 16px;
    background: rgba(20,12,6,.75); backdrop-filter: blur(3px); z-index: 10; }
  .overlay.open { display: grid; }
  .card { position: relative; width: min(660px, 100%); max-height: 90vh; overflow: auto;
    background: #fdf4e3; color: #2d1f13; border-radius: 14px; padding: 28px;
    border-left: 10px solid var(--c, #c99b45);
    box-shadow: 0 24px 60px rgba(0,0,0,.6); animation: pop .28s ease; }
  @keyframes pop { from { transform: scale(.9) translateY(20px); opacity: 0; } }
  .card h2 { margin: 0 0 4px; font-size: 28px; }
  .tag { display: inline-block; font-size: 12px; padding: 3px 10px; border-radius: 20px;
    background: #efe0c4; color: #6b5334; }
  .card-body { display: flex; gap: 22px; margin-top: 18px; flex-wrap: wrap; }
  .flag { width: 190px; max-width: 100%; border-radius: 6px; border: 1px solid rgba(0,0,0,.2);
    box-shadow: 0 4px 10px rgba(0,0,0,.2); }
  .flag-emoji { font-size: 90px; line-height: 1; }
  .info { flex: 1; min-width: 200px; }
  .capital { font-size: 17px; margin: 0 0 14px; }
  .fact { background: #fff9ea; border-left: 4px solid #e0aa4c; padding: 12px 14px;
    border-radius: 0 8px 8px 0; font-size: 15px; line-height: 1.5; }
  .card-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px; }
  .btn-dark { background: #3b2a19; color: #fdf4e3; border: 0; padding: 10px 18px;
    border-radius: 30px; cursor: pointer; font-size: 14px; }
  .btn-dark:hover { background: #55402a; }
  .btn-light { background: #efe0c4; color: #3b2a19; border: 0; padding: 10px 18px;
    border-radius: 30px; cursor: pointer; font-size: 14px; }
  .close { position: absolute; top: 10px; right: 12px; border: 0; background: none;
    font-size: 26px; cursor: pointer; color: #8a7355; line-height: 1; }
  footer { text-align: center; padding: 0 16px 30px; font-size: 13px; opacity: .55; }
</style>
</head>
<body>

<header>
  <h1>📚 Книжная полка путешественника</h1>
  <p class="subtitle">Нажми на книгу — и узнаешь о стране: флаг, столица и интересный факт</p>
  <div class="panel">
    <div class="progress-wrap">
      <div class="bar"><span id="barFill"></span></div>
      <div class="progress-text" id="progressText"></div>
    </div>
    <button class="btn" id="randomBtn">🎲 Случайная книга</button>
    <button class="btn" id="resetBtn">↺ Сбросить прогресс</button>
  </div>
</header>

<main id="library"></main>

<footer>Сделано с любовью к географии ·_flags: flagcdn.com_</footer>

<div class="overlay" id="overlay">
  <div class="card" role="dialog" aria-modal="true" aria-labelledby="cardTitle">
    <button class="close" id="closeBtn" aria-label="Закрыть">×</button>
    <h2 id="cardTitle"></h2>
    <span class="tag" id="cardTag"></span>
    <div class="card-body">
      <div id="flagBox"></div>
      <div class="info">
        <p class="capital">🏛️ <b>Столица:</b> <span id="cardCapital"></span></p>
        <div class="fact" id="cardFact"></div>
      </div>
    </div>
    <div class="card-actions">
      <button class="btn-dark" id="moreFactBtn">✨ Ещё факт</button>
      <button class="btn-light" id="nextBookBtn">Следующая книга →</button>
    </div>
  </div>
</div>

<script>
/* ======= ДАННЫЕ: добавляй страны сюда ======= */
const COUNTRIES = [
  { id:"fr", name:"Франция", capital:"Париж", continent:"Европа", code:"fr", flag:"🇫🇷", icon:"🗼", color:"#2f5fa8", h:215, facts:[
    "Эйфелева башня летом становится выше на 10–15 см: металл нагревается и расширяется.",
    "Лувр — один из самых посещаемых музеев мира. Если задерживаться у каждого экспоната на 30 секунд, на весь музей уйдёт несколько месяцев." ]},
  { id:"it", name:"Италия", capital:"Рим", continent:"Европа", code:"it", flag:"🇮🇹", icon:"🍕", color:"#1f8a4c", h:230, facts:[
    "Ватикан — самое маленькое государство в мире — находится прямо внутри города Рима.",
    "Везувий — единственный действующий вулкан на континентальной части Европы." ]},
  { id:"de", name:"Германия", capital:"Берлин", continent:"Европа", code:"de", flag:"🇩🇪", icon:"🏰", color:"#3a3a3a", h:200, facts:[
    "В Германии насчитывают около 3000 сортов хлеба — больше, чем где-либо в мире.",
    "Здесь больше 20 тысяч замков: некоторые стоят на скалах, другие посреди озёр." ]},
  { id:"es", name:"Испания", capital:"Мадрид", continent:"Европа", code:"es", flag:"🇪🇸", icon:"💃", color:"#c0392b", h:222, facts:[
    "Раз в год в Испании проходит «Ла Томатина» — битва, где люди бросают друг в друга помидоры.",
    "Храм Саграда Фамилия в Барселоне строят уже больше 140 лет." ]},
  { id:"gr", name:"Греция", capital:"Афины", continent:"Европа", code:"gr", flag:"🇬🇷", icon:"🏛️", color:"#2b7fb8", h:196, facts:[
    "Именно в Греции придумали Олимпийские игры — первые прошли почти 2800 лет назад.",
    "Слово «алфавит» произошло от названий первых двух греческих букв: альфа и бета." ]},

  { id:"jp", name:"Япония", capital:"Токио", continent:"Азия", code:"jp", flag:"🇯🇵", icon:"🌸", color:"#b8365a", h:225, facts:[
    "В Японии около 4 миллионов торговых автоматов — в них можно купить даже горячий суп.",
    "Скоростные поезда синкансэн опаздывают в среднем меньше чем на минуту." ]},
  { id:"cn", name:"Китай", capital:"Пекин", continent:"Азия", code:"cn", flag:"🇨🇳", icon:"🐉", color:"#c62828", h:235, facts:[
    "Великая Китайская стена тянется больше чем на 20 000 километров.",
    "В Китае изобрели бумагу, компас, порох и книгопечатание." ]},
  { id:"in", name:"Индия", capital:"Нью-Дели", continent:"Азия", code:"in", flag:"🇮🇳", icon:"🐘", color:"#e07b1f", h:210, facts:[
    "Индия — самая населённая страна мира: здесь живёт более 1,4 миллиарда человек.",
    "Шахматы придумали в Индии, древняя игра называлась «чатуранга»." ]},
  { id:"tr", name:"Турция", capital:"Анкара", continent:"Азия", code:"tr", flag:"🇹🇷", icon:"🕌", color:"#a5223c", h:200, facts:[
    "Стамбул стоит на двух континентах: часть города в Европе, часть в Азии.",
    "Тюльпаны попали в Европу из Турции, а вовсе не из Нидерландов." ]},

  { id:"eg", name:"Египет", capital:"Каир", continent:"Африка", code:"eg", flag:"🇪🇬", icon:"🐫", color:"#c9a227", h:228, facts:[
    "Пирамида Хеопса почти 4000 лет была самым высоким сооружением на Земле.",
    "Древние египтяне писали картинками — иероглифами. Расшифровать их помог Розеттский камень." ]},
  { id:"ke", name:"Кения", capital:"Найроби", continent:"Африка", code:"ke", flag:"🇰🇪", icon:"🦁", color:"#1e7a46", h:205, facts:[
    "Прямо рядом с Найроби есть национальный парк, где львы гуляют на фоне городских небоскрёбов.",
    "Каждый год через Кению и Танзанию проходит великое переселение: больше миллиона антилоп гну." ]},
  { id:"ma", name:"Марокко", capital:"Рабат", continent:"Африка", code:"ma", flag:"🇲🇦", icon:"🧿", color:"#9c2b2b", h:218, facts:[
    "В городе Шефшауэн почти все дома, стены и лестницы выкрашены в синий цвет.",
    "Университет Аль-Карауин в Фесе основан в 859 году женщиной по имени Фатима аль-Фихри — он считается старейшим действующим университетом мира." ]},

  { id:"br", name:"Бразилия", capital:"Бразилиа", continent:"Америка", code:"br", flag:"🇧🇷", icon:"🦜", color:"#128a4a", h:232, facts:[
    "Амазонка — самая полноводная река мира, а в её лесах живёт около 10% всех известных видов животных.",
    "Бразилия — единственная страна Южной Америки, где говорят на португальском языке." ]},
  { id:"ca", name:"Канада", capital:"Оттава", continent:"Америка", code:"ca", flag:"🇨🇦", icon:"🍁", color:"#c33c3c", h:212, facts:[
    "В Канаде больше озёр, чем во всех остальных странах мира вместе взятых.",
    "Чтобы получить 1 литр кленового сиропа, нужно около 40 литров сока клёна." ]},
  { id:"mx", name:"Мексика", capital:"Мехико", continent:"Америка", code:"mx", flag:"🇲🇽", icon:"🌮", color:"#1f7a5a", h:198, facts:[
    "Шоколад родом из Мексики: ацтеки пили горький напиток из какао-бобов.",
    "Мехико построен на месте древнего города Теночтитлан и постепенно опускается в мягкую почву." ]},
  { id:"ar", name:"Аргентина", capital:"Буэнос-Айрес", continent:"Америка", code:"ar", flag:"🇦🇷", icon:"🎻", color:"#3d8fc4", h:220, facts:[
    "Аргентина — родина танго.",
    "Здесь нашли аргентинозавра: он весил около 70 тонн, как десять слонов." ]},

  { id:"au", name:"Австралия", capital:"Канберра", continent:"Океания", code:"au", flag:"🇦🇺", icon:"🦘", color:"#1f4f9c", h:226, facts:[
    "Большинство животных Австралии — кенгуру, коалы, вомбаты — не встречаются больше нигде на планете.",
    "Большой Барьерный риф — самая большая система коралловых рифов в мире, её видно из космоса." ]},
  { id:"nz", name:"Новая Зеландия", capital:"Веллингтон", continent:"Океания", code:"nz", flag:"🇳🇿", icon:"🥝", color:"#2b6b52", h:208, facts:[
    "Овец здесь примерно в 5 раз больше, чем людей.",
    "Маори называют страну Аотеароа — «страна длинного белого облака»." ]},
];

const CONTINENTS = ["Европа", "Азия", "Африка", "Америка", "Океания"];
const DECOR = { "Европа":"🌍", "Азия":"🕯️", "Африка":"🪴", "Америка":"🧭", "Океания":"🐚" };
const STORE_KEY = "bookshelf-read-v1";

let read = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]"));
let current = null, factIndex = 0, lastFocused = null;

const $ = (id) => document.getElementById(id);

/* --- строим полки --- */
function renderLibrary() {
  $("library").innerHTML = "";
  CONTINENTS.forEach(cont => {
    const list = COUNTRIES.filter(c => c.continent === cont);
    if (!list.length) return;
    const shelf = document.createElement("section");
    shelf.className = "shelf";
    shelf.innerHTML = `<span class="plaque">${cont}</span>`;
    const books = document.createElement("div");
    books.className = "books";
    list.forEach(c => {
      const b = document.createElement("button");
      b.className = "book" + (read.has(c.id) ? " read" : "");
      b.style.setProperty("--c", c.color);
      b.style.height = c.h + "px";
      b.dataset.id = c.id;
      b.title = c.name;
      b.innerHTML = `<span class="icon">${c.icon}</span><span>${c.name}</span>`;
      b.onclick = () => openBook(c.id, b);
      books.appendChild(b);
    });
    const decor = document.createElement("div");
    decor.className = "decor";
    decor.textContent = DECOR[cont] || "📖";
    books.appendChild(decor);
    shelf.appendChild(books);
    shelf.insertAdjacentHTML("beforeend", '<div class="board"></div>');
    $("library").appendChild(shelf);
  });
  updateProgress();
}

function updateProgress() {
  const total = COUNTRIES.length, done = read.size;
  $("barFill").style.width = (done / total * 100) + "%";
  $("progressText").textContent = done === total
    ? `🎉 Все книги прочитаны! ${done} из ${total}`
    : `Прочитано ${done} из ${total}`;
}

/* --- карточка страны --- */
function openBook(id, btn) {
  const c = COUNTRIES.find(x => x.id === id);
  current = c; factIndex = 0; lastFocused = btn || null;

  document.querySelector(".card").style.setProperty("--c", c.color);
  $("cardTitle").textContent = c.icon + " " + c.name;
  $("cardTag").textContent = c.continent;
  $("cardCapital").textContent = c.capital;
  showFact();

  // флаг-картинка, а если интернета нет — эмодзи
  const box = $("flagBox");
  box.innerHTML = "";
  const img = document.createElement("img");
  img.className = "flag";
  img.alt = "Флаг: " + c.name;
  img.src = `https://flagcdn.com/w320/${c.code}.png`;
  img.onerror = () => { box.innerHTML = `<div class="flag-emoji">${c.flag}</div>`; };
  box.appendChild(img);

  $("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  $("closeBtn").focus();

  read.add(c.id);
  localStorage.setItem(STORE_KEY, JSON.stringify([...read]));
  const book = document.querySelector(`.book[data-id="${c.id}"]`);
  if (book) book.classList.add("read");
  updateProgress();
}

function showFact() {
  $("cardFact").textContent = current.facts[factIndex];
  $("moreFactBtn").style.display = current.facts.length > 1 ? "" : "none";
}

function closeCard() {
  $("overlay").classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

$("moreFactBtn").onclick = () => {
  factIndex = (factIndex + 1) % current.facts.length;
  showFact();
};
$("nextBookBtn").onclick = () => {
  const i = COUNTRIES.findIndex(c => c.id === current.id);
  openBook(COUNTRIES[(i + 1) % COUNTRIES.length].id, lastFocused);
};
$("closeBtn").onclick = closeCard;
$("overlay").onclick = (e) => { if (e.target === $("overlay")) closeCard(); };
document.onkeydown = (e) => { if (e.key === "Escape") closeCard(); };
$("randomBtn").onclick = () => {
  const unread = COUNTRIES.filter(c => !read.has(c.id));
  const pool = unread.length ? unread : COUNTRIES;
  openBook(pool[Math.floor(Math.random() * pool.length)].id);
};
$("resetBtn").onclick = () => {
  if (!confirm("Убрать все звёздочки с книг?")) return;
  read.clear(); localStorage.removeItem(STORE_KEY); renderLibrary();
};

renderLibrary();
</script>
</body>
</html>
