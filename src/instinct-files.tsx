// Small stand-in for the hosting platform's component library, so the site runs on your own computer.
import React, { useEffect, useState } from 'react';
const cx = (...a: any[]) => a.filter(Boolean).join(' ');
const path = () => (location.hash.replace(/^#/, '') || '/').split('?')[0];
export function useLocation() { const [p, setP] = useState(path()); useEffect(() => { const f = () => { setP(path()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []); return { pathname: p }; }
export function FileRouter({ children }: any) { return <>{children}</>; }
export function Routes({ children }: any) { const { pathname } = useLocation(); let hit: any = null; React.Children.forEach(children, function walk(c: any) { if (Array.isArray(c)) return c.forEach(walk); if (c && c.props && c.props.path === pathname) hit = c.props.element; }); return hit; }
export function Route(_: any) { return null; }
export function Link({ to, children, className, onClick, ...r }: any) { return <a href={'#' + to} className={className} onClick={onClick} {...r}>{children}</a>; }
export function NavLink({ to, end, children, className, onClick }: any) { const { pathname } = useLocation(); const on = end ? pathname === to : pathname === to || pathname.startsWith(to + '/'); return <a href={'#' + to} className={className} aria-current={on ? 'page' : undefined} onClick={onClick}>{children}</a>; }
export function TextLink({ href, children }: any) { return <a href={href} target="_blank" rel="noreferrer">{children}</a>; }
export function Callout({ title, tone, children }: any) { return <div className={cx('ds-callout', 'tone-' + tone)} role="note">{title && <strong>{title}</strong>}<div>{children}</div></div>; }
export function Caption({ children }: any) { return <p className="ds-caption">{children}</p>; }
export function Closing({ children }: any) { return <p className="ds-closing">{children}</p>; }
export function Paragraph({ children }: any) { return <p>{children}</p>; }
export function Text({ children }: any) { return <div className="ds-text">{children}</div>; }
export function Header({ children }: any) { return <header>{children}</header>; }
export function Group({ label, heading, children }: any) { return <section className="ds-group">{label && <div className="ds-label">{label}</div>}{heading ? <h2>{heading}</h2> : null}{children}</section>; }
export function Facts({ items }: any) { return <dl className="ds-facts">{items.map((i: any, k: number) => <div key={k}><dt>{i.label}</dt><dd>{i.value}</dd></div>)}</dl>; }
export function Rows({ children }: any) { return <ol className="ds-rows">{children}</ol>; }
export function Row({ number, name, detail }: any) { return <li className="ds-row"><span className="ds-num">{number}</span><span><strong>{name}</strong>{detail && <small>{detail}</small>}</span></li>; }
export function ChoiceRow({ label, options, value, onChange }: any) { return <div className="ds-choice" role="group" aria-label={label}><span className="ds-label">{label}</span><div>{options.map((o: any) => <button type="button" key={o.value} className={cx('ds-chipbtn', value === o.value && 'is-on')} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>{o.label}</button>)}</div></div>; }
export function TextField({ label, value, onChange }: any) { return <label className="ds-field"><span>{label}</span><input type="text" value={value} onChange={(e) => onChange(e.target.value)} /></label>; }
export function FileButton({ variant, compact, disabled, onClick, children }: any) { return <button type="button" className={cx('ds-btn', 'v-' + (variant || 'primary'), compact && 'is-compact')} disabled={disabled} onClick={onClick}>{children}</button>; }
export function FileCard({ lang, dir, children }: any) { return <div className="ds-card" lang={lang} dir={dir}>{children}</div>; }
export function useLocalState<T>(key: string, init: T): [T, (v: T) => void] {
  const read = () => { try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as T) : init; } catch { return init; } };
  const [v, setV] = useState<T>(read);
  const set = (n: T) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch {} };
  return [v, set];
}
export function useFileContext() { return { isOwnerUser: false }; }
export function useWakeAgent() { return { status: 'unavailable', busy: false, canRetry: false, retryAfterMs: 0, message: 'الإرسال غير متاح في النسخة المحلية.', retry() {}, wakeAgent(_: any) {} }; }
