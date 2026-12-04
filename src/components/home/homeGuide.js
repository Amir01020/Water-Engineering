import { slideMax, slideOf } from './projectsSlide'

// Отрезки путеводной линии на главной — по макету «Главная.svg» и отметкам заказчика:
// рядом с текстом отрезок идёт от верха первой строки до низа последней.
export function homeGuide({ root, q, box, text, px, vline, beside, lo, X0, narrow, R, page, headerH }) {
  const nums = q('.nums')
  const title = q('.hero__title')
  const hero = q('.hero')
  if (!nums || !title || !hero) return {}
  const lines = []
  const zones = []
  const T = box(title)

  // 0. Шапка: короткий отрезок у бургера — от верха страницы до низа шапки
  lines.push({ pts: vline(X0, 0, headerH), hero: true, gated: true, introLen: headerH })

  // 1. Первый экран: вдоль заголовка вниз, через низ экрана — до заголовка «О компании»
  const aboutTitle = q('.about__title')
  lines.push({ pts: vline(X0, T.y, aboutTitle ? box(aboutTitle).b + 8 : box(nums).y), hero: true, gated: true, introLen: T.h })

  // 2. «О компании»: в промежутке между колонками — от верха текста до черты под «Подробнее о компании»
  const lead = q('.about__text .lead')
  if (lead) {
    const L = text(lead)
    const more = q('.about__text .link-line')
    lines.push({ pts: vline(beside(lead, 31), L.y, more ? box(more).b : L.b) })
  }
  // сетка цифр прорисовывается слева направо, когда до неё дошла прокрутка
  ;[...nums.children].forEach((li, i) => li.style.setProperty('--d', `${(i * 0.18).toFixed(2)}s`))
  const triggers = [{ el: nums, y: box(nums).y, ox: '0%' }]

  // 3. Услуги: рядом с подзаголовком, ровно по высоте текста
  const hsLead = q('.hs-lead')
  if (hsLead) {
    const L = text(hsLead)
    lines.push({ pts: vline(beside(hsLead, 24), L.y, L.b) })
  }

  // 4. Проекты: от линии под заголовком вниз по промежутку между большим фото и маленькими — до второго ряда.
  //    Там поворачивает влево по верхнему краю маленьких проектов и спускается вплотную к их левому краю
  //    до низа карточки. Маленькие при прокрутке съезжают вниз — эта часть линии едет вместе с ними (follow)
  const hpHead = q('.hp-head')
  const rows = root.querySelectorAll('.hp-row')
  const row = rows[0]
  if (hpHead && row) {
    const H = box(hpHead)
    const big = q('.pt--big .pt__media', row)
    const smalls = q('.hp-smalls', row)
    let x = X0
    if (!narrow && big && smalls) {
      const B = box(big)
      const S = box(smalls)
      x = px(S.x > B.r ? (B.r + S.x) / 2 : (S.r + B.x) / 2)
    }
    const target = { el: hpHead, ox: `${(((x - H.x) / H.w) * 100).toFixed(2)}%`, at: 'start' }
    const row2 = rows[1]
    const sm = row2 && q('.hp-smalls', row2)
    if (!row2) lines.push({ pts: vline(x, H.b - 1, box(row).b), target })
    else if (narrow || !sm || box(sm).x > box(row2).x + 1) lines.push({ pts: vline(x, H.b - 1, box(row2).y), target })
    else {
      const top = box(row2).y - 1 // вплотную над фото (без сдвига)
      const left = box(sm).x - 1 // вплотную к левому краю
      lines.push({
        pts: [[x, Math.round(H.b - 1)], [x, top], [left, top], [left, top + 1 + sm.offsetHeight]],
        follow: { from: 1, dy: () => slideOf(row2), max: slideMax(row2) },
        target,
      })
    }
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

  return { lines, zones, triggers, heroBottom: box(hero).b }
}
