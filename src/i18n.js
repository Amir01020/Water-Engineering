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
  'svc.psd': { ru: 'Проектная документация', uz: 'Loyiha hujjatlari', en: 'Design documentation' },
  'svc.tender': { ru: 'Тендерная документация', uz: 'Tender hujjatlari', en: 'Tender documents' },
  'svc.feasibility': { ru: 'ТЭО', uz: 'TIA (texnik-iqtisodiy asos)', en: 'Feasibility studies' },
  'svc.detailed': { ru: 'Детальное проектирование', uz: 'Batafsil loyihalash', en: 'Detailed design' },
  'svc.hydraulic': { ru: 'Гидравлическое моделирование', uz: 'Gidravlik modellashtirish', en: 'Hydraulic modelling' },
  'svc.esia': { ru: 'Экология и социальные разделы', uz: 'Ekologiya va ijtimoiy bo‘limlar', en: 'Environmental & social' },
  'svc.survey': { ru: 'Изыскания', uz: 'Qidiruv ishlari', en: 'Surveys' },
  'svc.scada': { ru: 'Системы SCADA', uz: 'SCADA tizimlari', en: 'SCADA systems' },
  'svc.supervision': { ru: 'Авторский и технический надзор', uz: 'Mualliflik va texnik nazorat', en: 'Site supervision' },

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
    ru: 'Water Engineering-Pro проектирует системы водоснабжения, канализации и очистки сточных вод — от изысканий и ТЭО до технического надзора на площадке.',
    uz: 'Water Engineering-Pro suv ta’minoti, kanalizatsiya va oqova suvlarni tozalash tizimlarini loyihalaydi — qidiruv va TIAdan qurilish nazoratigacha.',
    en: 'Water Engineering-Pro designs water supply, sewerage and wastewater treatment systems — from surveys and feasibility studies to site supervision.',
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
  'h.svc.title1': { ru: 'Полный цикл', uz: 'Muhandislikning', en: 'Full-cycle' },
  'h.svc.title2': { ru: 'инжиниринга', uz: 'to‘liq sikli', en: 'engineering' },
  'h.svc.text': {
    ru: 'Девять услуг, одна команда. Ведём объект от изысканий и ТЭО до рабочего проекта, надзора и запуска.',
    uz: 'To‘qqiz xizmat, bitta jamoa. Obyektni qidiruv va TIAdan ishchi loyiha, nazorat va ishga tushirishgacha olib boramiz.',
    en: 'Nine services, one team. We take a project from surveys and feasibility to detailed design, supervision and start-up.',
  },
  'h.prj.all': { ru: 'Все проекты', uz: 'Barcha loyihalar', en: 'All projects' },
  'h.why.title': { ru: 'Почему выбирают', uz: 'Nega bizni', en: 'Why clients choose' },
  'h.why.accent': { ru: 'нас.', uz: 'tanlashadi.', en: 'us.' },
  'h.why.text': {
    ru: 'Пять принципов, на которых держится каждый наш проект: от первой схемы до запуска объекта.',
    uz: 'Har bir loyihamiz tayanadigan besh tamoyil: birinchi sxemadan obyekt ishga tushguncha.',
    en: 'Five principles behind every project we do — from the first sketch to commissioning.',
  },
  'h.team.lead': {
    ru: 'Все компетенции для проекта любой сложности в одной команде, которая отвечает за результат.',
    uz: 'Har qanday murakkablikdagi loyiha uchun barcha mutaxassislar natijaga javob beradigan bitta jamoada.',
    en: 'Every skill a project of any complexity needs — in one team that answers for the result.',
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
  'cta.title': { ru: 'Обсудим ваш проект?', uz: 'Loyihangizni muhokama qilamizmi?', en: 'Let’s discuss your project' },
  'cta.text': {
    ru: 'Расскажите о задаче — ответим в течение рабочего дня.',
    uz: 'Vazifangiz haqida yozing — ish kuni davomida javob beramiz.',
    en: 'Tell us about the task — we reply within one business day.',
  },
  'cta.btn': { ru: 'Оставить заявку', uz: 'Ariza qoldirish', en: 'Send a request' },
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
