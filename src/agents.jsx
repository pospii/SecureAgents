import { Button, Footer, Panel } from './components'
import { Link } from './router'

// Ikony agentů: čáry 24×24, barvu bere z CSS (currentColor).
const ICONS = {
  reception: <><path d="M4 18.5h16" /><path d="M6 18.5v-3.2a6 6 0 0 1 12 0v3.2" /><path d="M12 9.3V7.4" /><circle cx="12" cy="6" r="1.4" /></>,
  ledger: <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" /><path d="M15.2 15.6l1.2 1.2 2.1-2.4" /></>,
  overview: <><path d="M4 19.5h16" /><path d="M7 16v-4M11 16V8.5M15 16v-6M19 16V5.5" /></>,
  sales: <><path d="M4 16.5l5-5 3.5 3.5L20 7.5" /><path d="M15 7.5h5v5" /></>,
  support: <><path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-7l-4 3v-3H5A1.5 1.5 0 0 1 3.5 15V8A1.5 1.5 0 0 1 5 6.5z" /><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></>,
  purchase: <><path d="M3.5 5h2.2l2 10.5h10.6l1.9-7.5H7" /><circle cx="9.5" cy="19" r="1.2" /><circle cx="17" cy="19" r="1.2" /></>,
  people: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9.5" r="2.4" /><path d="M16 14.2a4.5 4.5 0 0 1 4.5 4.8" /></>,
  docs: <><path d="M7 3.5h7l4.5 4.5v12.5H7z" /><path d="M14 3.5V8h4.5" /><circle cx="12" cy="14" r="2.6" /><path d="M14 16l2 2" /></>,
  sensor: <><path d="M3 12.5h3.8L9.4 6l4.2 12 2.4-5.5H21" /></>,
  report: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8M8 12.5h8M8 16h5" /></>,
  notes: <><rect x="4.5" y="3.5" width="15" height="17" rx="2" /><path d="M8 8.5h8M8 12h8" /><path d="M8 15.8l1.3 1.3 2.4-2.6" /></>,
  knowledge: <><path d="M4 5.5a2 2 0 0 1 2-2h12.5v14H6a2 2 0 0 0-2 2z" /><path d="M4 19.5a2 2 0 0 0 2 2h12.5v-4" /><path d="M8.5 8h6" /></>
}

// Úrovně oprávnění — stejné pojmy na kartách i v legendě.
export const ACCESS = {
  read: ['Jen čte', 'Odpovídá a hledá v datech, nic v nich nezmění.'],
  approve: ['Navrhuje, vy schvalujete', 'Připraví zprávu, záznam nebo platbu. Provede se až po vašem potvrzení.'],
  summary: ['Jen souhrny', 'Vidí čísla napříč firmou, ne jednotlivé záznamy. O detail musí požádat.']
}

// Tři nejčastější volby na úvodní stránce.
export const featured = [
  {
    key: 'recepcni', tone: 'sage', icon: 'reception', role: 'Recepční', tagline: 'První kontakt s firmou, i když nikdo nemá čas',
    tasks: ['Odpoví na běžné dotazy z webu a e-mailu', 'Zapíše poptávku nebo rezervaci do vašeho systému', 'Co neumí vyřídit, předá kolegovi i s celou historií'],
    limit: 'Nesmí slíbit cenu ani termín, který není v ceníku nebo kalendáři.', access: 'approve'
  },
  {
    key: 'ucetni', tone: 'amber', icon: 'ledger', role: 'Účetní', tagline: 'Doklady, splatnosti a platby bez přepisování',
    tasks: ['Přečte přijaté faktury a připraví je k zaúčtování', 'Hlídá splatnosti a upozorní dřív, než něco propadne', 'Spáruje platby s fakturami a označí nesrovnalosti'],
    limit: 'Nic sám nezaúčtuje a nikam nepošle peníze.', access: 'approve'
  },
  {
    key: 'dozor', tone: 'slate', icon: 'overview', role: 'Dozor vedení', tagline: 'Přehled o celé firmě na jeden dotaz',
    tasks: ['Ranní přehled: zakázky, peníze, co hoří', 'Odpoví na dotaz napříč odděleními', 'Upozorní, když se něco vychýlí z normálu'],
    limit: 'Mzdy, smlouvy ani jednotlivé faktury nevidí. O detail požádá a schválí ho správce oddělení.', access: 'summary'
  }
]

// Kompletní nabídka podle oblastí firmy.
const groups = [
  ['Zákazníci a obchod', [
    { tone: 'sage', icon: 'reception', role: 'Recepční', tasks: ['Odpovídá na dotazy z webu a e-mailu', 'Zapisuje poptávky a rezervace', 'Předává složitější případy kolegům'], access: 'approve' },
    { tone: 'sage', icon: 'sales', role: 'Obchodní asistent', tasks: ['Připraví podklad pro nabídku z ceníku a historie zákazníka', 'Připomene follow-upy, na které se zapomnělo', 'Shrne, co jste se zákazníkem naposledy řešili'], access: 'approve' },
    { tone: 'sage', icon: 'support', role: 'Zákaznická podpora', tasks: ['Zjistí stav objednávky nebo reklamace', 'Navrhne odpověď podle vašich pravidel', 'Rozřadí příchozí požadavky podle naléhavosti'], access: 'approve' }
  ]],
  ['Finance a administrativa', [
    { tone: 'amber', icon: 'ledger', role: 'Účetní', tasks: ['Vytěží přijaté faktury a připraví je k zaúčtování', 'Hlídá splatnosti a páruje platby', 'Odpoví na dotaz „zaplatil už…?“ během vteřin'], access: 'approve' },
    { tone: 'amber', icon: 'purchase', role: 'Nákupčí', tasks: ['Porovná nabídky dodavatelů a upozorní na změny cen', 'Připraví objednávku ke schválení', 'Hlídá dodací termíny'], access: 'approve' },
    { tone: 'amber', icon: 'report', role: 'Reportér', tasks: ['Sestaví pravidelný týdenní nebo měsíční report', 'Sbírá čísla z více systémů na jedno místo', 'Vysvětlí, proč se číslo změnilo'], access: 'read' }
  ]],
  ['Lidé a interní znalosti', [
    { tone: 'rose', icon: 'people', role: 'Asistent personalistiky', tasks: ['Odpoví zaměstnancům na dotazy k dovoleným a směrnicím', 'Připraví podklady k nástupu nového kolegy', 'Hlídá termíny školení a prohlídek'], access: 'read' },
    { tone: 'rose', icon: 'knowledge', role: 'Firemní znalostní asistent', tasks: ['Najde odpověď ve směrnicích, návodech a zápisech', 'Pomůže novým kolegům se zorientovat', 'Ke každé odpovědi uvede, odkud ji vzal'], access: 'read' },
    { tone: 'rose', icon: 'notes', role: 'Zapisovatel porad', tasks: ['Z poznámek nebo nahrávky sepíše zápis z jednání', 'Vypíše úkoly, termíny a kdo je má na starost', 'Připomenutí rozešle až po vašem odsouhlasení'], access: 'approve' }
  ]],
  ['Provoz a vedení', [
    { tone: 'slate', icon: 'docs', role: 'Technická dokumentace', tasks: ['Dohledá výkres, normu nebo starší zakázku', 'Porovná nový požadavek s tím, co už jste dělali', 'Shrne dlouhou dokumentaci do pár bodů'], access: 'read' },
    { tone: 'slate', icon: 'sensor', role: 'Hlídač provozu', tasks: ['Sleduje hodnoty z čidel a stav strojů', 'Při odchylce upozorní odpovědného člověka', 'Srozumitelně popíše, co se stalo'], access: 'read' },
    { tone: 'slate', icon: 'overview', role: 'Dozor vedení', tasks: ['Přehled o celé firmě na jeden dotaz', 'Ranní shrnutí: zakázky, peníze, rizika', 'O detail z oddělení musí požádat'], access: 'summary' }
  ]]
]

export function AgentAvatar({ icon, tone, size = 'md' }) {
  return <div className={`agent-avatar tone-${tone} size-${size}`} aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[icon]}</svg></div>
}

function AccessBadge({ level }) { return <span className={`access-badge access-${level}`}>{ACCESS[level][0]}</span> }

export function FeaturedAgents() {
  return <>
    <div className="agent-grid">{featured.map((agent) => <Panel key={agent.key} className={`agent-card tone-${agent.tone}`}>
      <div className="agent-top"><AgentAvatar icon={agent.icon} tone={agent.tone} size="lg" /><AccessBadge level={agent.access} /></div>
      <h3>{agent.role}</h3><p className="agent-tagline">{agent.tagline}</p>
      <ul className="agent-tasks">{agent.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
      <p className="agent-limit"><b>Hranice:</b> {agent.limit}</p>
    </Panel>)}</div>
    <div className="agents-more"><p>Každý agent má jednu roli, přístup jen ke svým datům a ve všem se představí jako AI. Začít se dá jedním a další přidávat postupně.</p><Button to="/agenti" eventName="Zobrazit všechny agenty">Všichni agenti a co umí →</Button></div>
  </>
}

export function AgentsPage({ onOpenCookies }) { return <>
  <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">Agenti</div><h1>Agent pro každou <em>opakovanou práci</em></h1><p className="lede">Přehled rolí, které ve firmách nasazujeme nejčastěji. Každého agenta nastavíme na vaše systémy a pravidla. Pokud tu svou rutinu nevidíte, napište nám.</p></div></section>
  <section id="opravneni-agentu"><div className="wrap"><div className="section-head"><div className="eyebrow">Tři úrovně přístupu</div><h2>U každého agenta víte, co smí</h2><p className="section-sub">Úroveň vybíráte vy. Začít se dá opatrně a přístup rozšířit, až agentovi začnete věřit.</p></div>
    <div className="access-legend">{Object.entries(ACCESS).map(([level, [title, text]]) => <div className="access-item" key={level}><AccessBadge level={level} /><p>{text}</p></div>)}</div>
  </div></section>
  {groups.map(([title, agents]) => <section key={title} className="agent-group"><div className="wrap"><div className="section-head"><div className="eyebrow">{title}</div></div>
    <div className="agent-list">{agents.map((agent) => <div className="agent-row" key={agent.role}><AgentAvatar icon={agent.icon} tone={agent.tone} /><div className="agent-row-body"><div className="agent-row-head"><h3>{agent.role}</h3><AccessBadge level={agent.access} /></div><ul className="agent-tasks">{agent.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div></div>)}</div>
  </div></section>)}
  <section id="jak-zacit"><div className="wrap"><div className="agents-start"><div><div className="eyebrow">Jak začít</div><h2>Jeden agent, jeden proces</h2><p className="section-sub">Na bezplatném auditu vybereme rutinu, která vás stojí nejvíc času. Rozsah, cenu a termín dostanete písemně předem. Po měsíci provozu uvidíte, co agent udělal a kolik času ušetřil.</p></div><div className="cta-row"><Button to="/kontakt" primary eventName="Kliknout na konzultaci (agenti)">Domluvit audit zdarma</Button><Link className="text-link" to="/#sluzby">Kolik to stojí</Link></div></div></div></section>
  <Footer onOpenCookies={onOpenCookies} />
</> }
