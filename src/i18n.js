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
  'prt.title': { ru: 'Партнёры', uz: 'Hamkorlar', en: 'Partners' },
  'prt.text': {
    ru: 'Международные финансовые институты, инженерные компании и операторы водного хозяйства.',
    uz: 'Xalqaro moliya institutlari, muhandislik kompaniyalari va suv xo‘jaligi operatorlari.',
    en: 'International financial institutions, engineering firms and water utility operators.',
  },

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
    ru: 'Water Engineering-Pro проектирует системы водоснабжения, канализации и очистки сточных вод.',
    uz: 'Water Engineering-Pro suv ta’minoti, kanalizatsiya va oqova suvlarni tozalash tizimlarini loyihalaydi.',
    en: 'Water Engineering-Pro designs water supply, sewerage and wastewater treatment systems.',
  },
  'ab.who.lead2': {
    ru: 'Работаем с государственными заказчиками и проектами, которые финансируют Всемирный банк, ADB и AFD.',
    uz: 'Davlat buyurtmachilari hamda Jahon banki, ADB va AFD moliyalashtiradigan loyihalar bilan ishlaymiz.',
    en: 'We work with public clients and on projects financed by the World Bank, ADB and AFD.',
  },
  'ab.who.p1': {
    ru: 'Команда ведёт объект целиком: изыскания, ТЭО, рабочий проект, тендерная документация, технический надзор и запуск. Так заказчик получает одного ответственного подрядчика на весь цикл.',
    uz: 'Jamoa obyektni to‘liq olib boradi: qidiruv, TIA, ishchi loyiha, tender hujjatlari, texnik nazorat va ishga tushirish. Buyurtmachi butun sikl uchun bitta mas’ul pudratchiga ega bo‘ladi.',
    en: 'The team runs the whole job: surveys, feasibility study, detailed design, tender documents, technical supervision and commissioning. The client gets one accountable contractor for the full cycle.',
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
}

export function t(key) {
  const e = dict[key]
  if (!e) return key
  return e[i18n.locale] || e.ru
}
