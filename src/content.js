// Obsahové doplňky z rozboru konkurence (SEC-20). Čistá data bez JSX, aby je
// mohla použít aplikace i scripts/prerender.mjs. Texty dodal Šéfík; neměnit
// bez schválení. Nepíšeme sem reference, klienty ani čísla, která nemáme.

// Úvod, hned za hero. Pojmy jsou bez tečky, tečku doplní zobrazení, pokud je potřeba.
export const beforeSigning = {
  title: 'Co víte ještě před podpisem',
  items: [
    ['Cena', 'Nasazení jednoho agenta od 25 000 Kč, jednorázově podle rozsahu. Provoz za individuální měsíční paušál.'],
    ['Konzultace a audit', 'Úvodní konzultace a audit jsou zdarma.'],
    ['Rozsah a termín', 'Rozsah, cenu a termín dostanete písemně předem.'],
    ['Délka', 'Nasazení trvá 2–4 týdny. Začínáme jedním agentem na jeden proces.'],
    ['Hranice', 'Každý agent má jednu roli a přístup jen ke svým datům. Úroveň přístupu vybíráte vy.']
  ]
}

// Úvod, pod blokem beforeSigning. Nikdy nepsat „žádná data nikam nejdou“.
export const dataLocation = {
  title: 'Kde běží vaše data',
  intro: 'Nejdřív rozhodnete, kde data budou. Teprve potom vybíráme model.',
  items: [
    ['Na vaší infrastruktuře', 'Data zůstávají na vašem serveru nebo hardwaru. K modelu jde nanejvýš jednotlivý dotaz.'],
    ['S lokálním modelem', 'Na přání běží model přímo na vašem serveru. Dotaz pak neopustí vaši síť.']
  ]
}

// Jedna věta pod nadpisem postupu. Nic o souladu s AI Actem, pokutách ani termínech.
export const humanOversight = 'Nasazení navrhujeme s ohledem na lidský dohled, záznamy a informovanost zaměstnanců.'

// Úvod (vizitka) a /o-nas. Bez referencí, log a počtů nasazení.
export const founders = {
  title: 'Kdo za tím stojí',
  people: [
    ['Adam Pospíšek', 'zakladatel, bezpečnost a architektura', '/team/adam-pospisek.webp'],
    ['David Bartoň', 'provoz a údržba', '/team/david-barton.webp']
  ]
}
