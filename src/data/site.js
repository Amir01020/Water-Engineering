export const site = {
  name: 'Water Engineering-Pro',
  short: 'WEP',
  legalName: 'WATER ENGINEERING-PRO LTD.',
  registration: '30.04.2020, № 839959',
  license: '№ 744871 от 29.04.2025 (бессрочная)',
  licenseIssuer: 'Министерство строительства и ЖКХ Республики Узбекистан',
  phone: '+998 97 423 78 99',
  phoneHref: 'tel:+998974237899',
  // TODO: уточнить у клиента e-mail — на текущем сайте он не указан
  email: 'info@watereng.pro',
  address: 'Ташкент, ул. Қори Ниёзий, 72',
  // части адреса для страницы контактов (район — как в подвале и макете «Контакты»)
  city: 'Ташкент',
  district: 'Мирзо-Улугбекский район',
  street: 'ул. Қори Ниёзий, 72',
  landmark: 'Ориентир: СМИ / Silk96',
  hours: 'Пн–Пт, 9:00–18:00',
  mapUrl: 'https://yandex.uz/maps/?text=%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82%2C%20%D1%83%D0%BB.%20%D0%9A%D0%BE%D1%80%D0%B8%20%D0%9D%D0%B8%D1%91%D0%B7%D0%B8%D0%B9%2C%2072',
  coords: '41.3245° N · 69.2870° E',
  // на текущем сайте компании есть только LinkedIn; Instagram и Telegram добавить, когда клиент пришлёт ссылки
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/water-engineering-pro-ltd' },
  ],
}

export const nav = [
  { to: '/projects', key: 'nav.projects', label: 'Проекты' },
  { to: '/services', key: 'nav.services', label: 'Услуги' },
  { to: '/about', key: 'nav.about', label: 'О компании' },
  { to: '/career', key: 'nav.career', label: 'Карьера' },
  { to: '/blog', key: 'nav.blog', label: 'Блог' },
  { to: '/contacts', key: 'nav.contacts', label: 'Контакты' },
]

export const advantages = [
  { no: 'Первое', title: 'Всё в одних руках', text: 'Изыскания, проект и надзор — один договор и одна команда, которая за всё отвечает.', photo: '/images/why/1-team.jpg' },
  { no: 'Второе', title: 'Всё проверено расчётом', text: 'Каждое решение проверяем расчётом и моделью ещё до начала стройки.', photo: '/images/why/2-calc.jpg' },
  { no: 'Третье', title: 'Без лишних затрат', text: 'Не закладываем лишнего: экономим и на стройке, и на содержании объекта.', photo: '/images/why/3-pipes.jpg' },
  { no: 'Четвёртое', title: 'Контроль на стройке', text: 'Следим на объекте, чтобы построили точно по проекту.', photo: '/images/why/4-site.jpg' },
  { no: 'Пятое', title: 'Международные стандарты', text: 'Работаем по правилам Всемирного банка, АБР, AFD и FIDIC — проект пройдёт проверку банка.', photo: '/images/why/5-plant.jpg' },
]

export const process = [
  { no: '01', title: 'Изыскания', text: 'Топография, геология, обследование существующих сетей и сооружений.' },
  { no: '02', title: 'ТЭО', text: 'Варианты решений, CAPEX/OPEX, финансово-экономическая модель.' },
  { no: '03', title: 'Проект', text: 'ПСД, детальное проектирование, гидравлика, SCADA, сметы.' },
  { no: '04', title: 'Тендер', text: 'Тендерная документация по правилам ВБ, АБР, ФАР, ЕБРР и FIDIC.' },
  { no: '05', title: 'Надзор', text: 'Авторский и технический надзор до ввода объекта в эксплуатацию.' },
]
