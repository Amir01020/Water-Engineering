// Отрезки путеводной линии на главной — по макету «Главная.svg» и отметкам заказчика:
// рядом с текстом отрезок идёт от верха первой строки до низа последней.
export function homeGuide({ root, q, box, text, px, vline, beside, lo, X0, narrow, R, page, headerH }) {
  const title = q('.hero__title')
  const hero = q('.hero')
  if (!title || !hero) return {}
  const lines = []
  const zones = []
  const T = box(title)

  // 0. Шапка: короткий отрезок у бургера — от верха страницы до низа шапки
  lines.push({ pts: vline(X0, 0, headerH), hero: true, gated: true, introLen: headerH })

  // 1. Первый экран: вдоль заголовка вниз, через низ экрана — до заголовка «О компании»
  const aboutTitle = q('.about__title')
  lines.push({ pts: vline(X0, T.y, aboutTitle ? box(aboutTitle).b + 8 : box(hero).b), hero: true, gated: true, introLen: T.h })

  // 2. «О компании»: в промежутке между колонками — от верха текста до черты под «Подробнее о компании»
  const lead = q('.about__text .lead')
  if (lead) {
    const L = text(lead)
    const more = q('.about__text .link-line')
    lines.push({ pts: vline(beside(lead, 31), L.y, more ? box(more).b : L.b) })
  }

  // 3. Услуги: рядом с подзаголовком, ровно по высоте текста
  const hsLead = q('.hs-lead')
  if (hsLead) {
    const L = text(hsLead)
    lines.push({ pts: vline(beside(hsLead, 24), L.y, L.b) })
  }

  // 4. Проекты: от линии под заголовком прямо вниз по промежутку между карточками — без поворотов,
  //    до низа последнего ряда. Если промежутки рядов немного смещены, берём общую для них полосу
  //    (на узком экране — по левому полю)
  const hpHead = q('.hp-head')
  const rows = [...root.querySelectorAll('.hp-row')]
  if (hpHead && rows.length) {
    const H = box(hpHead)
    // промежуток между карточками ряда: [правый край левой, левый край правой]
    const gap = (row) => {
      const big = q('.pt--big', row)
      const small = q('.pt:not(.pt--big)', row)
      if (!big || !small) return null
      const B = box(big)
      const S = box(small)
      if (Math.abs(B.y - S.y) > 2) return null // не в один ряд
      const cards = [...row.children].map(box).sort((a, b) => a.x - b.x)
      // ищем промежуток, у которого с одной стороны большой проект
      for (let i = 1; i < cards.length; i++) {
        const l = cards[i - 1]
        const r = cards[i]
        if (l.el === big || r.el === big) return [l.r, r.x]
      }
      return null
    }
    let x = X0
    if (!narrow) {
      let lo2 = -Infinity
      let hi2 = Infinity
      for (const row of rows) {
        const g = gap(row)
        if (!g) { lo2 = Infinity; break }
        lo2 = Math.max(lo2, g[0])
        hi2 = Math.min(hi2, g[1])
      }
      if (lo2 < hi2) x = px((lo2 + hi2) / 2)
      else { const g = gap(rows[0]); if (g) x = px((g[0] + g[1]) / 2) }
    }
    const target = { el: hpHead, ox: `${(((x - H.x) / H.w) * 100).toFixed(2)}%`, at: 'start' }
    lines.push({ pts: vline(x, H.b - 1, box(rows[rows.length - 1]).b), target })
  }

  // 4а. «Почему мы»: как у «О компании» — по левому полю вдоль заголовка прямо вниз до уровня верхней линии
  //     сетки. Когда линия дотронулась, сетка прорисовывается от левого края. Рядом с подводкой справа —
  //     отрезок по высоте текста, как у подзаголовка «Услуг»
  const hwTitle = q('.hw-title')
  const hwGrid = q('.hw-grid')
  if (hwTitle && hwGrid) {
    const Tt = text(hwTitle)
    lines.push({ pts: vline(X0, Tt.y, box(hwGrid).y), target: { el: hwGrid, ox: '0%' } })
  }
  const hwLead = q('.hw-lead')
  if (hwLead && !narrow) {
    const L = text(hwLead)
    lines.push({ pts: vline(beside(hwLead, 24), L.y, L.b) })
  }

  // 5. Команда: из нижней части фото (белая) вниз, рядом с правым текстом (синяя) — до его последней строки
  const pin = q('.ht-pin')
  const htText = q('.ht-text')
  const htLeft = q('.ht-foot > div')
  if (pin && htText) {
    const P = box(pin)
    const Tx = text(htText)
    const minLeft = htLeft ? box(htLeft).r + 16 : lo + 12
    const x = beside(htText, 32, minLeft)
    if (narrow) lines.push({ pts: vline(x, box(q('.ht-foot')).y, Tx.b) })
    else {
      const stageH = q('.ht-stage')?.clientHeight || window.innerHeight
      zones.push({ x: 0, y: P.b - stageH, w: R.width, h: stageH, c: 'white' })
      lines.push({ pts: vline(x, P.b - stageH * 0.25, Tx.b) })
    }
  }

  // 6. Блог → заявка в подвале: по левому полю до низа кнопки «Связаться с нами»; на тёмной панели — светло-синяя
  const blog = q('.home-blog')
  const btn = q('.cta__btn', page)
  const ctaL = q('.cta__l', page)
  if (blog && btn) {
    if (ctaL) { const C = box(ctaL); zones.push({ x: C.x, y: C.y, w: C.w, h: C.h, c: 'soft' }) }
    lines.push({ pts: vline(px(box(btn).x - 14), box(blog).y, box(btn).b) })
  }

  return { lines, zones, heroBottom: box(hero).b }
}
