// Простая локализация интерфейса: ru / uz / en.
// Язык хранится в localStorage, t('ключ') возвращает строку на текущем языке
// (если перевода нет — русский вариант).
import { reactive } from 'vue'

export const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
  { code: 'en', label: 'EN' },
]

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
export const i18n = reactive({ locale: ['ru', 'uz', 'en'].includes(saved) ? saved : 'ru' })

export function setLocale(code) {
  i18n.locale = code
  localStorage.setItem('lang', code)
  document.documentElement.lang = code
}
if (typeof document !== 'undefined') document.documentElement.lang = i18n.locale

const dict = {
  // навигация
  'nav.home': { ru: 'Главная', uz: 'Bosh sahifa', en: 'Home' },
  'nav.projects': { ru: 'Проекты', uz: 'Loyihalar', en: 'Projects' },
  'nav.services': { ru: 'Услуги', uz: 'Xizmatlar', en: 'Services' },
  'nav.about': { ru: 'О компании', uz: 'Kompaniya haqida', en: 'About' },
  'nav.career': { ru: 'Карьера', uz: 'Karyera', en: 'Careers' },
  'nav.blog': { ru: 'Блог', uz: 'Blog', en: 'Blog' },
  'nav.contacts': { ru: 'Контакты', uz: 'Aloqa', en: 'Contact' },

  // меню
  'menu.open': { ru: 'Меню', uz: 'Menyu', en: 'Menu' },
  'menu.close': { ru: 'Закрыть', uz: 'Yopish', en: 'Close' },
  'menu.services': { ru: 'Наши услуги', uz: 'Xizmatlarimiz', en: 'Our services' },
  'menu.explore': { ru: 'Смотрите наши', uz: 'Bizning', en: 'Explore our' },
  'menu.company': { ru: 'Компания', uz: 'Kompaniya', en: 'Company' },
  'menu.office': { ru: 'Ташкент', uz: 'Toshkent', en: 'Tashkent' },
  'menu.email': { ru: 'Написать', uz: 'Yozish', en: 'E-mail' },
  'menu.lang': { ru: 'Язык', uz: 'Til', en: 'Language' },

  // короткие названия услуг (меню)
  'svc.psd': { ru: 'Проект и смета', uz: 'Loyiha va smeta', en: 'Design and cost estimate' },
  'svc.tender': { ru: 'Документы для тендера', uz: 'Tender uchun hujjatlar', en: 'Tender documents' },
  'svc.feasibility': { ru: 'Расчёт окупаемости (ТЭО)', uz: 'Iqtisodiy asoslash (TIA)', en: 'Feasibility study' },
  'svc.detailed': { ru: 'Рабочие чертежи', uz: 'Ishchi chizmalar', en: 'Working drawings' },
  'svc.hydraulic': { ru: 'Проверка сети на модели', uz: 'Tarmoqni modelda tekshirish', en: 'Network modelling' },
  'svc.esia': { ru: 'Экология и жители', uz: 'Ekologiya va aholi', en: 'Environment and people' },
  'svc.survey': { ru: 'Изыскания на участке', uz: 'Joyda qidiruv ishlari', en: 'Site surveys' },
  'svc.scada': { ru: 'Автоматизация (SCADA)', uz: 'Avtomatlashtirish (SCADA)', en: 'Automation (SCADA)' },
  'svc.supervision': { ru: 'Надзор на стройке', uz: 'Qurilishda nazorat', en: 'Construction supervision' },

  // главная
  'hero.title1': { ru: 'Инженерия', uz: 'Suv tizimlari', en: 'Water systems' },
  'hero.title2': { ru: 'водных систем', uz: 'muhandisligi', en: 'engineering' },
  'hero.text': {
    ru: 'Проектируем водоснабжение и канализацию — от первого замера до запуска объекта.',
    uz: 'Suv ta’minoti va kanalizatsiyani loyihalaymiz — birinchi o‘lchovdan obyekt ishga tushguncha.',
    en: 'We design water supply and sewerage — from the first survey to commissioning.',
  },
  'home.about': { ru: 'О компании', uz: 'Kompaniya haqida', en: 'About us' },
  // подводка в два тона: вторая часть светлее (по макету)
  'home.about.lead': {
    ru: 'Проектируем водопровод, канализацию и очистные сооружения для городов',
    uz: 'O‘zbekiston shaharlari uchun suv quvuri, kanalizatsiya va tozalash inshootlarini loyihalaymiz',
    en: 'We design water supply, sewerage and treatment plants for the cities',
  },
  'home.about.lead2': {
    ru: 'Узбекистана — и ведём объект от первого замера до запуска.',
    uz: '— obyektni birinchi o‘lchovdan ishga tushguncha olib boramiz.',
    en: 'of Uzbekistan — and stay with each project from the first survey to start-up.',
  },
  'home.about.more': { ru: 'Подробнее о компании', uz: 'Batafsil', en: 'More about us' },
  'home.services': { ru: 'Наши услуги', uz: 'Xizmatlarimiz', en: 'Our services' },
  'home.services.all': { ru: 'Все услуги', uz: 'Barcha xizmatlar', en: 'All services' },
  'home.process': { ru: 'Как мы работаем', uz: 'Qanday ishlaymiz', en: 'How we work' },
  'home.process.text': {
    ru: 'Пять шагов от первого замера до запуска объекта.',
    uz: 'Birinchi o‘lchovdan ishga tushirishgacha besh qadam.',
    en: 'Five steps from the first survey to commissioning.',
  },
  'home.projects': { ru: 'Наши проекты', uz: 'Loyihalarimiz', en: 'Our projects' },
  'home.projects.all': { ru: 'Все проекты', uz: 'Barcha loyihalar', en: 'All projects' },
  'home.partners': { ru: 'Партнёры и клиенты', uz: 'Hamkorlar va mijozlar', en: 'Partners & clients' },
  'home.team': { ru: 'Наша команда', uz: 'Jamoamiz', en: 'Our team' },
  'home.team.all': { ru: 'Вся команда', uz: 'Butun jamoa', en: 'Whole team' },
  'home.blog': { ru: 'Блог', uz: 'Blog', en: 'Blog' },
  'home.blog.all': { ru: 'Все статьи', uz: 'Barcha maqolalar', en: 'All articles' },


  // главная: новые блоки
  'h.svc.title1': { ru: 'Девять услуг —', uz: 'To‘qqiz xizmat —', en: 'Nine services,' },
  'h.svc.title2': { ru: 'одна команда.', uz: 'bitta jamoa.', en: 'one team.' },
  'h.svc.text': {
    ru: 'Изучаем участок, считаем бюджет, делаем проект и следим за стройкой. Не нужно искать отдельного подрядчика на каждый этап.',
    uz: 'Joyni o‘rganamiz, byudjetni hisoblaymiz, loyiha tayyorlaymiz va qurilishni nazorat qilamiz. Har bir bosqich uchun alohida pudratchi izlash shart emas.',
    en: 'We survey the site, work out the budget, design the system and supervise construction — no need to hire a separate contractor for each stage.',
  },
  'h.prj.all': { ru: 'Все проекты', uz: 'Barcha loyihalar', en: 'All projects' },
  'h.why.title': { ru: 'Почему', uz: 'Nega', en: 'Why' },
  'h.why.accent': { ru: 'мы', uz: 'biz', en: 'us' },
  'h.why.text': {
    ru: 'Пять причин, почему с нами проще — от первой схемы до запуска объекта.',
    uz: 'Biz bilan ishlash nega osonroq: birinchi sxemadan obyekt ishga tushguncha besh sabab.',
    en: 'Five reasons working with us is easier — from the first sketch to start-up.',
  },
  'h.team.lead': {
    ru: 'Все нужные специалисты — в одной команде, которая отвечает за результат.',
    uz: 'Barcha kerakli mutaxassislar — natijaga javob beradigan bitta jamoada.',
    en: 'Every specialist you need — in one team that answers for the result.',
  },
  'h.team.text': {
    ru: 'Проектировщики, архитектор, эколог, социолог и специалисты по автоматизации работают вместе с первого дня проекта.',
    uz: 'Loyihachilar, arxitektor, ekolog, sotsiolog va avtomatlashtirish mutaxassislari loyihaning birinchi kunidan birga ishlaydi.',
    en: 'Designers, an architect, an ecologist, a sociologist and automation engineers work together from day one.',
  },
  'h.team.btn': { ru: 'Наша команда', uz: 'Jamoamiz', en: 'Our team' },
  'prt.title': { ru: 'Партнёры', uz: 'Hamkorlar', en: 'Partners' },
  'prt.text': {
    ru: 'Международные финансовые институты, инженерные компании и операторы водного хозяйства.',
    uz: 'Xalqaro moliya institutlari, muhandislik kompaniyalari va suv xo‘jaligi operatorlari.',
    en: 'International financial institutions, engineering firms and water utility operators.',
  },

  // цифры

  // заявка и подвал
  'hdr.cta': { ru: 'Пригласить на тендер', uz: 'Tenderga taklif qilish', en: 'Invite to tender' },
  'hdr.call': { ru: 'Позвонить', uz: 'Qo‘ng‘iroq qilish', en: 'Call' },
  'cta.title1': { ru: 'Давайте обсудим', uz: 'Keling, loyihangizni', en: 'Let’s discuss' },
  'cta.title2': { ru: 'ваш проект.', uz: 'muhokama qilamiz.', en: 'your project.' },
  'cta.text': {
    ru: 'Расскажите о задаче. Подготовим предложение и сроки по каждому этапу, от изысканий до надзора.',
    uz: 'Vazifangiz haqida so‘zlab bering. Har bir bosqich bo‘yicha — qidiruv ishlaridan nazoratgacha — taklif va muddatlarni tayyorlaymiz.',
    en: 'Tell us about the task. We will prepare a proposal and timeline for every stage, from surveys to supervision.',
  },
  'cta.btn': { ru: 'Связаться с нами', uz: 'Biz bilan bog‘lanish', en: 'Contact us' },
  'cta.job.title': { ru: 'Работа в Water Engineering-Pro', uz: 'Water Engineering-Pro’da ish', en: 'Careers at Water Engineering-Pro' },
  'cta.job.text': {
    ru: 'Ищем проектировщиков, гидравликов и инженеров надзора. Учим на реальных объектах вместе с наставником.',
    uz: 'Loyihachilar, gidravliklar va nazorat muhandislarini izlayapmiz. Haqiqiy obyektlarda murabbiy bilan o‘rgatamiz.',
    en: 'We are looking for design, hydraulic and supervision engineers. You learn on real projects with a mentor.',
  },
  'cta.job.btn': { ru: 'Заполнить анкету', uz: 'Anketani to‘ldirish', en: 'Fill in the form' },
  'ftr.lead': { ru: 'Оставить заявку', uz: 'Ariza qoldirish', en: 'Send a request' },
  'ftr.street': { ru: 'ул. Кори Ниёзий, 72', uz: 'Qori Niyoziy ko‘chasi, 72', en: '72 Kori Niyoziy St' },
  'ftr.district': { ru: 'Мирзо-Улугбекский район', uz: 'Mirzo Ulug‘bek tumani', en: 'Mirzo-Ulugbek district' },
  'ftr.license': { ru: 'Лицензия № 744871', uz: 'Litsenziya № 744871', en: 'Licence No. 744871' },
  'ftr.rights': { ru: 'Все права защищены.', uz: 'Barcha huquqlar himoyalangan.', en: 'All rights reserved.' },
  'ftr.dev': { ru: 'Разработано в', uz: 'Ishlab chiqdi', en: 'Made by' },
  'ftr.love': { ru: 'С любовью', uz: 'Mehr bilan', en: 'With love' },
  'ftr.note': {
    ru: 'Инжиниринговые решения полного цикла в водоснабжении, канализации и очистке сточных вод.',
    uz: 'Suv ta’minoti, kanalizatsiya va oqova suvlarni tozalash bo‘yicha to‘liq muhandislik yechimlari.',
    en: 'Full-cycle engineering for water supply, sewerage and wastewater treatment.',
  },
  'ftr.sections': { ru: 'Разделы', uz: 'Bo‘limlar', en: 'Sections' },
  'ftr.contacts': { ru: 'Контакты', uz: 'Aloqa', en: 'Contacts' },
  'ftr.legal': { ru: 'Реквизиты', uz: 'Rekvizitlar', en: 'Company details' },
  'ftr.privacy': { ru: 'Политика конфиденциальности', uz: 'Maxfiylik siyosati', en: 'Privacy policy' },
  'ftr.offer': { ru: 'Публичная оферта', uz: 'Ommaviy oferta', en: 'Public offer' },
  'ftr.address': {
    ru: 'Ташкент, ул. Кори Ниёзий, 72',
    uz: 'Toshkent, Qori Niyoziy ko‘chasi, 72',
    en: '72 Kori Niyoziy St, Tashkent',
  },

  // заголовки страниц
  // страница проектов (макет «Проекты»)
  'prj.crumbs': { ru: 'Навигация', uz: 'Navigatsiya', en: 'Breadcrumbs' },
  'prj.f.region': { ru: 'Регион', uz: 'Hudud', en: 'Region' },
  'prj.f.dir': { ru: 'Направление', uz: 'Yo‘nalish', en: 'Field' },
  'prj.f.fund': { ru: 'Финансирование', uz: 'Moliyalashtirish', en: 'Funding' },
  'prj.f.works': { ru: 'Работы', uz: 'Ishlar', en: 'Scope' },
  'prj.all.region': { ru: 'Все регионы', uz: 'Barcha hududlar', en: 'All regions' },
  'prj.all.dir': { ru: 'Все направления', uz: 'Barcha yo‘nalishlar', en: 'All fields' },
  'prj.all.fund': { ru: 'Любое финансирование', uz: 'Har qanday moliyalashtirish', en: 'Any funding' },
  'prj.search': { ru: 'Поиск по названию', uz: 'Nomi bo‘yicha qidirish', en: 'Search by name' },
  'prj.more': { ru: 'Подробнее', uz: 'Batafsil', en: 'Details' },
  'prj.empty': { ru: 'По выбранным фильтрам проектов нет.', uz: 'Tanlangan filtrlar bo‘yicha loyihalar yo‘q.', en: 'No projects match these filters.' },
  'prj.reset': { ru: 'Сбросить фильтры', uz: 'Filtrlarni tozalash', en: 'Reset filters' },
  'prj.more.btn': { ru: 'Показать ещё', uz: 'Yana ko‘rsatish', en: 'Show more' },
  'prj.shown': { ru: 'Показано {n} из {m}', uz: '{m} tadan {n} tasi ko‘rsatildi', en: 'Showing {n} of {m}' },
  'prj.cta1.title': { ru: 'Планируете проект?', uz: 'Loyiha rejalashtiryapsizmi?', en: 'Planning a project?' },
  'prj.cta1.text': { ru: 'Расскажите о задаче, подготовим предложение по каждому этапу.', uz: 'Vazifa haqida aytib bering — har bir bosqich bo‘yicha taklif tayyorlaymiz.', en: 'Tell us about the task and we will prepare a proposal for every stage.' },
  'prj.cta1.link': { ru: 'Оставить заявку', uz: 'Ariza qoldirish', en: 'Send a request' },
  'prj.cta2.title': { ru: 'Хотите участвовать в проектах?', uz: 'Loyihalarda ishtirok etmoqchimisiz?', en: 'Want to work on our projects?' },
  'prj.cta2.text': { ru: 'Ищем проектировщиков, гидравликов и инженеров надзора.', uz: 'Loyihachilar, gidravliklar va nazorat muhandislarini izlaymiz.', en: 'We are looking for designers, hydraulic and supervision engineers.' },
  'prj.cta2.link': { ru: 'Вакансии', uz: 'Vakansiyalar', en: 'Vacancies' },
  'page.services': { ru: 'Наши услуги', uz: 'Xizmatlarimiz', en: 'Our services' },
  'page.services.text': { ru: 'От первого замера до запуска объекта.', uz: 'Birinchi o‘lchovdan ishga tushirishgacha.', en: 'From the first survey to commissioning.' },
  'page.why': { ru: 'Почему нам доверяют', uz: 'Nega bizga ishonishadi', en: 'Why clients trust us' },
  'page.career': { ru: 'Карьера', uz: 'Karyera', en: 'Careers' },
  'page.career.text': {
    ru: 'Ищем инженеров, которые хотят видеть свои проекты построенными.',
    uz: 'Loyihalari qurilganini ko‘rishni istagan muhandislarni izlaymiz.',
    en: 'We look for engineers who want to see their designs built.',
  },
  'page.blog': { ru: 'Блог', uz: 'Blog', en: 'Blog' },
  'page.blog.text': { ru: 'Простыми словами о проектировании водных систем.', uz: 'Suv tizimlarini loyihalash haqida oddiy tilda.', en: 'Water engineering in plain words.' },
  'page.contacts': { ru: 'Контакты', uz: 'Aloqa', en: 'Contact' },
  'page.contacts.text': {
    ru: 'Позвоните или оставьте заявку — ответим в течение рабочего дня.',
    uz: 'Qo‘ng‘iroq qiling yoki ariza qoldiring — ish kuni davomida javob beramiz.',
    en: 'Call us or send a request — we reply within one business day.',
  },

  // о компании — по макету «О компании»
  'ab.title1': { ru: 'Инжиниринг, которому', uz: 'Shaharlar ishonadigan', en: 'Engineering that' },
  'ab.title2': { ru: 'доверяют города', uz: 'muhandislik', en: 'cities trust' },
  'ab.lead': {
    ru: 'Water Engineering-Pro проектирует системы водоснабжения и канализации для городов Узбекистана с 2020 года.',
    uz: 'Water Engineering-Pro 2020-yildan beri O‘zbekiston shaharlari uchun suv ta’minoti va kanalizatsiya tizimlarini loyihalaydi.',
    en: 'Since 2020 Water Engineering-Pro has been designing water supply and sewerage systems for the cities of Uzbekistan.',
  },
  'ab.who': { ru: 'Кто мы', uz: 'Biz kimmiz', en: 'Who we are' },
  'ab.who.lead1': {
    ru: 'Water Engineering-Pro (WEP) основана в 2020 году и специализируется на водоснабжении, канализации и очистке сточных вод.',
    uz: 'Water Engineering-Pro (WEP) 2020-yilda tashkil etilgan va suv ta’minoti, kanalizatsiya hamda oqova suvlarni tozalashga ixtisoslashgan.',
    en: 'Water Engineering-Pro (WEP) was founded in 2020 and specialises in water supply, sewerage and wastewater treatment.',
  },
  'ab.who.lead2': {
    ru: 'Компания сопровождает проекты от подготовки ТЭО до авторского и технического надзора.',
    uz: 'Kompaniya loyihalarni TIA tayyorlashdan mualliflik va texnik nazoratgacha olib boradi.',
    en: 'The company supports projects from the feasibility study to designer and technical supervision.',
  },
  'ab.who.p1': {
    ru: 'WEP имеет опыт работы над инфраструктурными проектами в Узбекистане, финансируемыми международными финансовыми институтами. Эти проекты охватывают строительство и модернизацию систем водоснабжения и водоотведения.',
    uz: 'WEP O‘zbekistonda xalqaro moliya institutlari tomonidan moliyalashtiriladigan infratuzilma loyihalarida tajribaga ega. Bu loyihalar suv ta’minoti va oqova suv tizimlarini qurish hamda modernizatsiya qilishni qamrab oladi.',
    en: 'WEP has experience on infrastructure projects in Uzbekistan financed by international financial institutions. These projects cover the construction and modernisation of water supply and wastewater systems.',
  },
  'ab.who.p2': {
    ru: 'Проектируем по нормам Узбекистана и требованиям международных финансовых институтов. Работаем по условиям контрактов FIDIC и готовим экологические разделы по стандартам банков.',
    uz: 'O‘zbekiston normalari va xalqaro moliya institutlari talablari bo‘yicha loyihalaymiz. FIDIC shartnomalari shartlari asosida ishlaymiz va ekologik bo‘limlarni banklar standartlari bo‘yicha tayyorlaymiz.',
    en: 'We design to Uzbek codes and the requirements of international financial institutions, work under FIDIC contract terms and prepare environmental sections to bank standards.',
  },
  'ab.st.years': { ru: 'лет опыта\nнашей команды', uz: 'yillik jamoa\ntajribasi', en: 'years of team\nexperience' },
  'ab.st.dirs': { ru: 'направлений\nинжиниринга', uz: 'muhandislik\nyo‘nalishi', en: 'engineering\nservices' },
  'ab.st.km': { ru: 'водовода\nпод нашим надзором', uz: 'suv quvuri\nnazoratimiz ostida', en: 'of water main\nunder our supervision' },
  'ab.st.people': { ru: 'жителей получат\nводу к 2045 году', uz: 'aholi 2045-yilga\nqadar suv oladi', en: 'residents will get\nwater by 2045' },
  'ab.u.km': { ru: 'км', uz: 'km', en: 'km' },
  'ab.u.k': { ru: 'тыс.', uz: 'ming', en: 'K' },
  'ab.adv': { ru: 'Наши преимущества', uz: 'Afzalliklarimiz', en: 'Why us' },
  'ab.adv.text': {
    ru: 'Почему заказчики доверяют нам объекты, которые финансируют международные банки.',
    uz: 'Nega buyurtmachilar xalqaro banklar moliyalashtiradigan obyektlarni bizga ishonib topshiradi.',
    en: 'Why clients trust us with projects financed by international banks.',
  },
  'ab.adv.1.t': { ru: 'Один подрядчик', uz: 'Bitta pudratchi', en: 'One contractor' },
  'ab.adv.1.p': {
    ru: 'Ведём объект от изысканий до запуска: один договор и одна ответственность за результат.',
    uz: 'Obyektni qidiruvdan ishga tushirishgacha olib boramiz: bitta shartnoma va natija uchun bitta mas’uliyat.',
    en: 'We take a project from surveys to start-up: one contract and one point of responsibility.',
  },
  'ab.adv.2.t': { ru: 'Инженерная экспертиза', uz: 'Muhandislik ekspertizasi', en: 'Engineering expertise' },
  'ab.adv.2.p': {
    ru: 'Решения подкреплены расчётами и моделированием, а не догадками. Проект проходит экспертизу с первого раза.',
    uz: 'Yechimlar taxminlarga emas, hisob-kitob va modellashtirishga asoslanadi. Loyiha ekspertizadan birinchi marta o‘tadi.',
    en: 'Decisions rest on calculation and modelling, not guesswork. Designs pass review the first time.',
  },
  'ab.adv.3.t': { ru: 'Оптимизация затрат', uz: 'Xarajatlarni optimallashtirish', en: 'Cost optimisation' },
  'ab.adv.3.p': {
    ru: 'Подбираем диаметры и оборудование так, чтобы город не переплачивал ни за стройку, ни за эксплуатацию.',
    uz: 'Diametr va uskunalarni shahar qurilish uchun ham, ekspluatatsiya uchun ham ortiqcha to‘lamaydigan qilib tanlaymiz.',
    en: 'We size pipes and equipment so the city overpays neither for construction nor for operation.',
  },
  'ab.adv.4.t': { ru: 'Контроль качества', uz: 'Sifat nazorati', en: 'Quality control' },
  'ab.adv.4.p': {
    ru: 'Авторский и технический надзор: на объекте проверяем, что построено ровно по проекту.',
    uz: 'Mualliflik va texnik nazorat: obyektda aynan loyiha bo‘yicha qurilganini tekshiramiz.',
    en: 'Designer and technical supervision: on site we check it is built exactly to design.',
  },
  'ab.adv.5.t': { ru: 'Стандарты FIDIC и МФИ', uz: 'FIDIC va XMI standartlari', en: 'FIDIC and IFI standards' },
  'ab.adv.5.p': {
    ru: 'Работаем по требованиям Всемирного банка, ADB и AFD. Документы принимают без доработок.',
    uz: 'Jahon banki, ADB va AFD talablari bo‘yicha ishlaymiz. Hujjatlar qayta ishlashsiz qabul qilinadi.',
    en: 'We work to World Bank, ADB and AFD requirements. Documents are accepted without rework.',
  },
  'ab.adv.6.t': { ru: 'Сроки по графику', uz: 'Muddatlar jadval bo‘yicha', en: 'On schedule' },
  'ab.adv.6.p': {
    ru: 'У каждого этапа понятный срок. Заказчик всегда видит, на каком шаге сейчас проект.',
    uz: 'Har bir bosqichning aniq muddati bor. Buyurtmachi loyiha qaysi bosqichda ekanini doim ko‘radi.',
    en: 'Every stage has a clear deadline. The client always sees where the project stands.',
  },
  'ab.team': { ru: 'Наша команда', uz: 'Jamoamiz', en: 'Our team' },
  'ab.team.prev': { ru: 'Назад', uz: 'Orqaga', en: 'Previous' },
  'ab.team.next': { ru: 'Вперёд', uz: 'Oldinga', en: 'Next' },
  'ab.mission': { ru: 'Наша миссия', uz: 'Missiyamiz', en: 'Our mission' },
  'ab.mission.1': {
    ru: 'Проектируем системы, которые десятилетиями дают городам чистую воду,',
    uz: 'Shaharlarga o‘n yillar davomida toza suv beradigan tizimlarni loyihalaymiz,',
    en: 'We design systems that give cities clean water for decades',
  },
  'ab.mission.2': { ru: 'а людям надёжную инфраструктуру', uz: 'odamlarga esa ishonchli infratuzilmani', en: 'and people reliable infrastructure' },
  'ab.path': { ru: 'Путь нашего развития', uz: 'Rivojlanish yo‘limiz', en: 'How we grew' },
  'ab.path.lead': {
    ru: 'Мы начинали с небольших проектов сетей водоснабжения. Личный подход к каждому заказчику и инженерная ответственность остались с нами до сих пор.',
    uz: 'Biz kichik suv ta’minoti tarmoqlari loyihalaridan boshlaganmiz. Har bir buyurtmachiga shaxsiy yondashuv va muhandislik mas’uliyati hozirgacha biz bilan.',
    en: 'We started with small water network projects. A personal approach to every client and engineering responsibility have stayed with us ever since.',
  },
  'ab.path.text': {
    ru: 'За несколько лет команда выросла, а проекты стали масштабнее: водоснабжение районов, канализация городов, очистные сооружения и мастер-планы для целых областей.',
    uz: 'Bir necha yil ichida jamoa o‘sdi, loyihalar kengaydi: tumanlar suv ta’minoti, shaharlar kanalizatsiyasi, tozalash inshootlari va butun viloyatlar uchun bosh rejalar.',
    en: 'Within a few years the team grew and projects scaled up: district water supply, city sewerage, treatment plants and master plans for whole regions.',
  },
  'ab.tl.2020': { ru: 'Регистрация компании, свидетельство № 839959.', uz: 'Kompaniya ro‘yxatdan o‘tdi, guvohnoma № 839959.', en: 'Company registered, certificate No. 839959.' },
  'ab.tl.2021': { ru: 'Первые проекты по программе Всемирного банка.', uz: 'Jahon banki dasturi bo‘yicha ilk loyihalar.', en: 'First projects under a World Bank programme.' },
  'ab.tl.2023': { ru: 'Мастер-планы и ТЭО питьевого водоснабжения с AFD.', uz: 'AFD bilan ichimlik suvi bosh rejalari va TIA.', en: 'Drinking water master plans and feasibility studies with AFD.' },
  'ab.tl.2024': { ru: 'Надзор за строительством 33 км водовода в Янгиере.', uz: 'Yangiyerda 33 km suv quvuri qurilishi ustidan nazorat.', en: 'Supervision of a 33 km water main in Yangiyer.' },
  'ab.tl.2025': { ru: 'Бессрочная лицензия Минстроя № 744871.', uz: 'Qurilish vazirligining muddatsiz litsenziyasi № 744871.', en: 'Permanent Ministry of Construction licence No. 744871.' },
  'ab.lic': { ru: 'Лицензия и реквизиты', uz: 'Litsenziya va rekvizitlar', en: 'Licence & details' },
  'ab.lic.name': { ru: 'Юридическое наименование', uz: 'Yuridik nomi', en: 'Legal name' },
  'ab.lic.reg': { ru: 'Регистрация', uz: 'Ro‘yxatdan o‘tish', en: 'Registration' },
  'ab.lic.no': { ru: 'Лицензия', uz: 'Litsenziya', en: 'Licence' },
  'ab.lic.by': { ru: 'Выдана', uz: 'Bergan organ', en: 'Issued by' },
  // согласие на cookie
  'ck.title': { ru: 'Файлы cookie', uz: 'Cookie fayllari', en: 'Cookies' },
  'ck.text': {
    ru: 'Мы используем cookie, чтобы сайт работал, а с вашего согласия — чтобы собирать обезличенную статистику и улучшать сайт. Необязательные cookie можно отклонить или выбрать в настройках.',
    uz: 'Sayt ishlashi uchun cookie fayllaridan foydalanamiz, roziligingiz bilan esa anonim statistika to‘plab, saytni yaxshilaymiz. Majburiy bo‘lmagan cookie’larni rad etishingiz yoki sozlamalarda tanlashingiz mumkin.',
    en: 'We use cookies to make the site work and, with your consent, to collect anonymous statistics and improve it. You can reject optional cookies or choose them in the settings.',
  },
  'ck.accept': { ru: 'Принять все', uz: 'Barchasini qabul qilish', en: 'Accept all' },
  'ck.reject': { ru: 'Только необходимые', uz: 'Faqat zarurlari', en: 'Necessary only' },
  'ck.settings': { ru: 'Настройки cookie', uz: 'Cookie sozlamalari', en: 'Cookie settings' },
  'ck.closeBanner': { ru: 'Закрыть — оставить только необходимые cookie', uz: 'Yopish — faqat zarur cookie’lar', en: 'Close — keep necessary cookies only' },
  'ck.intro': {
    ru: 'Выберите, какие cookie разрешить. Изменить выбор можно в любой момент по ссылке «Настройки cookie» внизу страницы.',
    uz: 'Qaysi cookie’larga ruxsat berishni tanlang. Tanlovni istalgan vaqtda sahifa pastidagi «Cookie sozlamalari» havolasi orqali o‘zgartirish mumkin.',
    en: 'Choose which cookies to allow. You can change your choice at any time via “Cookie settings” at the bottom of the page.',
  },
  'ck.always': { ru: 'Всегда включены', uz: 'Doim yoqilgan', en: 'Always on' },
  'ck.save': { ru: 'Сохранить выбор', uz: 'Tanlovni saqlash', en: 'Save choice' },
  'ck.necessary': { ru: 'Необходимые', uz: 'Zarur', en: 'Necessary' },
  'ck.necessary.text': {
    ru: 'Нужны, чтобы сайт работал: язык, выбор по cookie, отправка форм. Отключить их нельзя.',
    uz: 'Sayt ishlashi uchun kerak: til, cookie tanlovi, shakllarni yuborish. Ularni o‘chirib bo‘lmaydi.',
    en: 'Required for the site to work: language, your cookie choice, sending forms. They cannot be turned off.',
  },
  'ck.analytics': { ru: 'Аналитические', uz: 'Analitik', en: 'Analytics' },
  'ck.analytics.text': {
    ru: 'Обезличенная статистика: какие страницы открывают и откуда приходят. Помогают нам улучшать сайт.',
    uz: 'Anonim statistika: qaysi sahifalar ochiladi va tashrif qayerdan keladi. Saytni yaxshilashga yordam beradi.',
    en: 'Anonymous statistics: which pages are opened and where visitors come from. They help us improve the site.',
  },
  'ck.marketing': { ru: 'Маркетинговые', uz: 'Marketing', en: 'Marketing' },
  'ck.marketing.text': {
    ru: 'Нужны для показа рекламы и оценки рекламных кампаний на других сайтах.',
    uz: 'Boshqa saytlarda reklama ko‘rsatish va reklama kampaniyalarini baholash uchun kerak.',
    en: 'Used to show ads and measure advertising campaigns on other sites.',
  },
}

export function t(key) {
  const e = dict[key]
  if (!e) return key
  return e[i18n.locale] || e.ru
}
