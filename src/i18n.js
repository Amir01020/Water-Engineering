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
  'home.about.lead': {
    ru: 'Проектируем водопровод, канализацию и очистные сооружения для городов Узбекистана — и ведём объект от первого замера до запуска.',
    uz: 'O‘zbekiston shaharlari uchun suv quvuri, kanalizatsiya va tozalash inshootlarini loyihalaymiz — obyektni birinchi o‘lchovdan ishga tushguncha olib boramiz.',
    en: 'We design water supply, sewerage and treatment plants for the cities of Uzbekistan — and stay with each project from the first survey to start-up.',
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
  'h.why.title': { ru: 'Почему выбирают', uz: 'Nega bizni', en: 'Why clients choose' },
  'h.why.accent': { ru: 'нас.', uz: 'tanlashadi.', en: 'us.' },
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
  'h.prt.title1': { ru: 'Нам доверяют', uz: 'Bizga soha', en: 'Trusted by' },
  'h.prt.title2': { ru: 'лидеры отрасли.', uz: 'yetakchilari ishonadi.', en: 'industry leaders.' },
  'h.prt.count': {
    ru: 'международных банков, инженерных компаний и государственных заказчиков',
    uz: 'xalqaro banklar, muhandislik kompaniyalari va davlat buyurtmachilari',
    en: 'international banks, engineering firms and public clients',
  },
  'h.prt.join': { ru: 'Стать партнёром', uz: 'Hamkor bo‘lish', en: 'Become a partner' },
  'h.prt.hint': { ru: 'Наведите на логотип, чтобы увидеть его в цвете', uz: 'Rangli ko‘rish uchun logotip ustiga olib boring', en: 'Hover a logo to see it in colour' },

  // цифры
  'unit.plus': { ru: '+', uz: '+', en: '+' },
  'unit.k': { ru: ' тыс.', uz: ' ming', en: 'K' },
  'unit.km': { ru: '+ км', uz: '+ km', en: '+ km' },
  'unit.m3k': { ru: ' тыс. м³', uz: ' ming m³', en: 'K m³' },
  'stat.years': { ru: 'лет проектируем водные системы', uz: 'yil suv tizimlarini loyihalaymiz', en: 'years designing water systems' },
  'stat.people': { ru: 'жителей получат чистую воду', uz: 'aholi toza suv oladi', en: 'residents will get clean water' },
  'stat.km': { ru: 'сетей водопровода и канализации', uz: 'suv va kanalizatsiya tarmoqlari', en: 'of water and sewer networks' },
  'stat.m3': { ru: 'в сутки — мощность очистных', uz: 'sutkada — tozalash quvvati', en: 'per day of treatment capacity' },

  // заявка и подвал
  'hdr.cta': { ru: 'Связаться', uz: 'Bog‘lanish', en: 'Contact' },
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
  'page.projects': { ru: 'Наши проекты', uz: 'Loyihalarimiz', en: 'Our projects' },
  'page.projects.text': {
    ru: 'Водопроводы, канализация и очистные сооружения по всему Узбекистану.',
    uz: 'O‘zbekiston bo‘ylab suv quvurlari, kanalizatsiya va tozalash inshootlari.',
    en: 'Water mains, sewerage and treatment plants across Uzbekistan.',
  },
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

  // о компании
  'about.title': { ru: 'О компании', uz: 'Kompaniya haqida', en: 'About' },
  'about.caption': { ru: 'Расчёт, ответственность, результат', uz: 'Hisob, mas’uliyat, natija', en: 'Calculation, responsibility, result' },
  'about.belief': {
    ru: 'Мы считаем, что хорошая система водоснабжения начинается с точного расчёта и честного диалога с заказчиком.',
    uz: 'Yaxshi suv ta’minoti tizimi aniq hisob va buyurtmachi bilan ochiq muloqotdan boshlanadi, deb hisoblaymiz.',
    en: 'We believe a good water system starts with precise calculation and an honest dialogue with the client.',
  },
  'about.label': { ru: 'О нас', uz: 'Biz haqimizda', en: 'About us' },
  'about.statement': {
    ru: 'Water Engineering-Pro — инжиниринговая компания из Ташкента. Проектируем водоснабжение, канализацию и очистные сооружения для городов Узбекистана.',
    uz: 'Water Engineering-Pro — Toshkentdagi muhandislik kompaniyasi. O‘zbekiston shaharlari uchun suv ta’minoti, kanalizatsiya va tozalash inshootlarini loyihalaymiz.',
    en: 'Water Engineering-Pro is an engineering firm from Tashkent. We design water supply, sewerage and treatment plants for the cities of Uzbekistan.',
  },
  'about.body': {
    ru: 'Компания работает с 2020 года по бессрочной лицензии Министерства строительства и ЖКХ. Мы ведём проекты для Всемирного банка, Азиатского банка развития, AFD и государственных заказчиков: от изысканий и ТЭО до надзора на стройке. Каждое решение проверяем расчётом и моделированием — пока оно не сойдётся.',
    uz: 'Kompaniya 2020-yildan Qurilish va uy-joy kommunal xo‘jaligi vazirligining muddatsiz litsenziyasi asosida ishlaydi. Jahon banki, Osiyo taraqqiyot banki, AFD va davlat buyurtmachilari uchun loyihalarni qidiruvdan qurilish nazoratigacha olib boramiz.',
    en: 'Since 2020 we have worked under a permanent licence from the Ministry of Construction. We deliver projects for the World Bank, ADB, AFD and public clients — from surveys and feasibility studies to site supervision. Every decision is checked by calculation and modelling until it adds up.',
  },
  'about.numbers': { ru: 'В цифрах', uz: 'Raqamlarda', en: 'In numbers' },
  'about.team.label': { ru: 'Команда', uz: 'Jamoa', en: 'Our team' },
  'about.team.title': {
    ru: 'Люди, которые проектируют воду для городов.',
    uz: 'Shaharlar uchun suvni loyihalaydigan odamlar.',
    en: 'The people who design water for cities.',
  },
  'about.team.all': { ru: 'Все', uz: 'Barchasi', en: 'All' },
  'about.team.lead': { ru: 'Руководство', uz: 'Rahbariyat', en: 'Leadership' },
  'about.team.eng': { ru: 'Инженеры', uz: 'Muhandislar', en: 'Engineers' },
  'about.team.exp': { ru: 'Эксперты', uz: 'Ekspertlar', en: 'Specialists' },
  'about.license': { ru: 'Лицензия и реквизиты', uz: 'Litsenziya va rekvizitlar', en: 'Licence & details' },
  'about.partners': { ru: 'Партнёры и клиенты', uz: 'Hamkorlar va mijozlar', en: 'Partners & clients' },
}

export function t(key) {
  const e = dict[key]
  if (!e) return key
  return e[i18n.locale] || e.ru
}
