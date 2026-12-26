// Místní stránky (Ostrava, Brno). Čistá data bez JSX, aby je mohl použít
// i scripts/prerender.mjs a src/seo.js.
//
// Každá stránka musí být obsahově jiná, ne kopie s vyměněným názvem města —
// jinak ji Google bere jako „doorway page“. Nepíšeme sem reference ani
// klienty, které nemáme.
export const steps = [
  ['01', 'Úvodní hovor', 'Zavoláme si nebo se potkáme a probereme, kde vás rutina zdržuje nejvíc.'],
  ['02', 'Audit u vás ve firmě', 'Projdeme procesy, data a systémy přímo na místě. Konzultace i audit jsou zdarma.'],
  ['03', 'Návrh a cena písemně', 'Dostanete rozsah, způsob zabezpečení, cenu a termín. Nic nezačíná bez vašeho souhlasu.'],
  ['04', 'Nasazení a provoz', 'Agenta nasadíme během 2–4 týdnů, předáme ho vašim lidem a dál ho spravujeme.']
]

export const LOCATIONS = {
  '/ai-agenti-ostrava': {
    city: 'Ostrava',
    other: ['/ai-agenti-brno', 'Brně'],
    eyebrow: 'Ostrava a Moravskoslezský kraj',
    h1: ['AI agenti pro firmy ', 'v Ostravě'],
    title: 'AI agenti pro firmy v Ostravě a okolí | SecureAgents',
    description: 'Firemní AI agenti pro firmy v Ostravě a okolí. Audit přímo u vás zdarma, agent běží na vaší infrastruktuře a má přístup jen ke svým datům. Od 25 000 Kč.',
    lede: 'Zázemí máme na Ostravsku. Za firmami v Ostravě a okolí přijedeme osobně — na úvodní audit, na instalaci na váš server i ve chvíli, kdy je potřeba něco doladit.',
    why: [
      ['Audit přímo u vás', 'Procesy, data a systémy procházíme na místě, s lidmi, kteří s nimi denně pracují. Z jedné schůzky tak víme víc než z deseti e-mailů.'],
      ['Agent na vašem hardwaru', 'Pokud má agent běžet na serveru ve vaší firmě, zapojíme a nastavíme ho u vás. Data i historie agenta zůstávají ve vaší infrastruktuře.'],
      ['Jeden kontakt bez prostředníků', 'Jednáte přímo s lidmi, kteří agenta navrhují a provozují. Žádná podpora, která požadavek jen přeposílá dál.']
    ],
    // Z rozboru konkurence: hlavní sekce nad výčtem rolí. Bez slibů výsledků a úspor.
    industry: {
      title: 'AI agenti pro výrobní a strojírenské firmy v Ostravě',
      text: 'Technickou dokumentaci, výkresy, normy a starší zakázky dohledá agent z vašich vlastních dokumentů. Agent jen čte a odpovídá se zdrojem. Pokud to citlivost dat vyžaduje, běží model lokálně, na vašem serveru.'
    },
    sectorsIntro: 'Moravskoslezský kraj stojí na průmyslu: strojírenství, hutnictví, automotive, energetika a logistika, a kolem nich stovky menších dodavatelů. To jsou firmy, kde se denně opakuje hodně papírové a e-mailové práce. Takové procesy u nich dávají smysl jako první.',
    sectors: [
      ['Strojírenství a výroba', 'Asistent technické dokumentace dohledá výkres, normu nebo starší zakázku a shrne dlouhý podklad. Nákupčí porovná nabídky dodavatelů a připraví objednávku ke schválení.'],
      ['Logistika a spedice', 'Zákaznická podpora zjistí stav zásilky nebo reklamace a navrhne odpověď. Recepční roztřídí příchozí poptávky a zapíše je do systému.'],
      ['Stavebnictví a technické služby', 'Recepční zapisuje poptávky z webu a e-mailu, obchodní asistent z ceníku a historie zákazníka připraví podklad pro nabídku.'],
      ['Dodavatelé průmyslu a energetiky', 'Kdo dodává firmám pod novým zákonem o kybernetické bezpečnosti, musí ukázat, kdo má k čemu přístup. Agent s oddělenými oprávněními a záznamem o každém kroku se do takového prostředí hodí lépe než univerzální chatbot.']
    ],
    area: 'Ostrava, Frýdek-Místek, Havířov, Karviná, Opava, Nový Jičín, Kopřivnice, Třinec a okolí. Pro firmy z jiných regionů pracujeme na dálku a za vámi přijedeme, kdykoli to dává smysl.',
    faqs: [
      ['Přijedete za námi osobně?', 'Ano. V Ostravě a okolí je osobní schůzka a audit na místě běžný postup, ne příplatková služba. Úvodní konzultace i audit jsou zdarma.'],
      ['Potřebujeme vlastní server?', 'Ne. Agent může běžet na vašem hardwaru, na privátním serveru u prověřeného poskytovatele v EU, nebo v kombinaci obojího. Doporučíme podle toho, jak citlivá data bude agent zpracovávat.'],
      ['Kolik nasazení stojí?', 'Nasazení jednoho agenta začíná na 25 000 Kč podle rozsahu, provoz má měsíční paušál podle prostředí. Cenu a termín dostanete písemně ještě před zahájením.'],
      ['Pracujete jen v Moravskoslezském kraji?', 'Ne. Pravidelně působíme také v Brně a pro firmy z ostatních regionů pracujeme na dálku, s osobní schůzkou podle potřeby.']
    ],
    areaServed: [{ '@type': 'City', name: 'Ostrava' }, { '@type': 'AdministrativeArea', name: 'Moravskoslezský kraj' }]
  },
  '/ai-agenti-brno': {
    city: 'Brno',
    other: ['/ai-agenti-ostrava', 'Ostravě'],
    eyebrow: 'Brno a Jihomoravský kraj',
    h1: ['AI agenti pro firmy ', 'v Brně'],
    title: 'AI agenti pro firmy v Brně a okolí | SecureAgents',
    description: 'Firemní AI agenti pro firmy v Brně a okolí. Každý agent má jasnou roli a přístup jen ke svým datům, vaše IT vidí, co dělá. Audit u vás ve firmě zdarma.',
    lede: 'V Brně působíme pravidelně. Za firmami v Brně a okolí přijedeme na úvodní audit i na nasazení a agenta pak spravujeme na dálku, s osobní návštěvou vždy, když je potřeba.',
    why: [
      ['Partner pro vaše IT', 'Hodně brněnských firem má vlastní IT. Architekturu, oprávnění i záznamy o činnosti agenta s ním projdeme do detailu. Nic neschováváme za „magii“.'],
      ['Bezpečnost jako výchozí bod', 'Každý agent má vlastní přístupové údaje a vidí jen data své role. Co nesmí, je sepsané stejně jasně jako to, co umí.'],
      ['Osobně tam, kde na tom záleží', 'Audit a nasazení děláme u vás ve firmě, běžnou správu na dálku. Úvodní konzultace i audit jsou zdarma.']
    ],
    sectorsIntro: 'Jihomoravský kraj táhnou IT a software, strojírenství, výzkum a široké spektrum služeb. Firmy tu často mají dobře vedené systémy a data, jen se v nich lidé zbytečně dlouho hledají. Nejrychleji se proto vyplácejí agenti, kteří práci s informacemi zkracují.',
    sectors: [
      ['IT a softwarové firmy', 'Firemní znalostní asistent odpovídá z interní dokumentace a vždy uvede zdroj. Asistent personalistiky vyřídí dotazy k dovoleným a připraví podklady k nástupu.'],
      ['Strojírenství a vývoj', 'Asistent technické dokumentace dohledá výkres, normu nebo předchozí zakázku. Obchodní asistent připraví podklad pro nabídku a připomene follow-up.'],
      ['E-shopy a služby', 'Zákaznická podpora zjistí stav objednávky nebo reklamace a navrhne odpověď podle vašich pravidel. Recepční zapisuje poptávky a rezervace.'],
      ['Kanceláře a poradenské firmy', 'Účetní agent vytěží přijaté faktury, připraví je k zaúčtování a hlídá splatnosti. Sám nic nezaúčtuje ani neodešle.']
    ],
    area: 'Brno, Brno-venkov, Kuřim, Blansko, Vyškov, Hodonín, Břeclav, Znojmo a okolí. Pro firmy z jiných regionů pracujeme na dálku a za vámi přijedeme, kdykoli to dává smysl.',
    faqs: [
      ['Přijedete za námi do Brna osobně?', 'Ano. V Brně působíme pravidelně, audit i nasazení děláme u vás ve firmě. Úvodní konzultace i audit jsou zdarma.'],
      ['Máme vlastní IT oddělení. Jak spolupráce vypadá?', 'Vaše IT dostane přesný popis toho, co agent smí, s jakými účty pracuje a kam se ukládají záznamy o jeho činnosti. Nasazení uděláme společně a dokumentaci předáme, aby měli nad agentem plnou kontrolu.'],
      ['Kolik nasazení stojí?', 'Nasazení jednoho agenta začíná na 25 000 Kč podle rozsahu, provoz má měsíční paušál podle prostředí. Cenu a termín dostanete písemně ještě před zahájením.'],
      ['Pracujete i mimo Brno?', 'Ano. Druhou základnu máme v Ostravě a pro firmy z ostatních regionů pracujeme na dálku, s osobní schůzkou podle potřeby.']
    ],
    areaServed: [{ '@type': 'City', name: 'Brno' }, { '@type': 'AdministrativeArea', name: 'Jihomoravský kraj' }]
  }
}
