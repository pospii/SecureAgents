import { Link, NavLink } from './router'
import { useEffect, useState } from 'react'
import { track } from '@vercel/analytics/react'

function useHeaderVisibility() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let lastY = window.scrollY
    const update = () => {
      const y = window.scrollY
      const delta = y - lastY
      setScrolled(y > 8)
      if (y < 80) setHidden(false)
      else if (delta > 8) setHidden(true)
      else if (delta < -8) setHidden(false)
      lastY = y
    }
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return { hidden, scrolled }
}

// Textové logo: jen písmo, „w“ jemně v akcentové barvě.
export function Logo() { return <span className="logo">Net<span className="logo-w">w</span>io</span> }

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { hidden: hiddenByScroll, scrolled } = useHeaderVisibility()
  return <header className={`site${hiddenByScroll && !open ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}`}><div className="wrap"><Link className="brand" to="/" onClick={close} aria-label="Netwio – úvodní stránka"><Logo /><span className="brand-sub" aria-hidden="true">AI agenti pro firmy</span></Link><button className={`nav-toggle${open ? ' is-open' : ''}`} onClick={() => setOpen((value) => !value)} aria-label={open ? 'Zavřít menu' : 'Otevřít menu'} aria-expanded={open}><span /><span /><span /></button><nav className={`site${open ? ' is-open' : ''}`}><NavLink to="/" onClick={close}>Domů</NavLink><NavLink to="/agenti" onClick={close}>Agenti</NavLink><NavLink to="/jak-to-funguje" onClick={close}>Bezpečnost</NavLink><NavLink to="/o-nas" onClick={close}>O nás</NavLink><NavLink to="/blog" onClick={close}>Blog</NavLink><NavLink to="/faq" onClick={close}>FAQ</NavLink><NavLink to="/kontakt" onClick={close}>Kontakt</NavLink></nav></div></header>
}

export function Panel({ children, className = '' }) {
  return <div className={`panel ${className}`}>{children}</div>
}

export function Button({ children, to, primary = false, eventName, ...props }) {
  const className = `btn${primary ? ' btn-primary' : ''}`
  const onClick = (event) => { if (eventName && localStorage.getItem('secureagents_cookie_consent') === 'accepted') track(eventName); props.onClick?.(event) }
  return to.startsWith('mailto:') ? <a className={className} href={to} onClick={onClick} {...props}>{children}</a> : <Link className={className} to={to} onClick={onClick} {...props}>{children}</Link>
}

export function AsideCta({ title, children }) {
  return <Panel className="content-aside"><div className="tier">Konzultace zdarma</div><h3>{title}</h3><p>{children}</p><Button to="/kontakt" primary eventName="Kliknout na konzultaci (boční panel)">Nezávazná konzultace</Button><a className="aside-mail" href="mailto:info@secureagents.cz">info@secureagents.cz</a></Panel>
}

export function Footer({ technical = false, onOpenCookies }) {
  const [copied, setCopied] = useState('')
  const copyOnClick = (value, key) => () => { navigator.clipboard?.writeText(value).then(() => { setCopied(key); setTimeout(() => setCopied(''), 1800) }).catch(() => {}) }
  return <footer><div className="wrap"><div><h3>{technical ? 'Máte technickou otázku, na kterou tu nevidíte odpověď?' : 'Kterou práci byste agentovi předali jako první?'}</h3><div className="cta-row"><Button to="mailto:info@secureagents.cz" primary eventName="Kontaktovat e-mailem" onClick={copyOnClick('info@secureagents.cz', 'email')}>{copied === 'email' ? 'E-mail zkopírován ✓' : 'info@secureagents.cz'}</Button>{technical && <Button to="/#sluzby">Zpět na služby</Button>}</div></div><nav className="foot-nav"><Link to="/">Domů</Link><Link to="/agenti">Agenti</Link><Link to="/jak-to-funguje">Bezpečnost</Link><Link to="/o-nas">O nás</Link><Link to="/blog">Blog</Link><Link to="/faq">FAQ</Link><Link to="/kontakt">Kontakt</Link></nav><div className="foot-meta"><div className="foot-brand"><Logo /><span className="brand-sub">AI agenti pro firmy</span></div><div>Bc. Adam Pospíšek, IČO 30365856</div><div><Link to="/ai-agenti-ostrava">Ostrava</Link> / <Link to="/ai-agenti-brno">Brno</Link>, ČR</div><div><a href="tel:+420606331442" onClick={copyOnClick('+420 606 331 442', 'phone')}>{copied === 'phone' ? 'Telefon zkopírován ✓' : '+420 606 331 442'}</a></div></div></div><div className="foot-bottom"><div className="wrap foot-bottom-row"><span>© 2026 Netwio · Adam Pospíšek, IČO 30365856, fyzická osoba zapsaná v živnostenském rejstříku</span><div className="foot-bottom-links"><Link to="/ochrana-soukromi">Ochrana soukromí</Link><button className="text-button" onClick={onOpenCookies}>Nastavení cookies</button></div></div></div></footer>
}

export function CookieBanner({ onSave }) {
  const [details, setDetails] = useState(false)
  return <aside className="cookie-banner" aria-label="Nastavení cookies" role="dialog"><div className="cookie-copy"><h2>Máte kontrolu nad analytikou.</h2><p>S vaším souhlasem zapneme anonymizované měření návštěvnosti a výkonu webu. Bez něj ukládáme jen vaši volbu.</p>{details && <p className="cookie-details"><b>Analytické:</b> Vercel Analytics a Speed Insights. Můžete je kdykoli vypnout v nastavení cookies.</p>}<button className="text-button" onClick={() => setDetails((value) => !value)} aria-expanded={details}>{details ? 'Skrýt podrobnosti' : 'Zobrazit podrobnosti'}</button></div><div className="cookie-actions"><button className="btn" onClick={() => onSave('rejected')}>Jen nezbytné</button><button className="btn btn-primary" onClick={() => onSave('accepted')}>Povolit analytiku</button><Link className="text-link" to="/ochrana-soukromi">Zásady ochrany soukromí</Link></div></aside>
}

function useScrolledPast(threshold) {
  const [past, setPast] = useState(false)
  useEffect(() => { const update = () => setPast(window.scrollY > threshold); update(); addEventListener('scroll', update, { passive: true }); return () => removeEventListener('scroll', update) }, [threshold])
  return past
}

export function ScrollToTop({ hidden = false }) {
  const scrolled = useScrolledPast(420)
  return <button className={`scroll-top${scrolled && !hidden ? ' is-visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Přejít na začátek stránky" title="Nahoru">↑<span>Nahoru</span></button>
}

export function FloatingConsult({ hidden = false }) {
  const visible = useScrolledPast(420)
  const [dismissed, setDismissed] = useState(false)
  const onClick = () => { if (localStorage.getItem('secureagents_cookie_consent') === 'accepted') track('Klik na plovoucí CTA') }
  return <div className={`consult-cta${visible && !hidden && !dismissed ? ' is-visible' : ''}`}><Link to="/kontakt" onClick={onClick}>Domluvit konzultaci</Link><button className="consult-close" onClick={() => setDismissed(true)} aria-label="Zavřít nabídku konzultace">×</button></div>
}

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', interest: '', message: '' })
  const [status, setStatus] = useState('idle')
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const openMailClient = () => { const body = [`Jméno: ${form.name}`, `E-mail: ${form.email}`, `Firma: ${form.company}`, `Zájem: ${form.interest}`, '', form.message].join('\n'); window.location.href = `mailto:info@secureagents.cz?subject=${encodeURIComponent('Poptávka z webu SecureAgents')}&body=${encodeURIComponent(body)}` }
  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    if (localStorage.getItem('secureagents_cookie_consent') === 'accepted') track('Odeslat poptávku', { interest: form.interest })
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!response.ok) throw new Error('send-failed')
      setStatus('sent')
      setForm({ name: '', email: '', company: '', interest: '', message: '' })
    } catch {
      setStatus('error')
      openMailClient()
    }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-grid"><label>Jméno<input required name="name" value={form.name} onChange={update} autoComplete="name" /></label><label>E-mail<input required type="email" name="email" value={form.email} onChange={update} autoComplete="email" /></label><label>Firma<input required name="company" value={form.company} onChange={update} autoComplete="organization" /></label><label>Co vás zajímá?<select required name="interest" value={form.interest} onChange={update}><option value="">Vyberte možnost</option><option>Audit a návrh nasazení</option><option>Nasazení AI agenta</option><option>Správa a rozvoj</option><option>Bezpečnostní audit</option><option>Jiné</option></select></label></div><label>Co chcete automatizovat?<textarea required name="message" value={form.message} onChange={update} placeholder="Například e-maily, pravidelné přehledy nebo propojení s CRM…" rows="5" /></label><button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Odesílám…' : 'Odeslat poptávku'}</button>{status === 'sent' && <p className="form-message" role="status">Díky! Poptávku jsme přijali a brzy se ozveme.</p>}{status === 'error' && <p className="form-message" role="status">Nepodařilo se to odeslat rovnou, otevíráme váš e-mailový klient s předvyplněnou zprávou.</p>}<p className="form-note">Odesláním poptávky nám pošlete uvedené údaje na info@secureagents.cz.</p></form>
}
