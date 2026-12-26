import { useLayoutEffect } from 'react'

// Pohyb na stránce: obsah a sekce se jemně objeví, když se dostanou do zorného pole.
// Skrytí před animací zapíná až tento skript (třída motion-ready na <html>), takže bez
// JavaScriptu, v předgenerovaných stránkách a při prefers-reduced-motion je vše hned vidět.
// Animuje se jen opacity a transform (žádné poskakování rozvržení).
const SECTIONS = 'main>section:not(.hero), main>footer'

export function useMotion(path, targets, groups) {
  useLayoutEffect(() => {
    const root = document.documentElement
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { root.classList.remove('motion-ready'); return undefined }
    const sections = [...document.querySelectorAll(SECTIONS)]
    const items = [...document.querySelectorAll(targets)]
    sections.forEach((element) => element.classList.add('sec'))
    items.forEach((element) => element.classList.add('reveal'))
    // Položky jedné skupiny nabíhají postupně; zpoždění má strop, aby dlouhé seznamy nečekaly.
    document.querySelectorAll(groups).forEach((group) => [...group.children].forEach((child, index) => child.style.setProperty('--d', `${Math.min(index, 5) * 70}ms`)))
    root.classList.add('motion-ready')
    // Po doběhnutí třídu reveal odebereme, aby nepřebíjela vlastní přechody prvku (např. při najetí myší).
    const settle = (element) => {
      const done = (event) => { if (event.target !== element || event.propertyName !== 'opacity') return; element.removeEventListener('transitionend', done); element.classList.remove('reveal', 'is-visible'); element.style.removeProperty('--d') }
      element.addEventListener('transitionend', done)
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const element = entry.target
      if (element.classList.contains('reveal')) settle(element)
      element.classList.add('is-visible')
      observer.unobserve(element)
    }), { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    ;[...sections, ...items].forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [path])
}
