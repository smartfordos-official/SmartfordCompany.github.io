//=s=M=s=M=s=M=s=M=s=M=
// 1. Базы данных (новостей и ОС)
//=s=M=s=M=s=M=s=M=s=M=

// БД новостей

const Newsdatabase = [{
  id: 1, name: "Вышло приложение “Новости системы” для SmartfordOS", data: {
    day: "14.", month: "09.", year: "2025",
  }, preview: "source/images/News_images/SmartfordOS News_application relise.png", text: `<p> Выход новой версии нашей ОС привел к появлению нового системного приложения, а именно
    «Новости системы».
</p>
<p> Приложение «Новости системы» позволяет пользователям узнать о нововведениях и обновлениях
    системы, не заходя в браузер.. Если же информация устаревшая даже при переходе на новую
    версию системы, то пользователи могут узнать о текущих нововведениях и обновлениях на нашем
    сайте в разделе «Новости» или же обратиться в службу поддержки.
</p>
<p>Для того чтобы открыть приложение «Новости системы», нужно кликнуть на кнопку «Старт меню» ,
    и далее в поиске набрать имя приложения.</p>`, author: "Smartford Insider"
}, {
  id: 2, name: "Официальный релиз SmartfordOS 1.2. Что нового", data: {
    day: "14.", month: "09.", year: "2025",
  }, preview: "source/images/News_images/SmartfordOS 1.2 relise.png", text: `<p> 31 августа 2025 года вышла первая общедоступная версия нашей ОС.
    Был окончательно доделан установщик системы, «Старт-меню», интерфейс проводника и медиа
    плеера. Скачать текущую версию системы можно с нашего сайта или Telegram канала.
</p>
<p>Однако данная версия еще не является окончательным релизом. В данной версии могут
    присутствовать баги и ошибки. Если у вас есть проблемы, обращайтесь в поддержку Telegram
</p>`, author: "Smartford Insider"
}, {
  id: 3, name: "Официальный релиз Smartford OS 1.0", data: {
    day: "01.", month: "12.", year: "2025",
  }, preview: "source/images/News_images/SmartfordOS 1.2 relise.png", text: `
    <p>
      Вышла официальная версия нашей ОС. SMOS Браузер официально начал свою работу, 
      был расширен функционал проводника (были добавлены рабочие папки на дисках) и немного обновлена панель задач. 
      Скачать текущую версию системы можно с нашего сайта или Telegram канала.   
    </p>`, author: "Smartford Insider"
}, {
  id: 4, name: "Вышел официальный Smartford OS 2.0!", data: {
    day: "??.", month: "01.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS 2.0 relise.png", text: `
    <p>
      Smartford OS получила новый дизайн, совершенно
      уникальный и новый дизайн. В нём появилась размытость,
      а также motion-анимации в некоторых местах, Smartford OS
      после этого – совершенно новая и революционная система,
      дизайнерская команда Smartford OS делала это с усилиями
      и подходом к современному дизайну, а также эффекты
      стекла (почти) и glassmorphism. Также Smartford OS
      получила растянутые шрифты.
    </p>`, author: "Smartford Insider"
}, {
  id: 5, name: "Новое обновление сайта SM Company и ожидание выхода новго обновления SMOS", data: {
    day: "13.", month: "06.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS 2.0 relise.png", text: `
  <p>
    Наконец-то наш сайт получил долгожданное обновление. Теперь подгрузка данных для новостей и блоков на странице для скачивания различных версий SMOS осущевстляется помощью базы данных на базе JavaScript, что сильно экономит время и место для хранения данных сайта. 
  </p><p>В ближайшее время уже ожидается выход новой версии SMOS с совершенно новой функциональностью и возможностями (поддержкой программ на базе SMscript - языка программирования разработанной Smartford Corporation)</p>`, author: "Smartford Insider"
},
{
  id: 6, name: "Обновление SMOS 1.5, что нового?", data: {
    day: "14.", month: "07.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS 1.2 relise.png", text: `
  <p>
    Для SmartfordOS версии 1 вышло обновление в виде обновления 1.5, которое добавило программу для обновления системы, а также небольшое обновление браузера. Предполагается что будет последнее обновление для версии 1.0 и августе поддержка окончательно прекратится.
  </p><p>В ближайшее время уже ожидается прекращение поддержки версии 1, из-за отсуствия библиотки VBA/JSON. Поэтому рекомендуем поскорее обновится до версии 2.0</p>`, author: "Smartford Insider"
},
{
  id: 7, name: "Обновление SMOS 2.5, что нового?", data: {
    day: "07.", month: "08.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS 2.0 relise.png", text: `
  <p>
    Вышло новое обновление SMOS 2.5, В этом обновлении мы немного улушчили систему, добавив приложение с новостями SMOS, это будет последняя версия SMOS сделанная на базе PowerPoint.
  </p><p>Далее наша система перейдет в Web формат и будет сделана на базе TypeScript. Засчет этого ситема станет более функциональной и простой</p><p>В ближайшее время также завершится поддержка SMOS версии 1.</p>`, author: "Smartford Insider"
},
{
  id: 8, name: "Обновление нашего сайта?", data: {
    day: "26.", month: "09.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS 2.0 relise.png", text: `
  <p>
    Новое обновление сайта добавило для каждой версии системы в магазине свою страницу.
  </p><p>У каждой версии системы теперь есть свое описание, которое вы можете прочитать перейдя на страницу ондой из систем.</p>`, author: "Smartford Insider"
},
{
  id: 9, name: "Планы развития на 2027 год", data: {
    day: "26.", month: "12.", year: "2026",
  }, preview: "source/images/News_images/SmartfordOS (2026 to end).png", text: `
  <p>
    2026 год подходит к концу и поэтому в Smartford Company уже подготовили планы развития на 2027 год.  
  </p>
  <p>В список этих планов входят такие важные вещи как: Выпуск SmartFordOS 3 на базе Веб-стека (HTML, CSS, JavaScript-TypeScript), окончание поддержки SmartFordOS 2.0 и создание системы аккаунтов SMOS для сохранения данных пользователя.</p>
  <p>Также мы бы хотели поздравить пользователей SMOS с прошедшим рождеством и наступающим новым 2027 годом!</p>
  <p>Мы надеемся что следующий год будет более продуктивным, ярким и счастливым чем текущий.</p>
  `, author: "Smartford Insider"
}]

// БД продуктов в магазине 

const SMOSdatabase = [
  {
    title: "SmartfordOS 2.5 ",
    product_page_link: "?page_name=product_page&id=1",
    download_link: "https://drive.google.com/uc?export=download&id=1-JzVFeCc1a7152ycIt0B4g2__mQyKwZ4",
    preview_link: "source/images/News_images/SmartfordOS 2.0 relise.png",
    description: `<b>SmartfordOS 2.5</b> - Новейшая версия <i>SmartfordOS</i>. 
  Данная версия SmartfordOS - последняя на базе PowerPoint. Её поддержка завершится через 1 месяц после выхода новой версии на базе Web приложения. 
  `,
  },
  {
    title: "SmartfordOS 1.5 ",
    product_page_link: "?page_name=product_page&id=2",
    download_link: "https://drive.google.com/uc?export=download&id=17CTxdJcrBh97teiECSa8jmdZ4HSo-KbB",
    preview_link: "source/images/News_images/SmartfordOS 1.2 relise.png",
    description: `<b>SmartfordOS 1.5</b> - последняя версия <i>SmartfordOS</i> версии 1. 
  Эта сборка - последнее обновление для SmartfordOS 1. Её поддержка закончилась! 
  `,
  },
  {
    title: "SmartfordOS 2.2 ",
    product_page_link: "?page_name=product_page&id=3",
    download_link: "https://drive.google.com/uc?export=download&id=1xBIveIH4i8oRew6vn8NcXRCJv4kT4mg4",
    preview_link: "source/images/News_images/SmartfordOS 2.0 relise.png",
    description: `<b>SmartfordOS 2.2</b> - версия <i>SmartfordOS</i>. 
  Данная версия SmartfordOS была выпущена как исправительное обновление SmartfordOS версии 2.1 
  `,
  },
  {
    title: "SmartfordOS 2.1 ",
    product_page_link: "?page_name=product_page&id=4",
    download_link: "https://drive.google.com/uc?export=download&id=1xBIveIH4i8oRew6vn8NcXRCJv4kT4mg4",
    preview_link: "source/images/News_images/SmartfordOS 2.0 relise.png",
    description: `<b>SmartfordOS 2.1</b> - версия <i>SmartfordOS</i>. 
  Данная версия SmartfordOS была выпущена как исправительное обновление SmartfordOS версии 2.0 
  `,
  },
  {
    title: "SmartfordOS 2.0 ",
    product_page_link: "?page_name=product_page&id=5",
    download_link: "https://drive.google.com/uc?export=download&id=1oqbxYhqwFrFTTDbqamvXAq-hih2E9Z2m",
    preview_link: "source/images/News_images/SmartfordOS 2.0 relise.png",
    description: `<b>SmartfordOS 2.0</b> или <i>SmartfordOS 2</i> - первая версия <i>SmartfordOS</i> второго поколения. 
  Данная версия SmartfordOS была выпущена как крупномасшатабное обновление SmartfordOS 1.0. В нем был полностью переработан дизайн системы и добавлен язык программирования VBA для расширения функциональности.
  `,
  },
  {
    title: "SmartfordOS 1.0 ",
    product_page_link: "?page_name=product_page&id=6",
    download_link: "https://drive.google.com/uc?export=download&id=1XQwlCl1HJDTkmrIwBy5a3JOV32eW67Hf",
    preview_link: "source/images/News_images/SmartfordOS 1.2 relise.png",
    description: `<b>SmartfordOS 1.0</b> или <i>SmartfordOS 1</i> - первая версия <i>SmartfordOS</i> первого поколения и ее первая официальная версия. 
  Выход данной системы символизировал начало новой эры нашей компании и позволил найти новых фанатов и пользователей.
  `,
  },
  {
    title: "SmartfordOS beta 1.2 ",
    product_page_link: "?page_name=product_page&id=7",
    download_link: "https://drive.google.com/uc?export=download&id=1bQTYiMs58gWpALgMMsSc-WqM4zoL2H07",
    preview_link: "source/images/News_images/SmartfordOS 1.2 relise.png",
    description: "",
  },
  {
    title: "SmartfordOS 1.05 ",
    product_page_link: "?page_name=product_page&id=8",
    download_link: "https://drive.google.com/uc?export=download&id=1RfxHzD7AClJ7xdTOgQODWTTsHFTQ4Gjj",
    preview_link: "source/images/News_images/SmartfordOS 1.2 relise.png",
    description: "",
  },
]

const SlideShowDB = [
  {
    id: 1, text: `<p>SmartfordOS - наш главный продукт</p>`
    , img: "фон SmarFordOS 1.png"
  },
  {
    id: 2, text: `<p>SmartfordOS - система с прекрасным дизайном и интерфейсом</p>`
    , img: "фон SmarFordOS 2.png"
  },
  {
    id: 3, text: `<p>SmartfordOS - большие возможности для кастомизации</p>`
    , img: "фон SmarFordOS 3.png"
  },
  {
    id: 4, text: `<p>Скачать последнюю версию SmartfordOS можно <a href="SMOS_download.html">здесь</a></p>`
    , img: "фон SmarFordOS 4.png"
  }
]
//=s=M=s=M=s=M=s=M=s=M=
// 2. Функции для рендера отдельных компонентов (карточек, слайдшоу, баннера, навигационной панели и прочего)
//=s=M=s=M=s=M=s=M=s=M=

// Навигационнная панель
const renderNavBar = (active_page = "home") => {
  const navLinkList = document.getElementById("nav-bar_list").querySelectorAll(".nav-link")
  navLinkList.forEach(navLink => {
    //Делает ссылку на панели активной если ее дата-сет равен названию переданного имени активной страницы

    if (navLink.dataset.page === active_page) {
      navLink.classList.add("active")
    }
    //Если дата-сет и имя активной ссылки не равны удаляем класс "active"
    if (navLink.dataset.page !== active_page) {
      navLink.classList.remove("active")
    }
    // Индивидульные случаи (когда мы открываем страницу конкретной новости или продукта)
    if ((navLink.dataset.page === "news" && active_page === "news_page") || (navLink.dataset.page === "products" && active_page === "product_page")) {
      navLink.classList.add("active")
    }
  })
}
// Баннер
const renderBanner = (header, text, img_bg = '') => {
  const head_banner = document.getElementById("head_banner")
  head_banner.innerHTML = `
   <h1>${header}</h1>
   <div class="banner-text">
        <p>${text}</p>
   </div>
   `
  head_banner.style.background = url(String(img_bg))
}
// Слайдшоу
const renderSlideShow = (slide_data) => {
  document.querySelector("section").innerHTML += `
        <div id="slide-show-container">
      <div class="container-fluid">
      <div class="row">
        <div class="col-lg-8 col-md-12">
          <div class="row">
            <div id="carouselExampleIndicators" class="carousel slide">
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
      `
  const carouselExampleIndicators = document.getElementById("carouselExampleIndicators")
  if ((slide_data instanceof Array) === true) {
    //Если аргумент slide_data - массив, выполняем этот вариант и добавляем контейнеры для слайдшоу (индикаторы, слайды и переключатели "вперед" и "назад")
    carouselExampleIndicators.innerHTML += `
        <div class="carousel-indicators mb-5" id="carousel-indicators-items">
        
        </div>
        <div class="carousel-inner" id="carousel-inner-items">
        
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators"
                data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators"
                data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
        </button>
        `
    //Главные родительские элементы контейнера слайд-шоу (контейнер с индикаторами и контейнер со слайдами) 
    const carousel_indicators = document.getElementById("carousel-indicators-items")
    const carousel_inner = document.getElementById
      ("carousel-inner-items")
    //Перебираем массив slide_data 
    slide_data.forEach((slide) => {
      //Добавляем индикаторы
      carousel_indicators.innerHTML += `
     <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${slide.id - 1}" class="${slide.id === 1 ? `active` : `non-active`}"
     aria-current="true" aria-label="Slide ${slide.id}"></button>
     `
      //Добавляем слайды
      carousel_inner.innerHTML += `
     <div class="carousel-item ${slide.id === 1 ? `active` : `non-active`}">
                  <div class="d-block w-100">
                    <div class="row">
                      <div class="col-lg-12 col-md-12">
                        <img src="source/images/${slide.img}" class="w-50" alt="${slide.img}">
                      </div>
                      <div class="col-lg-12 col-md-12 slide-text">
                        ${slide.text}
                      </div>
                    </div>
                  </div>
                </div>
     `
    })

  }
}
// Карточка

// Интерактивный фрейм-виджет (имеет разные виды и в зависимости от переданного значения возвращается по разному)

// Кнопка для смены темы сайта

//=s=M=s=M=s=M=s=M=s=M=
// 3. Функции для рендера страниц сайта
//=s=M=s=M=s=M=s=M=s=M=

// Главная 
const renderHome = () => {
  document.querySelector("section").innerHTML = `  
    <div class="banner" id="head_banner"></div>
  <div class="head-section">
        <img src="source/files/Smartford Company logo (png).png" class="smartford-logo" alt="">
        <h1>Добро пожаловать на официальный сайт Smartford Company!</h1>
  </div>
      <p class="code_text">"<span class="bold_text">Smartford Company</span> - компания, основанная в 2021 году и входящая в концерн програмного обеспечения TSD Company. Компания ориентирована на производство ПО на базе PowerPoint и Python.</p>
      <p class="code_text">На нашем сайте вы можете загрузить наше ПО, узнать новости об обновлениях, анонсах, выпусках наших продуктов. А также обратиться за помощью к нам, если у вас возникли вопросы или проблемы, связанные с нашим программным обеспечением."</p>
    `
}

// Контакты
const renderContact = () => {
  document.querySelector("section").innerHTML = `
  <div class="banner" id="head_banner"></div>  
  <h1>Наши контакты</h1>
    <div class="contact-list" id="list_of_contact">
        <div class="link"><img src="source/files/Telegram logo.png" alt=""><a id="text-link" href="https://t.me/SmartfordOS">Telegram</a></div>
        <div class="link"><img src="source/files/YouTube logo.png" alt=""><a id="text-link" href="https://youtube.com/@SmartfordCo_official">YouTube</a></div>
        <div class="link"><img src="source/files/Telegram logo.png" alt=""><a id="text-link" href="https://web.telegram.org/k/#-1072147542764">Поддержка(TG)</a></div>
        <div class="link"><img src="source/files/VK logo.png" alt=""><a id="text-link" href="https://vk.ru/club236430266">ВК</a></div>
    </div>  
    `
}
// О нас 
const renderAbout = () => {
  document.querySelector("section").innerHTML = `
  <div class="banner" id="head_banner"></div>    
  <img src="source/files/Smartford Company logo (png).png" alt="">
      <h1>О нас</h1>
      <h2>Основное</h2>
      <p> Компания <span class="bold_text">Smartford Company</span> - была основанна в 2021 году Андреем Грекболевичем (нынешним главным директором компании). Компания была специалирована на производcтво продуктов на основе Microsoft PowerPoint, однако долгое время наша компания была в абсолютном затишье, а об её продуктах никто не знал </p>
     <p> Все изменилось с 2024 года, когда началсь разработка Smartford OS, позиционировавшая себя как аналог Shindows SG с более современным интерфейсом и дизайном. Мы старались сделать систему как можно лучше конкурента и прилаживали к этому все возможные усилия</p>
     <p> Спустя долгое время с начала разработки 31 августа 2025 года выходит первая официальная бета-версия системы, что значительно повысило интерес к нам как производителя ПО и в будущем привело к выпуску более доработнных бета-версий системы. Уже 1 декабря 2025 года выходит официальный релиз нашей ОС, что отзнаменовало собой конец 1 стадии разработки (создание системы) и начало 2 стадии (дальнейшая разработка и улучшение). Вскоре в начале января 2026 года был анонсирован новый релиз Smartford OS 2.0 с более улучшенным интерфейсом и дизайном, а также повышенной функциональностью и добавлением новых приложений.</p>
     <p>Мы продолжаем активно развивать и обновлять нашу ОС, узнать об новых обновлениях нашей ос можно на <a href="News.html">новостной странице</a> нашего сайта.</p>
     <h2>Сотрудничество с TSD Company и вхождение в состав концерна</h2>
     <p>В сентябре 2024 года наша компания начала сотрудничать с корпорацией TSD Corporation. Это позволило получить двум компаниям взаимовыгодные отношения при которых они будут учавстовать в разработке общих проектов и идей (в том числе и в разработке Smartford OS). Мы активно работаем над разработкой единой системы аккаунтов TSD для доступа к сервисам как в TriadeOS, так и в SmartfordOS. </p> 
     <h2>Модный дизайнер и разработчик в нашей команде</h2>
     <img src="source/images/Nestor Vashenko avatar.png" alt="">
     <p>Нестор Ващенко - человек, который помог в редизайне SmartfordOS и расширении функционала системы. Помимо SmartfordOS Нестор также активно занимается разработкой NestorOS, Shindows SG и прочими проектами.
      Посмотреть его творчество можно <a href="https://www.youtube.com/@nestor-os-creator/videos">здесь</a>
     </p>   
    `
}
// Новости (страница новостей) 
const renderNews = () => {
  //Добавление главного контейнера с новостями
  document.querySelector("section").innerHTML = `
  <div class="banner" id="head_banner"></div>    
  <h1>Новости</h1>
        <div class="list_of_news" id="news-container">
            
        </div>
    `
  // Добавление карточек
  const news_container = document.getElementById("news-container")
  news_container.style.gridTemplateRows = `repeat(${Newsdatabase.length}, 200px);`
  Newsdatabase.forEach(news => {
    news_container.innerHTML += `             
      <article class="card">
      <img src="${news.preview}" alt="Превью" class="card-img" />
      <div class="card-body">
        <h3 class="card-title">SmartFordOS</h3>
        <p class="card-text">${news.name}</p>
        <a class="card-btn" href="?page_name=news_page&id=${news.id}">Узнать подробнее</a></p>
      </div>
    </article>`
  });
}
// Новость (страница конкретной новости, принимает в качестве доп параметра "id")
const renderNewsPage = (id) => {
  // Добавление главного контейнера новости
  if (!id || id < 0) {
    document.querySelector("section").innerHTML = `    
     Ошибка: id не может равнятся '0' и быть отрицательным! 
    `
  }
  else {
    document.querySelector("section").innerHTML = `    
     <div class="news_page" id="news_page">
            
        </div>
    `
  }
  // Добавление Контейнеров с элементами новости (обложка, название, дата и текст)
  const news_page = document.getElementById("news_page");
  const news = Newsdatabase[id - 1];
  news_page.innerHTML = `
  <div class="banner" id="head_banner"></div>    
  <div class="head_text_page">
                <div class="head_text_">
                    <h2>${news.name}</h2>
                </div>
                <div class="data">
                    <p class="data-item"><span class="number_of_month">${news.data.day}</span><span class="month">${news.data.month}</span><span class="year">${news.data.year}</span></p>
                </div>
            </div>
            <div class="main_page">


                <div class="head_container">
                    <div class="preview"><img src="${news.preview}" alt="">
                    </div>
                    <div class="text">
                        ${news.text}
                    </div>
                </div>
                <div class="actors">Авторы: <span id="actors_name">${news.author}</span></div>
            </div>
      `
}
// Продукты (страница списка продуктов) 
const renderProducts = () => {
  // Функции для изменения положения карточек продуктов (сверху-вниз и снизу-вверх) 
  function PosFunc_down_to_up() {
    document.getElementById("file-items").style.flexWrap = "wrap-reverse"
  }
  function PosFunc_up_to_down() {
    document.getElementById("file-items").style.flexWrap = "wrap"
  }
  // Добавление главного контейнера списка продуктов
  document.querySelector("section").innerHTML = `
  <div class="banner" id="head_banner"></div>      
  <h1>Выберите версию для скачивания</h1>
        <div class="container-fluid">
            <div class="row">
                <div class="col-lg-2 col-md-2"></div>
                <div class="col-lg-8 col-md-8">
                    <div class="file-container-position-control-menu">
                        <h2>Порядок расположения версий</h2>
                        <div class="file-container-position-button-container">
                            <button class="btn btn-primary" id="file-container-position-button-dtu">Со старых версий</button>
                            <button class="btn btn-primary" id="file-container-position-button-utd">С новых версий</button>
                        </div>
                    </div>
                    <div class="row" id="file-items"></div>
                </div>       
                <div class="col-lg-2 col-md-2"></div>
            </div>
        </div>
    `
  // Добавление обработчкиков событий для кнопок для изменения расположения списка продуктов 
  document.getElementById("file-container-position-button-dtu").addEventListener("click", PosFunc_down_to_up)
  document.getElementById("file-container-position-button-utd").addEventListener("click", PosFunc_up_to_down)
  const file_items = document.getElementById("file-items")

  SMOSdatabase.forEach(product => {
    file_items.innerHTML += `
                        <div class="col-lg-4 col-md-6 my-4">
                            <div class="card" id="card">
                                <img src="${product.preview_link}" class="card-img-top" alt="${product.title} preview">
                                <div class="card-body" id="card-body">
                                    <h5 class="card-title">${product.title}</h5>
                                    <p class="card-text">Чтобы скачать нажмите на кнопку "Скачать"</p>
                                    <a href="${product.product_page_link}" class="card-btn" id="download-button">Скачать</a>
                                </div>
                            </div>
                        </div>`
  });
}
// Продукт (страница конкретного продукта, принимает в качестве доп параметра "id")
const renderProductPage = (id) => {
  // Добавление главного контейнера продукта
  if (!id || id < 0) {
    document.querySelector("section").innerHTML = `    
     Ошибка: id не может равнятся '0' и быть отрицательным! 
    `
  }
  else {
    document.querySelector("section").innerHTML = `    
    <div class="banner" id="head_banner"></div>
    <h1>Страница продукта</h1>
        <div class="container-fluid">
            <div class="row" id="product-data-item">
                
            </div>
    </div>
    `
  }
  // Добавление контейнеров с элементами продукта (обложка, название, описание и кнопка для скачивания)
  const product_data_item = document.getElementById('product-data-item')
  const product_data = SMOSdatabase[id - 1]
  product_data_item.innerHTML += `
                <div class="col-lg-12 col-md-12 product-preview-container" id="product-prev-item"><img src="${product_data.preview_link}" class="product-preview"></div>
                <div class="col-lg-7 col-md-12">
                    <div class="row">
                    <div class="col-lg-12 col-md-12"><h2>${product_data.title}</h2></div>
                    </div>
                    <div class="row">
                    <div class="col-lg-12 col-md-12"><h2>Описание 📝</h2></div>
                    </div>
                    <div class="row">
                    <div class="col-lg-12 col-md-12"><p>${product_data.description}</p></div>
                    </div>
                    <div class="col-lg-12 col-md-12"><a class="card-btn download-btn" href="${product_data.download_link}">Скачать</a></div>
                </div>
                `
}

//=s=M=s=M=s=M=s=M=s=M=
// 4. Функции для рендера конкретной страницы (по page_name) 
//=s=M=s=M=s=M=s=M=s=M=

//
const navigatePage = (page_name, id = null) => {
  switch (page_name) {
    case "home":
      renderHome();
      renderSlideShow(SlideShowDB);
      break
    case "contact":
      renderContact()
      break
    case "about":
      renderAbout()
      break
    case "news":
      renderNews()
      break
    case "products":
      renderProducts()
      break
    case "news_page":
      renderNewsPage(id)
      break
    case "product_page":
      renderProductPage(id)
      break
    default:
      renderHome()
      break
  }
  renderNavBar(page_name)
  renderBanner('SmartFordOS 3 (или SmartfordOS на базе веб-инструментов) - уже скоро!', `Выход <b><i> SmartFord OS 3</i></b> на базе веб-инструментов ожидается уже в следующем году.`);
}


//=s=M=s=M=s=M=s=M=s=M=
// 5. Функция-обработчик загрузки страницы 
//=s=M=s=M=s=M=s=M=s=M=

window.addEventListener("load", () => {
  const search = new URLSearchParams(window.location.search)
  const page_name = search.get("page_name") || "home"
  const id = Number(search.get("id"))
  navigatePage(page_name, id)
})