// Маленькие проекты в ряду съезжают вниз, пока ряд поднимается от 65% до 15% высоты экрана.
// Формула общая: по ней двигаются сами карточки (HomeProjects) и путеводная линия,
// которая во втором ряду идёт вплотную к ним (homeGuide).
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

export const slideOff = () => reduce.matches || window.innerWidth < 760

// на сколько маленькие могут съехать: до низа большого фото
export const slideMax = (row) =>
  Math.max(0, row.querySelector('.pt--big .pt__media').offsetHeight - row.querySelector('.hp-smalls .pt__media').offsetHeight)

export function slideOf(row) {
  if (slideOff()) return 0
  const vh = window.innerHeight
  const p = Math.min(1, Math.max(0, (vh * 0.65 - row.getBoundingClientRect().top) / (vh * 0.5)))
  return p * slideMax(row)
}
