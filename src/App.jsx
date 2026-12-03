import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { AgentsPage, FeaturedAgents } from './agents'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { BlogPage, BlogPostPage } from './Blog'
import { HeroDiagram } from './HeroDiagram'
import { AsideCta, Button, ContactForm, CookieBanner, FloatingConsult, Footer, Header, Panel, ScrollToTop } from './components'
import { findPost } from './posts'
import { Link, usePath } from './router'

const PAGES = { '/agenti': AgentsPage, '/jak-to-funguje': HowItWorks, '/ochrana-soukromi': PrivacyPage, '/o-nas': AboutPage, '/faq': FaqPage, '/blog': BlogPage, '/kontakt': ContactPage }

const implementace = { price: 'od 25 000 Kč', note: 'jednorázově, za agenta', desc: 'Agenta napojíme na vaše nástroje, nastavíme mu hranice a otestujeme v reálném provozu.', items: ['Rozsah, cena a termín písemně předem', 'Napojení na vaše systémy a nástroje', 'Nastavení, co agent smí a co ne', 'Zaškolení týmu a předání'] }
const provoz = { price: 'individuální paušál', note: 'měsíčně, podle rozsahu', desc: 'Hlídáme, že agent běží, upravujeme ho a jsme k ruce vašemu týmu.', items: ['Měsíční report: co agent udělal a kolik času ušetřil', 'Nepřetržité hlídání kritických stavů', 'Průběžné úpravy a rozvoj', 'Podpora v pracovní době'] }
const facts = [['0 Kč', 'úvodní konzultace a audit'], ['od 25 000 Kč', 'nasazení prvního agenta'], ['2–4 týdny', 'od zahájení po předání do provozu']]
const process = [['01', 'Konzultace', 'Probereme, co vás brzdí a jak citlivá jsou vaše data.'], ['02', 'Návrh', 'Navrhneme rozsah a zabezpečení pro vaše prostředí.'], ['03', 'Nasazení', 'Během 2–4 týdnů agenta nastavíme a otestujeme.'], ['04', 'Provoz', 'Hlídáme, upravujeme a dál rozvíjíme.']]
const technology = [
  ['n8n', 'Automatizace procesů, monitoring i firemní asistent', 'Předvídatelný běh, kompletní historie všech akcí, jedna platforma pro celou firmu', 'U většiny firemních nasazení — od hlídání provozu po automatizaci procesů'],
  ['OpenClaw', 'Multiagentní systém pro složitější úlohy', 'Dlouhodobá paměť napříč týdny, volně formulované požadavky', 'Když úlohu nezvládne jeden agent — např. jeden sbírá podklady, druhý je vyhodnotí a třetí připraví výstup ke schválení']
]
const technologyLayerB = [
  ['Open WebUI / LibreChat', 'Plošný chatovací přístup pro zaměstnance', 'Self-hosted, firemní SSO, žádná data neputují do cizí webové appky', 'U větších firem, kde k AI potřebuje běžný přístup víc lidí napříč odděleními']
]
const infrastructure = [
  ['Doporučeno', 'Self-hosted', 'Agent běží na vašem vlastním hardwaru — firemní server nebo mini PC.', ['Data nikdy neopustí vaši síť', 'Jednorázová investice do hardwaru (pokud ho nemáte)', 'Vyžaduje minimální údržbu, kterou zajišťujeme my']],
  ['Alternativa', 'Privátní VPS', 'Agent běží na pronajatém serveru (např. v EU datacentru), pokud nemáte vlastní hardware.', ['Rychlý start bez nákupu hardwaru', 'Data u prověřeného poskytovatele v EU, mimo velké Big Tech cloudy', 'Měsíční náklad na server navíc k paušálu']],
  ['Pro specifické případy', 'Hybridní', 'Citlivá data a logika na vašem serveru, výpočetně náročné úlohy externě.', ['Kombinuje kontrolu nad daty s výkonem cloudu', 'Vyžaduje pečlivější návrh architektury', 'Typicky u větších firemních nasazení']]
]
const modelTiers = [
  ['Nejvyšší kontrola', 'Lokální model', 'Model běží přímo na hardwaru klienta, dotazy neopustí jeho síť. Vhodné tam, kde server utáhne model dostatečné kvality pro danou úlohu — cenou jsou vyšší nároky na hardware.'],
  ['Rozumný kompromis', 'Evropský poskytovatel', 'Model běží u poskytovatele v EU, data zůstávají v evropské jurisdikci, zpravidla bez trvalého uložení dotazů. Vyvážený poměr mezi kvalitou modelu a kontrolou nad daty.'],
  ['Nejvyšší kvalita', 'Globální poskytovatel s nulovou retencí', 'Nejvyšší dostupná kvalita modelu, dotazy se u poskytovatele neukládají. Vhodné tam, kde úloha potřebuje opravdu silný model a data nepatří do nejcitlivější kategorie.']
]
const bezpeci = [
  ['Data zůstávají u vás', 'Data i historie agenta jsou na vašem serveru, nebo na serveru pronajatém jen pro vás. K AI modelu jde nanejvýš jednotlivý dotaz, který se neukládá.'],
  ['Nic důležitého bez vašeho souhlasu', 'Než agent odešle zprávu, změní záznam nebo sáhne na peníze, počká na vaše potvrzení.'],
  ['Vše je dohledatelné', 'Každý krok agenta se zaznamenává: co udělal, kdy a s jakým výsledkem.']
]
const opravneni = [
  ['Citlivé kroky schvalujete vy', 'Odeslání zprávy, změna záznamu nebo platba čekají na vaše potvrzení. Samo běží jen to, u čeho to dává smysl.'],
  ['Do vašich dat jen nahlíží', 'K provozní databázi se agent připojuje pouze pro čtení. Nic v ní nepřepíše.'],
  ['Oblasti jsou oddělené', 'U větších nasazení dělíme agenta podle oblastí, například provoz, zakázky a finance. Problém v jedné neohrozí ostatní.']
]
const dohled = [
  ['Víme o tom do pár minut', 'Když agent přestane běžet nebo narazí na chybu, přijde nám upozornění. Nečekáme, až si toho všimne někdo u vás.'],
  ['Každý krok je zaznamenaný', 'Co agent udělal, kdy a s jakým výsledkem. Dá se to kdykoli zpětně zkontrolovat.'],
  ['Stav vidíte i vy', 'Nastavíme vám přehled, kde je vidět stav agenta i jeho náklady.']
]
const naklady = [
  ['Měsíční strop', 'Každé nasazení má limit útraty za AI model. Před jeho dosažením přijde upozornění.'],
  ['Model podle úlohy', 'Na jednoduché úlohy stačí levnější model. Silnější a dražší nasazujeme jen tam, kde je opravdu potřeba.'],
  ['Měsíční přehled', 'Jednou měsíčně vidíte, kolik provoz stál a proč se částka případně změnila.']
]

function SectionHead({ eyebrow, title, children }) { return <div className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{children && <p className="section-sub">{children}</p>}</div> }
function Cards({ items }) { return <div className="why-grid">{items.map(([title, text]) => <div className="why-item" key={title}><h4>{title}</h4><p>{text}</p></div>)}</div> }
function Founder() { return <div className="founder"><TeamPhoto src="/team/adam-pospisek.webp" name="Adam Pospíšek" /><p><b>Adam Pospíšek</b><span>zakladatel SecureAgents</span>Na úvodní schůzce spolu projdeme, kterou práci má smysl svěřit agentovi, a kterou ne.</p></div> }
function HomePage({ onOpenCookies }) { return <>
  <section className="hero no-border"><div className="wrap"><div className="hero-copy"><div className="eyebrow">SecureAgents · AI agenti pro firmy</div><h1>Firemní AI agenti na <em>každodenní rutinu</em></h1><p className="lede">Recepční, účetní nebo dozor vedení. Každý agent má svou roli, přístup jen ke svým datům a běží u vás ve firmě.</p><div className="cta-row"><Button to="/kontakt" primary eventName="Kliknout na konzultaci">Nezávazná konzultace</Button><Button to="/agenti" eventName="Zobrazit agenty (hero)">Prohlédnout agenty</Button></div><Founder /></div><HeroDiagram /></div></section>
  <section id="agenti"><div className="wrap"><SectionHead eyebrow="Nejčastější volby" title="Agenti, se kterými firmy začínají">Vycházíme z konkrétní práce, kterou u vás dnes někdo dělá ručně.</SectionHead><FeaturedAgents /></div></section>
  <section id="proc"><div className="wrap"><SectionHead eyebrow="Bezpečnost" title="Kontrola zůstává u vás">Agenty dlouhodobě provozujeme na vlastní infrastruktuře. Víme, co se v praxi kazí a jak tomu předejít.</SectionHead><Cards items={bezpeci} /><p className="section-more"><Link to="/jak-to-funguje">Jak přesně to zajišťujeme →</Link></p></div></section>
  <section id="sluzby"><div className="wrap"><SectionHead eyebrow="Cena" title="Kolik to stojí">Jednorázové nasazení a měsíční paušál za provoz. Žádné skryté položky.</SectionHead><div className="facts">{facts.map(([value, label]) => <div className="fact" key={label}><b>{value}</b><span>{label}</span></div>)}</div><Panel className="pricing"><div className="pricing-row"><div className="pricing-part"><div className="tier">Nasazení</div><div className="price">{implementace.price} <small>{implementace.note}</small></div><p className="desc">{implementace.desc}</p><ul>{implementace.items.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="pricing-plus">+</div><div className="pricing-part"><div className="tier">Provoz</div><div className="price">{provoz.price} <small>{provoz.note}</small></div><p className="desc">{provoz.desc}</p><ul>{provoz.items.map((item) => <li key={item}>{item}</li>)}</ul></div></div></Panel><p className="included-note"><b>Dohled je v ceně.</b> Hlídáme provoz i náklady na AI model a jednou měsíčně dostanete stručný přehled. <Link to="/jak-to-funguje#monitoring">Jak hlídáme provoz</Link>.</p><div className="audit"><p><b>Nevíte, kterého agenta nasadit jako prvního?</b> Začněte bezplatným auditem: projdeme vaši každodenní práci a data a navrhneme, kde agent ušetří nejvíc času. Agenta už máte odjinud? Nabízíme i samostatný placený bezpečnostní audit.</p><Button to="/kontakt">Domluvit audit zdarma</Button></div></div></section>
  <section id="proces"><div className="wrap"><SectionHead eyebrow="Jak to probíhá" title="Od konzultace po provoz" /><div className="process">{process.map(([number, title, text]) => <div className="step" key={number}><div className="num">{number}</div><h4>{title}</h4><p>{text}</p></div>)}</div></div></section>
  <Footer onOpenCookies={onOpenCookies} />
</> }

function ContactPage({ onOpenCookies }) { return <>
  <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">Poptávka</div><h1>Popište, co by měl <em>agent převzít</em></h1><p className="lede">Ozveme se zpátky s návrhem, jak dál — a domluvíme nezávaznou úvodní konzultaci.</p></div></section>
  <section><div className="wrap contact-wrap"><ContactForm /></div></section>
  <Footer onOpenCookies={onOpenCookies} />
</> }

function ItDetails() {
  const [open, setOpen] = useState(false)
  return <div className={open ? 'is-open' : ''}><button className="btn it-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>{open ? 'Skrýt technické detaily' : 'Zobrazit technické detaily'}<span className="faq-icon" aria-hidden="true">+</span></button><div className="collapse"><div><div className="it-body">
    <h3 className="it-head">Čím agenty stavíme</h3><p className="section-sub">Ve firmách primárně stavíme na n8n — jedna platforma zvládne monitoring, automatizaci i chat s asistentem.</p>
    <div className="stack-grid"><div className="head" /><div className="head mono">ÚČEL</div><div className="head mono">SILNÁ STRÁNKA</div><div className="head mono">KDY TO NASAZUJEME</div><div className="stack-group">Automatizace konkrétních procesů</div>{technology.flatMap(([name, purpose, strength, when], index) => [<div key={`${name}-name`}><div className={`tool ${index === 0 ? 'primary' : ''}`}>{name}</div>{index === 0 && <span className="tag-default">Výchozí volba</span>}</div>, <div key={`${name}-purpose`} className="role">{purpose}</div>, <div key={`${name}-strength`} className="role">{strength}</div>, <div key={`${name}-when`} className="role">{when}</div>])}<div className="stack-group">Přístup k AI pro zaměstnance</div>{technologyLayerB.flatMap(([name, purpose, strength, when]) => [<div key={`${name}-name`}><div className="tool">{name}</div></div>, <div key={`${name}-purpose`} className="role">{purpose}</div>, <div key={`${name}-strength`} className="role">{strength}</div>, <div key={`${name}-when`} className="role">{when}</div>])}</div>
    <h3 className="it-head">Na čem agent běží</h3><p className="section-sub">Doporučujeme self-hosted řešení, protože dává nejvyšší kontrolu nad daty. Podle rozpočtu a technického zázemí jde postavit i jinak.</p>
    <div className="infra-grid">{infrastructure.map(([tier, title, text, items], index) => <Panel key={title} className={`infra-card ${index === 0 ? 'recommended' : ''}`}><div className="tier">{tier}</div><h3>{title}</h3><p>{text}</p><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></Panel>)}</div>
    <h3 className="it-head">Kde běží AI model</h3><p className="section-sub">Volba se řídí tím, jakou kvalitu daná úloha potřebuje a jak citlivá data jí protečou. Klidně různě pro různé procesy v jedné firmě.</p>
    <div className="infra-grid">{modelTiers.map(([tier, title, text]) => <Panel key={title} className="infra-card"><div className="tier">{tier}</div><h3>{title}</h3><p>{text}</p></Panel>)}</div>
  </div></div></div></div>
}
function HowItWorks({ onOpenCookies }) { return <>
  <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">Bezpečnost</div><h1>Vaše data zůstávají <em>u vás</em></h1><p className="lede">Čtyři otázky, které před nasazením AI ve firmě zazní skoro vždy. A naše odpovědi.</p></div></section>
  <section id="architektura"><div className="wrap"><SectionHead eyebrow="01 · Data" title="Kde jsou naše data?">Na vašem serveru. Přepněte, kde má běžet AI model, a uvidíte, co zůstává ve vaší síti a co z ní odchází.</SectionHead><ArchitectureDiagram /></div></section>
  <section id="opravneni"><div className="wrap"><SectionHead eyebrow="02 · Oprávnění" title="Co agent smí a co ne?">Dostane jen tolik přístupu, kolik pro svou práci potřebuje.</SectionHead><Cards items={opravneni} /></div></section>
  <section id="monitoring"><div className="wrap"><SectionHead eyebrow="03 · Dohled" title="Co když se něco pokazí?">Dohled běží nepřetržitě a je součástí každé služby.</SectionHead><div className="cost-flow">{dohled.map(([title, text], index) => <div className="cost-row" key={title}><div className="marker">{String(index + 1).padStart(2, '0')}</div><div><h4>{title}</h4><p>{text}</p></div></div>)}</div></div></section>
  <section id="naklady"><div className="wrap"><SectionHead eyebrow="04 · Náklady" title="Jak hlídáte náklady?">Provoz AI modelu se platí podle využití. Držíme ho pod kontrolou třemi způsoby.</SectionHead><Cards items={naklady} /><div className="callout"><b>Někdy je správná odpověď „tohle AI nepotřebuje“.</b> Na výpočty nebo hlídání hodnot stačí obyčejný skript. Je levnější, přesnější a dá se ověřit.</div></div></section>
  <section id="pro-it"><div className="wrap"><SectionHead eyebrow="Pro vaše IT" title="Technické detaily">Nástroje, infrastruktura a volba modelu. Pro kolegy, kteří chtějí vědět, co přesně u vás poběží.</SectionHead><ItDetails /></div></section>
  <Footer technical onOpenCookies={onOpenCookies} />
</> }

function PrivacyPage({ onOpenCookies }) { return <><section className="hero compact no-border"><div className="wrap"><div className="eyebrow">Soukromí</div><h1>Ochrana osobních údajů a <em>cookies</em></h1><p className="lede">Přehledně vysvětlujeme, jak na webu SecureAgents pracujeme s údaji návštěvníků.</p></div></section><section><div className="wrap privacy-page"><div className="privacy-card"><h2>Správce údajů</h2><p>Správcem osobních údajů je Adam Pospíšek, projekt SecureAgents. Pro dotazy k soukromí nás kontaktujte na <a href="mailto:info@secureagents.cz">info@secureagents.cz</a>.</p></div><div className="privacy-card"><h2>Jaké údaje zpracováváme</h2><p>Pokud vyplníte kontaktní formulář, odešleme uvedené údaje (jméno, e-mail, firma, obsah zprávy) prostřednictvím e-mailové služby Resend na náš firemní e-mail, kde je zpracujeme pouze pro vyřízení vašeho dotazu a navazující komunikaci. Formulář sám o sobě data na webu neukládá. Pokud nám místo toho napíšete přímo e-mail, platí totéž.</p></div><div className="privacy-card"><h2>Cookies a místní úložiště</h2><p>Web si do místního úložiště prohlížeče ukládá vaši volbu ohledně analytiky. Tato nezbytná položka se jmenuje <code>secureagents_cookie_consent</code> a slouží pouze k tomu, aby se lišta nezobrazovala při každé návštěvě.</p><p>Analytická měření Vercel Analytics a Speed Insights spouštíme až po vašem souhlasu. Pomáhají nám sledovat návštěvnost a technický výkon webu.</p><button className="btn" onClick={onOpenCookies}>Změnit nastavení cookies</button></div><div className="privacy-card"><h2>Vaše práva</h2><p>Máte právo požádat o přístup k osobním údajům, jejich opravu, výmaz, omezení zpracování nebo vznést námitku. Žádost pošlete na výše uvedený e-mail.</p><p>Pokud se domníváte, že s údaji nenakládáme správně, můžete se obrátit na Úřad pro ochranu osobních údajů.</p></div><div className="privacy-card"><h2>Aktualizace zásad</h2><p>Tyto zásady můžeme upravit, pokud se změní způsob fungování webu nebo používané služby. Poslední aktualizace: 9. srpna 2026.</p></div></div></section><Footer onOpenCookies={onOpenCookies} /></> }

const team = [
  ['Adam Pospíšek', 'Zakladatel · bezpečnost a architektura', '/team/adam-pospisek.webp', 'https://www.linkedin.com/in/adampospisek/', 'Kyberbezpečnosti se věnoval už na vysoké škole. AI, automatizaci a novinkám v technologiích se aktivně věnuje i ve volném čase.'],
  ['David Bartoň', 'Provoz a údržba', '/team/david-barton.webp', 'https://www.linkedin.com/in/david-barto%C5%88-548b5635a/', 'Má zkušenosti se správou a údržbou IT. U nás hlídá, aby agent běžel spolehlivě, a aktivně řeší problémy i průběžné úpravy.']
]
function LinkedInIcon() { return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> }
function TeamPhoto({ src, name }) { const [failed, setFailed] = useState(false); const initials = name.split(' ').map((part) => part[0]).join(''); return failed ? <div className="team-photo team-photo-fallback" role="img" aria-label={name}>{initials}</div> : <img className="team-photo" src={src} alt={name} width="96" height="96" loading="lazy" onError={() => setFailed(true)} /> }
function AboutPage({ onOpenCookies }) { return <>
  <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">O nás</div><h1>Bezpečnost bereme <em>vážně</em></h1><p className="lede">SecureAgents stojí na jednoduché myšlence: AI agenty má ve firmě smysl nasazovat jen tehdy, když víte, kam jdou vaše data a kdo k nim má přístup.</p></div></section>
  <section id="pristup"><div className="wrap content-page"><SectionHead eyebrow="01 · Přístup" title="Z čeho vycházíme" /><p>Za SecureAgents stojí zkušenost z kyberbezpečnosti — z prostředí, kde se u každé nové technologie nejdřív ptáme, co se na ní dá pokazit a zneužít. Se stejným pohledem přistupujeme k AI agentům. Než agent dostane přístup k firemním systémům a provozním datům, projdeme, jaká data uvidí, co s nimi smí udělat a co se stane, když se něco pokazí.</p><p>Většina nabídek na trhu se soustředí na to, co všechno agent zvládne. Nás stejně tak zajímá, kde má mít hranice — jaká data neuvidí, co nesmí odeslat sám a kde se musí zeptat. Nasazení tím trvá o něco déle, ale výsledek pak jde ve firmě používat bez obav, kam vaše data doputují.</p></div></section>
  <section id="tym"><div className="wrap"><SectionHead eyebrow="02 · Náš tým" title="Kdo za SecureAgents stojí">Agenty navrhujeme, nasazujeme i provozujeme sami. Při spolupráci tak jednáte přímo s lidmi, kteří na nich pracují.</SectionHead><div className="team-grid">{team.map(([name, role, photo, linkedin, text]) => <Panel key={name} className="team-card"><TeamPhoto src={photo} name={name} /><div><div className="team-name"><h3>{name}</h3><a className="team-link" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn — ${name}`} title="LinkedIn"><LinkedInIcon /></a></div><div className="tier">{role}</div><p>{text}</p></div></Panel>)}</div></div></section>
  <Footer onOpenCookies={onOpenCookies} />
</> }

const faqs = [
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
function FaqItem({ q, a }) { const [open, setOpen] = useState(false); return <div className={`faq-item${open ? ' is-open' : ''}`}><button className="faq-q" onClick={() => setOpen((value) => !value)} aria-expanded={open}>{q}<span className="faq-icon" aria-hidden="true">+</span></button><div className="collapse"><div><p className="faq-a">{a}</p></div></div></div> }
function FaqPage({ onOpenCookies }) { return <>
  <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">Časté dotazy</div><h1>Otázky, které <em>slýcháme nejčastěji</em></h1><p className="lede">Pokud tu nenajdete odpověď na svou otázku, napište nám — rádi ji probereme na nezávazné konzultaci.</p></div></section>
  <section><div className="wrap content-layout"><div className="content-page">{faqs.map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}</div><AsideCta title="Nenašli jste odpověď?">Napište nám, co řešíte. Ozveme se s konkrétním návrhem, ne s obecnou nabídkou.</AsideCta></div></section>
  <Footer onOpenCookies={onOpenCookies} />
</> }

const REVEAL_TARGETS = '.agent-card, .agent-row, .access-item, .agents-more, .agents-start, .section-head, .grid-2>div, .panel, .step, .why-item, .callout, .audit, .included-note, .stack-grid, .fact, footer>.wrap, .privacy-card, .cost-row, .faq-item, .post-card'
const STAGGER_GROUPS = '.agent-grid, .agent-list, .access-legend, .post-grid, .facts, .grid-2, .why-grid, .process, .infra-grid, .team-grid, .cost-flow'
function useRevealAnimations(path) {
  useEffect(() => {
    const targets = [...document.querySelectorAll(REVEAL_TARGETS)]
    const dividers = [...document.querySelectorAll('main section + section')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    targets.forEach((element) => element.classList.add('reveal'))
    if (reduced) { [...targets, ...dividers].forEach((element) => element.classList.add('is-visible')); return undefined }
    // Karty v jedné skupině nabíhají postupně; zpoždění má strop, aby dlouhé seznamy nečekaly.
    document.querySelectorAll(STAGGER_GROUPS).forEach((group) => [...group.children].forEach((child, index) => child.style.setProperty('--d', `${Math.min(index, 5) * 70}ms`)))
    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    ;[...targets, ...dividers].forEach((element) => observer.observe(element))
    return () => { observer.disconnect(); document.documentElement.classList.remove('motion-ready') }
  }, [path])
}

function usePageMetadata(path) { useEffect(() => { const pages = { '/': { title: 'SecureAgents — Firemní AI agenti na každodenní rutinu', description: 'Recepční, účetní nebo dozor vedení: AI agenti s jasnou rolí a přístupem jen ke svým datům. Běží u vás ve firmě. Audit zdarma.' }, '/agenti': { title: 'Agenti — SecureAgents', description: 'Přehled AI agentů pro firmy: recepční, účetní, obchod, personalistika, provoz i vedení. U každého víte, co smí.' }, '/jak-to-funguje': { title: 'Bezpečnost a data — SecureAgents', description: 'Kde běží vaše data, co AI agent smí a co ne, jak hlídáme jeho provoz a náklady.' }, '/o-nas': { title: 'O nás — SecureAgents', description: 'Proč je pro nás bezpečnost na prvním místě a kdo za SecureAgents stojí.' }, '/faq': { title: 'Časté dotazy — SecureAgents', description: 'Odpovědi na nejčastější otázky k nasazení, cenám, datům a provozu AI agentů od SecureAgents.' }, '/blog': { title: 'Blog — SecureAgents', description: 'Krátké články o tom, kde s AI agenty začít, jak je nasadit bezpečně a jak udržet náklady pod kontrolou.' }, '/kontakt': { title: 'Kontakt — SecureAgents', description: 'Popište, co by měl AI agent ve vaší firmě převzít, a domluvte si bezplatnou úvodní konzultaci.' }, '/ochrana-soukromi': { title: 'Ochrana soukromí a cookies — SecureAgents', description: 'Informace o zpracování osobních údajů, cookies a analytice na webu SecureAgents.' } }; const post = path.startsWith('/blog/') ? findPost(path) : null; const page = post ? { title: `${post.title} — SecureAgents`, description: post.body[0] } : pages[path] || pages['/']; const url = `https://secureagents.cz${path === '/' ? '/' : path}`; document.title = page.title; document.querySelector('meta[name="description"]')?.setAttribute('content', page.description); document.querySelector('link[rel="canonical"]')?.setAttribute('href', url); document.querySelector('meta[property="og:title"]')?.setAttribute('content', page.title); document.querySelector('meta[property="og:description"]')?.setAttribute('content', page.description); document.querySelector('meta[property="og:url"]')?.setAttribute('content', url); document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', page.title); document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', page.description) }, [path]) }

// Lištu s cookies ukazujeme až po chvíli, aby nebyla první věcí, kterou návštěvník uvidí. Analytika se do souhlasu nespouští.
const COOKIE_BANNER_DELAY = 4000

export default function App() { const path = usePath(); const [consent, setConsent] = useState(() => localStorage.getItem('secureagents_cookie_consent')); const [showCookies, setShowCookies] = useState(false); const [bannerReady, setBannerReady] = useState(false); useEffect(() => { const timer = setTimeout(() => setBannerReady(true), COOKIE_BANNER_DELAY); return () => clearTimeout(timer) }, []); useRevealAnimations(path); usePageMetadata(path); const saveConsent = (value) => { localStorage.setItem('secureagents_cookie_consent', value); setConsent(value); setShowCookies(false) }; const openCookies = () => setShowCookies(true); const PageComponent = PAGES[path] || (path.startsWith('/blog/') ? BlogPostPage : HomePage); const page = <PageComponent key={path} onOpenCookies={openCookies} />; const cookieBannerVisible = showCookies || (!consent && bannerReady); return <><Header /><main>{page}</main><ScrollToTop hidden={cookieBannerVisible} /><FloatingConsult hidden={cookieBannerVisible} />{consent === 'accepted' && <><Analytics /><SpeedInsights /></>}{cookieBannerVisible && <CookieBanner onSave={saveConsent} />}</> }
