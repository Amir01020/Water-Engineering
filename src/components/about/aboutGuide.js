// Отрезки путеводной линии на странице «О компании» — по макету «О компании.pdf».
// Рядом с текстом отрезок идёт от верха первой строки до низа последней.
export function aboutGuide({ q, box, text, px, vline, beside, X0, R, page }) {
  const lines = []
  const zones = []
  const triggers = []
  const near = (el, gap = 30) => {
    if (!el) return
    const L = text(el)
    lines.push({ pts: vline(beside(el, gap), L.y, L.b) })
  }

  // 1. По левому полю: от заголовка страницы мимо фото — до низа «Кто мы»
  const title = q('.ab-top__title')
  const who = q('.ab-who__title')
  if (title && who) lines.push({ pts: vline(X0, box(title).y, box(who).b) })

  // 2. Рядом с подводкой «Кто мы» (шкала над цифрами заполняется в самой странице)
  near(q('.ab-who__lead'))

  // 3. Рядом с пояснением к преимуществам
  near(q('.ab-adv__text'))

  // 4. От счётчика слайдера команды по центру вниз — к «Нашей миссии»
  const count = q('.ab-team__count')
  const label = q('.ab-mission__label')
  if (count && label) lines.push({ pts: vline(px(R.width / 2), box(count).b + 20, box(label).y - 14) })

  // 5. Путь развития: на тёмном фоне линия светло-синяя
  const path = q('.ab-path')
  if (path) { const P = box(path); zones.push({ x: 0, y: P.y, w: R.width, h: P.h, c: 'soft' }) }
  near(q('.ab-path__lead'))

  // 6. Рядом с описанием партнёров
  near(q('.prt__text'))

  // 7. Лицензия → заявка в подвале: по левому полю до низа кнопки «Связаться с нами»
  const lic = q('.ab-lic__title')
  const btn = q('.cta__btn', page)
  const ctaL = q('.cta__l', page)
  if (lic && btn) {
    if (ctaL) { const C = box(ctaL); zones.push({ x: C.x, y: C.y, w: C.w, h: C.h, c: 'soft' }) }
    lines.push({ pts: vline(px(box(btn).x - 14), box(lic).y, box(btn).b) })
  }

  return { lines, zones, triggers }
}
