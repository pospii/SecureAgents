import { AsideCta, Button, Footer } from './components'
import { LOCATIONS, steps } from './locations'
import { Link, usePath } from './router'

function SectionHead({ eyebrow, title, children }) { return <div className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{children && <p className="section-sub">{children}</p>}</div> }

export function LocalPage({ onOpenCookies }) {
  const path = usePath()
  const page = LOCATIONS[path]
  if (!page) return null
  const [otherPath, otherCity] = page.other
  return <>
    <section className="hero compact no-border"><div className="wrap"><div className="eyebrow">{page.eyebrow}</div><h1>{page.h1[0]}<em>{page.h1[1]}</em></h1><p className="lede">{page.lede}</p><div className="cta-row"><Button to="/kontakt" primary eventName={`Kliknout na konzultaci (${page.city})`}>Domluvit audit zdarma</Button><Button to="/agenti">Přehled agentů</Button></div></div></section>
    {page.industry && <section id="obor" className="lead-section"><div className="wrap wide"><div className="section-head"><h2>{page.industry.title}</h2><p className="section-sub">{page.industry.text}</p></div></div></section>}
    <section id="proc"><div className="wrap"><SectionHead eyebrow="01 · Proč osobně" title={`Co znamená mít dodavatele ${page.h1[1]}`} /><div className="why-grid">{page.why.map(([title, text]) => <div className="why-item" key={title}><h4>{title}</h4><p>{text}</p></div>)}</div></div></section>
    <section id="obory"><div className="wrap"><SectionHead eyebrow="02 · Kde začít" title="S čím firmy v regionu obvykle začínají">{page.sectorsIntro}</SectionHead><div className="why-grid two">{page.sectors.map(([title, text]) => <div className="why-item" key={title}><h4>{title}</h4><p>{text}</p></div>)}</div><div className="callout local-links"><b>Každý agent má jednu roli.</b> Recepční nevidí do účetnictví a účetní nevidí do personalistiky. Kde agent potřebuje údaj z jiného oddělení, musí o něj požádat. Víc na stránce <Link to="/jak-to-funguje">Bezpečnost</Link>.</div></div></section>
    <section id="postup"><div className="wrap"><SectionHead eyebrow="03 · Postup" title="Od první schůzky po provoz" /><ol className="process">{steps.map(([number, title, text]) => <li className="step" key={number}><div className="num" aria-hidden="true">{number}</div><h4>{title}</h4><p>{text}</p></li>)}</ol></div></section>
    <section id="dotazy"><div className="wrap content-layout"><div className="content-page local-faq"><SectionHead eyebrow="04 · Časté dotazy" title={`AI agenti ${page.h1[1]} — na co se ptáte`} />{page.faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}<h3>Kde působíme</h3><p>{page.area}</p><p>Pravidelně pracujeme také v <Link to={otherPath}>{otherCity}</Link>. Jak zavedení AI agenta připravit, aby bylo bezpečné, popisujeme v článku <Link to="/blog/jak-zavest-ai-agenty-bezpecne">Jak zavést AI agenty do firmy bezpečně</Link>.</p></div><AsideCta title={`Audit ve vaší firmě ${page.h1[1]} zdarma`}>Napište nám, co vás zdržuje. Ozveme se a domluvíme schůzku u vás.</AsideCta></div></section>
    <Footer onOpenCookies={onOpenCookies} />
  </>
}
