// Jediný zdroj metadat webu. Používá ho aplikace za běhu (usePageMetadata)
// i skript scripts/prerender.mjs, který po buildu vygeneruje pro každou stránku
// vlastní HTML s hotovou hlavičkou — kvůli LinkedInu, Facebooku a Seznamu,
// které JavaScript nespouštějí a jinak by u každého odkazu viděly úvodní stránku.
import { LOCATIONS } from './locations.js'
import { postPath, posts } from './posts.js'

export const SITE = {
  url: 'https://secureagents.cz',
  name: 'SecureAgents',
  email: 'info@secureagents.cz',
  phone: '+420 606 331 442',
  image: 'https://secureagents.cz/og-agenti.png',
  imageAlt: 'SecureAgents — firemní AI agenti na každodenní rutinu',
  founder: { name: 'Adam Pospíšek', linkedin: 'https://www.linkedin.com/in/adampospisek/' }
}

// h1 a lede slouží jen jako statický obsah pro roboty, než se načte aplikace.
export const PAGES = {
  '/': {
    title: 'Firemní AI agenti na každodenní rutinu | SecureAgents',
    description: 'Recepční, účetní nebo dozor vedení: AI agenti s jasnou rolí a přístupem jen ke svým datům. Běží u vás ve firmě. Ostrava, Brno i celá ČR. Audit zdarma.',
    h1: 'Firemní AI agenti na každodenní rutinu'
  },
  '/agenti': {
    title: 'Přehled AI agentů pro firmy | SecureAgents',
    description: 'Recepční, účetní, obchodní asistent, personalistika, technická dokumentace i dozor vedení. U každého AI agenta víte, k čemu má přístup a co nesmí.',
    h1: 'Agent pro každou opakovanou práci'
  },
  '/jak-to-funguje': {
    title: 'Bezpečnost AI agentů a vaše data | SecureAgents',
    description: 'Kde běží vaše data, co AI agent smí a co ne, jak hlídáme jeho provoz a náklady. Lokální model, poskytovatel v EU, nebo nulová retence dat.',
    h1: 'Vaše data zůstávají u vás'
  },
  '/o-nas': {
    title: 'O nás — kdo stojí za SecureAgents',
    description: 'AI agenty pro firmy navrhujeme, nasazujeme i provozujeme sami, s důrazem na bezpečnost a kontrolu nad daty. Adam Pospíšek a David Bartoň.',
    h1: 'Bezpečnost bereme vážně'
  },
  '/faq': {
    title: 'Časté dotazy k AI agentům ve firmě | SecureAgents',
    description: 'Kolik stojí AI agent, jestli potřebujete vlastní server, jak dlouho trvá nasazení, kam chodí vaše data a jak se hlídají náklady na AI model.',
    h1: 'Otázky, které slýcháme nejčastěji'
  },
  '/blog': {
    title: 'Blog o AI agentech ve firmách | SecureAgents',
    description: 'Krátké články o tom, kde s AI agenty začít, jak je nasadit bezpečně, co znamená AI Act a jak udržet náklady na AI pod kontrolou.',
    h1: 'Blog'
  },
  '/kontakt': {
    title: 'Kontakt a konzultace zdarma | SecureAgents',
    description: 'Popište, co by měl AI agent ve vaší firmě převzít. Ozveme se s návrhem a domluvíme bezplatnou konzultaci a audit. Tel. +420 606 331 442.',
    h1: 'Popište, co by měl agent převzít'
  },
  '/ochrana-soukromi': {
    title: 'Ochrana soukromí a cookies | SecureAgents',
    description: 'Jak na webu SecureAgents zpracováváme osobní údaje z kontaktního formuláře, jaké cookies používáme a jaká máte práva.',
    h1: 'Ochrana osobních údajů a cookies'
  },
  ...Object.fromEntries(Object.entries(LOCATIONS).map(([path, page]) => [path, { title: page.title, description: page.description, h1: page.h1.join('') }]))
}

export const faqs = [
  ['Kolik AI agent stojí?', 'Úvodní konzultace a audit jsou zdarma. Nasazení jednoho agenta začíná na 25 000 Kč podle rozsahu, provoz má měsíční paušál podle prostředí. Rozsah, cenu a termín dostanete písemně předem — víc v sekci Cena na hlavní stránce.'],
  ['Musíme mít vlastní server?', 'Ne. Doporučujeme self-hosted řešení na vašem hardwaru, ale pokud ho nemáte, agent může běžet na privátní VPS u prověřeného EU poskytovatele, případně v hybridním modelu.'],
  ['Jak dlouho nasazení trvá?', 'Samotné nasazení agenta typicky trvá 2–4 týdny od zahájení po předání do provozu, podle rozsahu integrace.'],
  ['Kam chodí naše data?', 'Data, historie a logika agenta zůstávají na infrastruktuře, kterou pro vás navrhneme. K poskytovateli AI modelu putuje vždy jen konkrétní dotaz — trvalý přístup do vašich systémů nedostane.'],
  ['Co když nemáme vlastní IT tým?', 'Nevadí. Agenta při implementaci nastavíme a propojíme za vás a v rámci paušálu se pak staráme o dohled, úpravy i podporu.'],
  ['Jak se hlídají náklady na AI model?', 'Podle úlohy volíme odpovídající, ne automaticky nejdražší model, omezujeme, kolik textu se posílá do každého dotazu, a opakující se dotazy se neúčtují dvakrát. Každé nasazení navíc má měsíční strop útraty s upozorněním, a jednou měsíčně vidíte souhrn za uplynulé období.'],
  ['Můžeme začít v menším rozsahu a pak rozšířit?', 'Ano, a doporučujeme to. Začínáme jedním agentem na jeden proces, třeba recepční nebo účetní. Další role přidáváme, až se první osvědčí.'],
  ['Nabízíte bezpečnostní audit i bez nasazení agenta?', 'Ano. Úvodní audit před nasazením je zdarma. Pokud už agenta máte nastaveného od jiného dodavatele nebo interně, nabízíme samostatný placený bezpečnostní audit.'],
  ['Jak rychle reaguje podpora?', 'V rámci paušálu máte běžnou odbornou podporu v pracovní době. Kritické stavy navíc nepřetržitě hlídá náš monitorovací systém a upozorní nás, jakmile něco vybočí z normálu.'],
  ['Jaké nástroje a frameworky používáte?', 'Ve firmách primárně stavíme na n8n — zvládne monitoring, automatizaci procesů i chat s asistentem v jedné platformě. Pro výpočty a statistickou detekci píšeme vlastní skripty, pro složitější úlohy, kde spolupracuje víc agentů, sáhneme po OpenClaw — víc na stránce Bezpečnost.'],
  ['Řešíte i soulad s legislativou, jako je AI Act?', 'Ano. Nasazení navrhujeme tak, aby odpovídalo požadavkům na lidský dohled, logování a informovanost zaměstnanců podle AI Actu — bez ohledu na to, že termín pro vysoce rizikové systémy byl mezitím odložen na prosinec 2027. Víc o tom, co AI Act reálně znamená pro menší firmy, píšeme na blogu.']
]

// Role ze stránky /agenti pro strukturovaná data (název + krátký popis).
const agentServices = [
  ['AI recepční', 'Odpovídá na dotazy z webu a e-mailu, zapisuje poptávky a rezervace, složitější případy předává kolegům.'],
  ['AI účetní', 'Vytěží přijaté faktury a připraví je k zaúčtování, hlídá splatnosti a páruje platby. Nic sám nezaúčtuje.'],
  ['AI dozor vedení', 'Přehled o celé firmě ze souhrnných dat. O detail z oddělení musí požádat.'],
  ['AI obchodní asistent', 'Připraví podklad pro nabídku z ceníku a historie zákazníka a připomene follow-upy.'],
  ['AI zákaznická podpora', 'Zjistí stav objednávky nebo reklamace a navrhne odpověď podle vašich pravidel.'],
  ['AI nákupčí', 'Porovná nabídky dodavatelů, připraví objednávku ke schválení a hlídá dodací termíny.'],
  ['AI asistent personalistiky', 'Odpovídá zaměstnancům na dotazy k dovoleným a směrnicím a připraví podklady k nástupu.'],
  ['Firemní znalostní asistent', 'Najde odpověď ve směrnicích, návodech a zápisech a uvede, odkud ji vzal.'],
  ['AI asistent technické dokumentace', 'Dohledá výkres, normu nebo starší zakázku a shrne dlouhou dokumentaci.']
]

const MONTHS = { leden: '01', únor: '02', březen: '03', duben: '04', květen: '05', červen: '06', červenec: '07', srpen: '08', září: '09', říjen: '10', listopad: '11', prosinec: '12' }
// „Listopad 2026“ → „2026-11“ (ISO 8601 s přesností na měsíc).
export function postIsoDate(post) { const [month, year] = post.date.toLowerCase().split(' '); return MONTHS[month] ? `${year}-${MONTHS[month]}` : undefined }
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim()
function clip(text, max = 158) { const t = plain(text); if (t.length <= max) return t; const cut = t.slice(0, max - 1); return `${cut.slice(0, cut.lastIndexOf(' '))}…` }

export const urlFor = (path) => `${SITE.url}${path === '/' ? '/' : path}`

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#firma`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/android-chrome-512x512.png`,
  image: SITE.image,
  email: SITE.email,
  telephone: SITE.phone,
  identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: '30365856' },
  legalName: 'Adam Pospíšek',
  description: 'Návrh, nasazení a správa firemních AI agentů, kteří běží na infrastruktuře zákazníka. Každý agent má jasnou roli a přístup jen ke svým datům.',
  areaServed: [{ '@type': 'City', name: 'Ostrava' }, { '@type': 'City', name: 'Brno' }, { '@type': 'AdministrativeArea', name: 'Moravskoslezský kraj' }, { '@type': 'AdministrativeArea', name: 'Jihomoravský kraj' }, { '@type': 'Country', name: 'Česko' }],
  founder: { '@type': 'Person', name: SITE.founder.name, sameAs: [SITE.founder.linkedin] },
  knowsAbout: ['AI agenti', 'automatizace firemních procesů', 'n8n', 'self-hosted AI', 'kybernetická bezpečnost', 'AI Act', 'GDPR']
}

// Metadata a strukturovaná data pro danou cestu. Neznámá cesta dostane úvodní stránku.
export function metaFor(path) {
  const post = path.startsWith('/blog/') ? posts.find((item) => postPath(item) === path.replace(/\/$/, '')) : null
  if (post) {
    const url = urlFor(postPath(post))
    const iso = postIsoDate(post)
    return {
      path: postPath(post), url, type: 'article', h1: post.title, lede: plain(post.body[0]),
      title: `${post.title} | SecureAgents`, description: clip(post.body[0]),
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: clip(post.body[0]), inLanguage: 'cs', mainEntityOfPage: url, url, image: SITE.image, ...(iso && { datePublished: iso }), author: { '@type': 'Person', name: SITE.founder.name, url: SITE.founder.linkedin }, publisher: { '@id': `${SITE.url}/#firma` } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Blog', item: urlFor('/blog') }, { '@type': 'ListItem', position: 2, name: post.title, item: url }] }
      ]
    }
  }
  const key = PAGES[path] ? path : '/'
  const page = PAGES[key]
  const jsonLd = []
  if (key === '/faq') jsonLd.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  if (key === '/agenti') jsonLd.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'AI agenti pro firmy', itemListElement: agentServices.map(([name, description], index) => ({ '@type': 'ListItem', position: index + 1, item: { '@type': 'Service', name, description, serviceType: 'AI agent', provider: { '@id': `${SITE.url}/#firma` }, areaServed: { '@type': 'Country', name: 'Česko' } } })) })
  const local = LOCATIONS[key]
  if (local) jsonLd.push(
    { '@context': 'https://schema.org', '@type': 'Service', name: page.h1, serviceType: 'Návrh, nasazení a správa firemních AI agentů', description: page.description, url: urlFor(key), provider: { '@id': `${SITE.url}/#firma` }, areaServed: local.areaServed, offers: { '@type': 'Offer', price: '25000', priceCurrency: 'CZK', description: 'Nasazení jednoho agenta od 25 000 Kč, úvodní konzultace a audit zdarma' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: local.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'SecureAgents', item: urlFor('/') }, { '@type': 'ListItem', position: 2, name: page.h1, item: urlFor(key) }] }
  )
  if (key === '/blog') jsonLd.push({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog SecureAgents', url: urlFor('/blog'), inLanguage: 'cs', blogPost: posts.map((item) => ({ '@type': 'BlogPosting', headline: item.title, url: urlFor(postPath(item)), ...(postIsoDate(item) && { datePublished: postIsoDate(item) }) })) })
  return { path: key, url: urlFor(key), type: 'website', h1: page.h1, lede: page.description, title: page.title, description: page.description, jsonLd }
}

export const allPaths = () => [...Object.keys(PAGES), ...posts.map(postPath)]
