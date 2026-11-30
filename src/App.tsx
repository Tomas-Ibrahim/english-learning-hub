import React, { useMemo, useState } from 'react';
import { Callout, Caption, ChoiceRow, Closing, Facts, FileButton, FileCard, Group, Header, Link, NavLink, Paragraph, Route, Routes, Row, Rows, Text, TextField, TextLink, useFileContext, useLocation, useWakeAgent } from '@instinct/files';
import { DATA } from './data';
import { ICONS } from './icons';

const D = DATA;
const SEC: Record<string, any> = Object.fromEntries(D.sections.map((s: any) => [s.key, s]));
const POST: Record<number, any> = Object.fromEntries(D.posts.map((p: any) => [p.n, p]));
const RES: Record<string, any> = Object.fromEntries(D.resources.map((r: any) => [r.id, r]));
const APP: Record<string, any> = Object.fromEntries(D.apps.map((r: any) => [r.id, r]));
const EXP: Record<string, any> = Object.fromEntries(D.explanations.map((r: any) => [r.id, r]));
const STEP: Record<string, any> = Object.fromEntries(D.steps.map((r: any) => [r.id, r]));
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const UNSTATED = 'غير محدد في المصدر';
const STATUS_AR: Record<string, string> = { ok: 'يعمل', dead: 'ميت (404)', unconfirmed: 'غير مؤكد', none: 'اسم فقط', fb: 'فيسبوك' };
const CONF_AR: Record<string, string> = { high: 'ثقة مرتفعة', medium: 'ثقة متوسطة', long: 'لم يُراجع (فيديو طويل)' };
const KIND_AR: Record<string, string> = { vulgar: 'ألفاظ نابية', 'not-english': 'ليس تعليم إنجليزي', promo: 'ترويجي', claim: 'ادعاء غير متحقق', medium: 'متوسط الثقة', mature: 'عبارات حادة', long: 'فيديو طويل' };
const secName = (k: string) => `${SEC[k].ar} (${SEC[k].en})`;
import { AUDIO_FILES } from './audio';
import { WORDS, PER, PASS } from './words';
import bgRussian from './art/bg_russian.jpg';
import bgMafia from './art/bg_mafia.jpg';
import gRu1 from './art/g_ru1.jpg';
import gRu2 from './art/g_ru2.jpg';
import gRu3 from './art/g_ru3.jpg';
import gM1 from './art/g_m1.jpg';
import gM2 from './art/g_m2.jpg';
import gM3 from './art/g_m3.jpg';
import hRussian from './art/h_russian.jpg';
import hMafia from './art/h_mafia.jpg';
import { BUILDS } from './assembly';
import { IDIOMS } from './idioms';
import { VIDEOS } from './videos';
import { AccountPage, useLocalState } from './backend';
import GRAM from './grammar.json';
import bgGreen from './art/bg_green.jpg';
import bgRed from './art/bg_red.jpg';
import bgGold from './art/bg_gold.jpg';
import bgTeal from './art/bg_teal.jpg';
import bgPurple from './art/bg_purple.jpg';
import bgPink from './art/bg_pink.jpg';
import bgOrange from './art/bg_orange.jpg';
import bgBlue from './art/bg_blue.jpg';
import bgNight from './art/bg_night.jpg';
import bgYellow from './art/bg_yellow.jpg';
import bgIce from './art/bg_ice.jpg';
import bgMagenta from './art/bg_magenta.jpg';
import bgCoral from './art/bg_coral.jpg';
import bgEmerald from './art/bg_emerald.jpg';
import bgGray from './art/bg_gray.jpg';
class Boundary extends React.Component<any, { err: boolean }> {
    state = { err: false };
    static getDerivedStateFromError() { return { err: true }; }
    render() { return this.state.err ? <Callout title="تعذّر عرض هذه الصفحة" tone="warning">حدث خطأ في هذه الصفحة فقط. اختر قسماً آخر من الأعلى.</Callout> : this.props.children; }
}
const COLORS: Record<string, any> = {
    green: { ar: 'أخضر', img: bgGreen, a: '#4ccf92', aL: '#1c7a4e', veil: '5,28,18', mood: 'هدوء وتركيز', credit: 'Harsh Raghavani', pid: 'green-leaves-in-black-background-9378839' },
    red: { ar: 'أحمر', img: bgRed, a: '#ff6b6f', aL: '#b3262d', veil: '46,6,10', mood: 'طاقة وحماس', credit: 'Danny Graphy', pid: 'silhouetted-mountain-against-a-bright-red-and-yellow-sky-19472439' },
    gold: { ar: 'ذهبي', img: bgGold, a: '#e3b25c', aL: '#8f5f12', veil: '40,26,6', mood: 'دفء وثقة', credit: 'Stephen Leonardi', pid: 'golden-sunset-over-desert-sand-dunes-28639076' },
    teal: { ar: 'تيل', img: bgTeal, a: '#38d0dd', aL: '#0d7580', veil: '3,38,46', mood: 'صفاء وانسياب', credit: 'Renato Rocca', pid: 'turquoise-sea-surface-8278194' },
    gray: { ar: 'رمادي', img: bgGray, a: '#b4c0cb', aL: '#3f4c58', veil: '18,21,25', mood: 'اتزان وجدية', credit: 'Francesco Ungaro', pid: 'foggy-mountain-under-gray-sky-13007779' },
    purple: { ar: 'بنفسجي', img: bgPurple, a: '#b79cff', aL: '#5b3fc4', veil: '24,12,46', mood: 'إلهام وهدوء', credit: 'Michaela St', pid: 'purple-lavender-field-20532886' },
    pink: { ar: 'وردي', img: bgPink, a: '#ff8fc0', aL: '#b02a6b', veil: '48,12,30', mood: 'خفة وبهجة', credit: 'Taryn Elliott', pid: 'pink-cherry-blossom-and-blue-sky-4198568' },
    orange: { ar: 'برتقالي', img: bgOrange, a: '#ff9a4d', aL: '#b34a0a', veil: '46,20,6', mood: 'نشاط وتفاؤل', credit: 'Francesco Ungaro', pid: 'orange-sky-over-the-sea-8841239' },
    blue: { ar: 'أزرق', img: bgBlue, a: '#6ab0ff', aL: '#1d5fb8', veil: '6,20,46', mood: 'عمق وثقة', credit: 'Ahmet', pid: 'aerial-view-of-blue-ocean-waves-34225020' },
    night: { ar: 'ليلي', img: bgNight, a: '#9aa8ff', aL: '#3a47b0', veil: '8,10,30', mood: 'تركيز وسكينة', credit: 'Hristo Fidanov', pid: 'scenic-view-of-night-sky-1252869' },
    yellow: { ar: 'أصفر', img: bgYellow, a: '#ffd84a', aL: '#946c00', veil: '40,32,4', mood: 'سعادة وطاقة', credit: 'Tomy Mathew', pid: 'yellow-sunflowers-blossoming-on-a-field-18540028' },
    ice: { ar: 'ثلجي', img: bgIce, a: '#cfe3f5', aL: '#456a8a', veil: '20,26,34', mood: 'نقاء وبساطة', credit: 'Sabina Kallari', pid: 'white-snow-on-mountain-19510609' },
    magenta: { ar: 'فوشيا', img: bgMagenta, a: '#f080ff', aL: '#9b1fb3', veil: '36,10,46', mood: 'جرأة وإبداع', credit: 'James Collington', pid: 'vibrant-bougainvillea-flowers-in-bloom-30403178' },
    coral: { ar: 'مرجاني', img: bgCoral, a: '#ff8a7a', aL: '#b8402f', veil: '34,10,22', mood: 'حيوية وفضول', credit: 'Collab Media', pid: 'dramatic-pink-sky-at-dusk-15338522' },
    emerald: { ar: 'زمردي', img: bgEmerald, a: '#5fe0b0', aL: '#0f7a58', veil: '4,26,22', mood: 'نمو وصبر', credit: 'Gabriel Ramos', pid: 'aerial-view-of-a-dense-forest-in-fog-16055090' },
    russian: { ar: 'روسي', img: bgRussian, hero: hRussian, hpos: 'center 45%', a: '#8fc1ff', aL: '#1f4f94', veil: '11,17,27', mood: 'الكرملين · الشتاء · الصلابة', credit: 'Anna Bogatova', pid: 'winter-scene-at-moscow-s-red-square-30698480', hcredit: 'Marina Endzhirgli', hpid: 'st-basil-s-cathedral-in-winter-snow-moscow-30116207', build: 'ak', gallery: [{ img: gRu1, t: 'حرس الكرملين بالزي الشتوي، موسكو', c: 'Serg Alesenko', p: 'soldiers-parade-during-ceremony-11570392' }, { img: gRu2, t: 'الميدان الأحمر في الشتاء', c: 'Anna Bogatova', p: 'winter-scene-at-moscow-s-red-square-30698480' }, { img: gRu3, t: 'كاتدرائية القديس باسيل تحت الثلج', c: 'Marina Endzhirgli', p: 'st-basil-s-cathedral-in-winter-snow-moscow-30116207' }] },
    mafia: { ar: 'مافيا', img: bgMafia, hero: hMafia, hpos: 'center 45%', a: '#d4af5a', aL: '#7a5a10', veil: '7,6,9', mood: 'العائلة · الاحترام أولاً', credit: 'Weslley Rodrigues', pid: 'vintage-car-in-moody-black-and-white-30730304', hcredit: 'joao Guerreiro', hpid: 'classic-car-in-rain-10874801', build: 'mafia', gallery: [{ img: gM1, t: 'سيارة كلاسيكية تحت المطر', c: 'joao Guerreiro', p: 'classic-car-in-rain-10874801' }, { img: gM2, t: 'سيارة قديمة بالأبيض والأسود', c: 'Weslley Rodrigues', p: 'vintage-car-in-moody-black-and-white-30730304' }, { img: gM3, t: 'رجل بقبعة فيدورا', c: 'Ayomide Isaac', p: 'a-grayscale-of-a-man-wearing-a-coat-and-a-fedora-hat-14854333' }] },
};
function themeVars(color: string, mode: string): Record<string, string> {
    const c = COLORS[color] || COLORS.green; const d = mode === 'dark';
    return d ? { '--ds-ink': '#f1f5f3', '--ds-ink-2': '#cdd8d2', '--ds-ink-3': '#a9b8b0', '--ds-ink-4': '#889890', '--ds-hairline': 'rgba(255,255,255,.2)', '--ds-white': `rgba(${c.veil},.55)`, '--ds-raised': `rgba(${c.veil},.6)`, '--ds-page': `rgb(${c.veil})`, '--ds-teal': c.a, '--ds-foreground-1': '#f1f5f3', '--ds-background-1': `rgba(${c.veil},.7)`, '--ds-background-2': `rgba(${c.veil},.6)`, '--elh-a': c.a, '--elh-on': '#06120c', '--elh-glass': `rgba(${c.veil},.52)`, '--elh-line': 'rgba(255,255,255,.22)' }
        : { '--ds-ink': '#15221b', '--ds-ink-2': '#37483f', '--ds-ink-3': '#5a6c62', '--ds-ink-4': '#82948a', '--ds-hairline': 'rgba(0,0,0,.14)', '--ds-white': 'rgba(255,255,255,.80)', '--ds-raised': 'rgba(255,255,255,.7)', '--ds-page': '#f4f6f4', '--ds-teal': c.aL, '--ds-foreground-1': '#15221b', '--ds-background-1': 'rgba(255,255,255,.85)', '--ds-background-2': 'rgba(255,255,255,.7)', '--elh-a': c.aL, '--elh-on': '#ffffff', '--elh-glass': 'rgba(255,255,255,.72)', '--elh-line': 'rgba(0,0,0,.14)' };
}
const SEC_ORDER = ['L', 'S', 'SH', 'P', 'V', 'G', 'R', 'W', 'E', 'AI', 'M'];
const AUDIO: Record<string, string> = AUDIO_FILES;

function T({ children }: { children: React.ReactNode }) { return <span className="elh-tag">{children}</span>; }
function Tags({ items }: { items: React.ReactNode[] }) { return <div className="elh-tags">{items.map((x, i) => <T key={i}>{x}</T>)}</div>; }
function Ext({ href, children }: { href: string; children: React.ReactNode }) { return <TextLink href={href}>{children}</TextLink>; }
function Bdi({ children }: { children: React.ReactNode }) { return <bdi>{children}</bdi>; }

function PostLinks({ ids }: { ids: number[] }) {
    if (!ids.length) return null;
    return <div className="elh-chips">{ids.map((n) => <Link key={n} className="elh-chip" to={`/p/${n}`}>منشور {n}</Link>)}</div>;
}
function Related({ r }: { r: any }) {
    const res = (r.resources || []) as string[]; const apps = (r.apps_ids || r.apps || []) as string[]; const exps = (r.explanations || []) as string[]; const steps = (r.steps || []) as string[];
    const any = res.length || (r.apps && typeof r.apps[0] === 'string' ? r.apps.length : (r.apps_ids || []).length) || exps.length || steps.length;
    if (!any) return null;
    return <div className="elh-related">
        <p className="elh-rel-h">مرتبط</p>
        <div className="elh-chips">
            {res.map((id) => <Link key={id} className="elh-chip" to={`/r/${id}`}>مصدر: <bdi>{RES[id].name}</bdi></Link>)}
            {apps.map((id) => <Link key={id} className="elh-chip" to={`/a/${id}`}>تطبيق: <bdi>{APP[id].name}</bdi></Link>)}
            {exps.map((id) => <Link key={id} className="elh-chip" to={`/e/${id}`}>شرح: {EXP[id].title}</Link>)}
            {steps.map((id) => <Link key={id} className="elh-chip" to={`/roadmap#${id}`}>خطوة: {STEP[id].title}</Link>)}
        </div>
    </div>;
}

function LinkList({ links }: { links: any[] }) {
    if (!links.length) return <Caption>لا روابط مباشرة في المنشورات لهذا المصدر.</Caption>;
    return <ul className="elh-links">{links.map((l, i) => <li key={i}><Ext href={l.url}>{l.label}</Ext> <span className={`elh-st elh-st-${l.status}`}>{STATUS_AR[l.status]}</span></li>)}</ul>;
}

/* ---------- cards ---------- */
function ResourceCard({ r, open }: { r: any; open?: boolean }) {
    return <article className="elh-card" id={r.id}>
        <header>
            <h3 className="elh-card-t"><Link to={`/r/${r.id}`}><bdi>{r.name}</bdi></Link></h3>
            <Tags items={[r.kind, ...r.skills.map((k: string) => SEC[k].ar), ...r.levels]} />
        </header>
        <p className="elh-p">{r.desc}</p>
        {open && <>
            <Facts items={[{ label: 'كيف تستخدمه', value: r.how }, { label: 'التكلفة', value: r.cost }, { label: 'ثقة التعريف', value: CONF_AR[r.conf] || r.conf }]} />
        </>}
        {r.flag && <Callout title="قبل أن تعتمد عليه" tone="warning">{r.flag}</Callout>}
        {!open && <p className="elh-meta">المنشورات: {r.posts.join('، ')}</p>}
        {open && <><p className="elh-rel-h">الروابط</p><LinkList links={r.links} /><p className="elh-rel-h">المنشورات الأصلية</p><PostLinks ids={r.posts} /><Related r={r} /></>}
    </article>;
}
function AppIcon({ a }: { a: any }) {
    if (ICONS[a.id]) return <img className="elh-icon" src={ICONS[a.id]} alt={`شعار ${a.name} من صفحة المتجر`} width={56} height={56} />;
    return <span className="elh-icon elh-icon-letter" aria-hidden="true">{String(a.name).trim().charAt(0).toUpperCase()}</span>;
}
function AppCard({ a, open }: { a: any; open?: boolean }) {
    return <article className="elh-card elh-app" id={a.id}>
        <div className="elh-app-top">
            <AppIcon a={a} />
            <div>
                <h3 className="elh-card-t"><Link to={`/a/${a.id}`}><bdi>{a.name}</bdi></Link></h3>
                <Tags items={[a.group, ...a.skills.map((k: string) => SEC[k].ar)]} />
            </div>
        </div>
        <p className="elh-p">{a.desc}</p>
        <Facts items={[{ label: 'الأنظمة', value: a.os.length ? a.os.join('، ') : 'غير مؤكد' }, { label: 'التكلفة', value: a.cost }, { label: 'المستوى', value: a.levels.join('، ') }]} />
        <div className="elh-btns">
            {a.play && <Ext href={a.play}>Google Play</Ext>}
            {a.ios && <Ext href={a.ios}>App Store</Ext>}
            {a.site && <Ext href={a.site}>الموقع الرسمي</Ext>}
            {!a.play && !a.ios && !a.site && <span className="elh-meta">لا رابط مؤكد</span>}
        </div>
        {a.note && <Caption>{a.note}</Caption>}
        {open && <><p className="elh-rel-h">المنشورات الأصلية</p><PostLinks ids={a.posts} /><Related r={{ resources: a.resources, explanations: a.explanations, steps: a.steps }} /></>}
    </article>;
}
function useXpx() { const [x, setX] = useLocalState<Record<string, number>>('elh-xpx.v1', {}); return { x, add: (k: string, v: number) => { if (!x[k]) setX({ ...x, [k]: v }); } }; }
function useDone() { const [done, setDone] = useLocalState<number[]>('elh-done.v1', []); const has = (n: number) => done.includes(n); const toggle = (n: number) => setDone(has(n) ? done.filter((x) => x !== n) : [...done, n]); return { done, has, toggle }; }
function PostRow({ p }: { p: any }) {
    const dn = useDone();
    return <li className="elh-prow">
        <Link to={`/p/${p.n}`} className="elh-prow-l"><span className="elh-num">{dn.has(p.n) ? '✓' : p.n}</span><span className="elh-prow-t">{p.title}</span></Link>
        <Tags items={[p.type, CONF_AR[p.confLevel], ...(p.flag ? [KIND_AR[p.flag.kind]] : [])]} />
    </li>;
}
function SkillFilter({ skill, setSkill }: { skill: string; setSkill: (s: string) => void }) {
    return <ChoiceRow label="المهارة" options={[{ value: 'all', label: 'الكل' }, ...D.sections.map((s: any) => ({ value: s.key, label: s.ar }))]} value={skill} onChange={setSkill} />;
}
function LevelFilter({ level, setLevel }: { level: string; setLevel: (s: string) => void }) {
    return <ChoiceRow label="المستوى" options={[{ value: 'all', label: 'الكل' }, ...LEVELS.map((l) => ({ value: l, label: l })), { value: 'u', label: 'غير محدد' }]} value={level} onChange={setLevel} />;
}
const lvlOk = (levels: string[], level: string) => level === 'all' || (level === 'u' ? levels.includes(UNSTATED) || levels.length === 0 : levels.some((x) => x === level || x.includes(level)));

const ColorCtx = React.createContext<string>('green');
const MOTIF: Record<string, React.ReactNode> = {
    star: <path d="M32 2l7.4 15.2 16.6 2.3-12 11.8 2.9 16.6L32 39.8 17.1 47.9 20 31.3 8 19.5l16.6-2.3z" />,
    tank: <g><rect x="4" y="38" width="52" height="12" rx="6" /><path d="M14 38l6-12h24l6 12z" /><rect x="40" y="29" width="22" height="4" rx="2" /><circle cx="12" cy="44" r="3" fill="rgba(0,0,0,.45)" /><circle cx="26" cy="44" r="3" fill="rgba(0,0,0,.45)" /><circle cx="40" cy="44" r="3" fill="rgba(0,0,0,.45)" /><circle cx="50" cy="44" r="3" fill="rgba(0,0,0,.45)" /></g>,
    jet: <path d="M2 26l24-4 14-18h6l-6 18 14 2 4 4-4 4-14 2 6 18h-6L26 38 2 34z" />,
    hat: <g><ellipse cx="32" cy="38" rx="28" ry="7" /><path d="M16 36c0-16 7-24 16-24s16 8 16 24z" /><rect x="16" y="30" width="32" height="4" fill="rgba(0,0,0,.45)" /></g>,
    tommy: <g><rect x="0" y="17" width="4" height="9" rx="1" /><rect x="3" y="19" width="22" height="5" rx="1" /><rect x="24" y="15" width="24" height="12" rx="2.5" /><circle cx="36" cy="37" r="9" /><circle cx="36" cy="37" r="3.5" fill="rgba(0,0,0,.45)" /><rect x="12" y="24" width="4.5" height="13" rx="1.5" /><rect x="44" y="25" width="5" height="15" rx="1.5" transform="rotate(12 46 27)" /><path d="M47 16l16 5v8l-16-4z" /></g>,
};
const kindFor = (color: string, n: number) => color === 'russian' ? 'ak' : color === 'mafia' ? (n % 2 === 1 ? 'tommy' : 'car') : null;
function useBuilds() {
    const [bp, setBp] = useLocalState<Record<string, number>>('elh-build.v1', {});
    const best = (kind: string) => Object.keys(bp).filter((k) => k.startsWith(kind + '-')).reduce((m, k) => Math.max(m, bp[k] || 0), 0);
    return { bp, best, save: (kind: string, n: number, v: number) => setBp({ ...bp, [`${kind}-${n}`]: Math.max(bp[`${kind}-${n}`] || 0, v) }) };
}
function Assembly({ kind, count, fresh }: { kind: string; count: number; fresh?: boolean }) {
    const B = BUILDS[kind]; const len = B.pieces.length; const cnt = Math.min(count, len);
    return <div className={'asm' + (cnt >= len ? ' is-done' : '')}>
        <svg viewBox={B.vb} role="img" aria-label={`${B.title}: ${cnt} من ${len} قطع`}>
            <g className="asm-ghost" dangerouslySetInnerHTML={{ __html: B.pieces.map((p) => p.s).join('') }} />
            {B.pieces.map((p, i) => i < cnt ? <g key={i} className={'asm-p' + (fresh && i === cnt - 1 ? ' asm-new' : '')} style={{ ['--fx' as any]: p.fx + 'px', ['--fy' as any]: p.fy + 'px' }} dangerouslySetInnerHTML={{ __html: p.s }} /> : null)}
        </svg>
        <p className="asm-cap">{cnt >= len ? B.done : `${B.title}: ${cnt} من ${len} قطع${cnt ? ' · آخر قطعة: ' + B.pieces[cnt - 1].n : ''}`}</p>
    </div>;
}
function Deco() {
    return <svg className="elh-deco" viewBox="0 0 400 200" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
        <g stroke="currentColor" strokeWidth="1.4" fill="none">{Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (i / 16); return <line key={i} x1={200 + Math.cos(Math.PI + a) * 26} y1={200 + Math.sin(Math.PI + a) * 26} x2={200 + Math.cos(Math.PI + a) * 190} y2={200 + Math.sin(Math.PI + a) * 190} />; })}
            <path d="M90 200 A110 110 0 0 1 310 200" /><path d="M126 200 A74 74 0 0 1 274 200" /><path d="M160 200 A40 40 0 0 1 240 200" /></g>
    </svg>;
}
function ThemeExtras() {
    const col = React.useContext(ColorCtx); const C = COLORS[col];
    const { best } = useBuilds();
    if (!C || !C.gallery) return null;
    const kinds = col === 'mafia' ? ['tommy', 'car'] : ['ak'];
    return <>
        <Group label={col === 'mafia' ? 'ورشة العائلة' : 'ورشة السلاح'} heading="ركّب القطع من الامتحانات">
            <p className="elh-p">في كل امتحان من كلمات اليوم، كل إجابة صح تركّب قطعة. لما تجيب كل الإجابات صح تكتمل الصورة.{col === 'mafia' ? ' الدروس الفردية (1، 3، 5) تركّب التومسون، والزوجية (2، 4) تركّب السيارة.' : ' كل الدروس تركّب الكلاشنكوف.'}</p>
            <div className="asm-row">{kinds.map((k) => <Assembly key={k} kind={k} count={best(k)} />)}</div>
            <Caption>الصورة تُظهر أفضل نتيجة وصلت لها في أي درس. التقدم محفوظ على هذا الجهاز فقط.</Caption>
        </Group>
        <Group label="معرض التصميم" heading={`صور حقيقية بطابع ${C.ar}`}>
            <div className="elh-gal">{C.gallery.map((g: any, i: number) => <figure key={i} className="elh-gal-i"><img src={g.img} alt={g.t} loading="lazy" /><figcaption>{g.t} · <a href={`https://www.pexels.com/photo/${g.p}/`} target="_blank" rel="noreferrer">{g.c} على Pexels</a></figcaption></figure>)}</div>
            <Caption>الصور من Pexels (رخصة استخدام حر). صور الغلاف والخلفية في المافيا معدّلة بالأبيض والأسود من تصميمي. رسومات القطع (التومسون والسيارة والكلاشنكوف) رسمتها بنفسي بالكود.</Caption>
        </Group>
    </>;
}

/* ---------- daily words ---------- */
function rng(seed: number) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function shuffle<T>(a: T[], r: () => number) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function lessonWords(n: number) { return WORDS.slice((n - 1) * PER, n * PER); }
const LESSONS = Math.ceil(WORDS.length / PER);
function makeQuiz(n: number) {
    const ws = lessonWords(n); const r = rng(n * 7 + 3);
    const allEn = WORDS.flatMap((w: any) => [w.w, ...w.syn, ...w.ant]);
    return ws.map((w: any, i: number) => {
        const kind = i % 2 === 0 ? 'meaning' : (w.ant.length ? 'ant' : 'syn');
        if (kind === 'meaning') {
            const wrong = shuffle(WORDS.filter((x: any) => x.w !== w.w), r).slice(0, 3).map((x: any) => x.ar);
            return { q: w.w, ipa: w.ipa, prompt: 'ما معنى هذه الكلمة؟', rtl: false, opts: shuffle([w.ar, ...wrong], r), ans: w.ar, why: `${w.w} = ${w.ar}` };
        }
        const good = kind === 'ant' ? w.ant[0] : w.syn[0];
        const bad = new Set([w.w, ...w.syn, ...w.ant]);
        const wrong = shuffle(allEn.filter((x: string) => !bad.has(x)), r).filter((x: string, k: number, arr: string[]) => arr.indexOf(x) === k).slice(0, 3);
        return { q: w.w, ipa: w.ipa, prompt: kind === 'ant' ? 'اختر عكس (مضاد) هذه الكلمة:' : 'اختر مرادف هذه الكلمة:', rtl: true, opts: shuffle([good, ...wrong], r), ans: good, why: `${w.w} ${kind === 'ant' ? 'عكسها' : 'مرادفها'}: ${good}` };
    });
}
function speak(t: string) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.85; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch (e) { /* unsupported */ } }
const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
function useScores() { const [sc, setSc] = useLocalState<Record<string, number>>('elh-words.v1', {}); return { sc, set: (n: number, v: number) => setSc({ ...sc, [n]: Math.max(sc[n] || 0, v) }) }; }
const POS_AR: Record<string, string> = { adj: 'صفة', verb: 'فعل', noun: 'اسم', adv: 'حال' };
function WordsHome() {
    const { sc } = useScores(); const wcol = React.useContext(ColorCtx); const wb = useBuilds();
    const unlocked = (n: number) => n === 1 || (sc[n - 1] || 0) >= PASS;
    const total = Object.values(sc).reduce((a: number, b: any) => a + b, 0) as number;
    return <>
        <Group label="Daily Words" heading="كلمات اليوم">
            <p className="elh-p">كل درس فيه {PER} كلمات. تشوف الكلمة ونطقها، تدوس «التالي» فتظهر التفاصيل (المعنى، والمرادف والمضاد، وتصريف الفعل ومثال)، وبعد آخر كلمة يجيلك امتحان من {PER} أسئلة. لازم تجيب {PASS} من {PER} على الأقل ({Math.round(PASS / PER * 100)}%) عشان يفتح الدرس اللي بعده.</p>
            <Facts items={[{ label: 'مجموع أفضل نتائجك', value: `${total} من ${LESSONS * PER}` }, { label: 'عدد الكلمات', value: `${WORDS.length} كلمة في ${LESSONS} دروس` }]} />
            <div className="elh-lessons">{Array.from({ length: LESSONS }, (_, i) => i + 1).map((n) => {
                const ok = unlocked(n); const b = sc[n]; const ws = lessonWords(n);
                return <div key={n} className={'elh-lesson' + (ok ? '' : ' is-locked')}>
                    <div className="elh-lesson-h"><strong>الدرس {n}</strong><span className="elh-tag">{!ok ? '🔒 مقفول' : b == null ? 'جاهز' : b >= PASS ? `✓ نجحت ${b}/${PER}` : `آخر أفضل نتيجة ${b}/${PER}`}</span></div>
                    <p className="elh-meta" dir="ltr">{ws.map((w: any) => w.w).join(' · ')}</p>
                    {kindFor(wcol, n) && ok && <span className="elh-meta">🔧 {BUILDS[kindFor(wcol, n) as string].title}: {wb.bp[`${kindFor(wcol, n)}-${n}`] || 0} من 8 قطع</span>}
                    {ok ? <Link className="elh-chip" to={`/words/${n}`}>{b == null ? 'ابدأ الدرس' : 'راجع أو أعد الامتحان'}</Link> : <span className="elh-meta">انجح في الدرس {n - 1} أولاً ({PASS}/{PER}).</span>}
                </div>;
            })}</div>
            <Caption>الكلمات والتعريفات والأمثلة والترجمة كتبتها أنا لهذا القسم، وليست من منشورات فيسبوك الـ104. النطق المسموع يستخدم صوت متصفحك (إن كان يدعمه)، والرمز الصوتي (IPA) يظهر دائماً. نتائجك محفوظة على هذا الجهاز فقط.</Caption>
        </Group>
    </>;
}
function WordDetail({ w }: { w: any }) {
    return <div className="elh-wd">
        <div className="elh-wd-top"><span className="elh-tag">{POS_AR[w.pos]}</span><span className="elh-wd-w" dir="ltr">{w.w}</span></div>
        <p className="elh-wd-ar">{w.ar}</p>
        <Facts items={[
            { label: 'الشرح بالعربي', value: w.defAr },
            { label: 'الشرح بالإنجليزي', value: <bdi dir="ltr">{w.def}</bdi> },
            { label: 'مرادفات', value: w.syn.length ? <span>{w.syn.map((x: string, k: number) => <span key={k}><bdi dir="ltr">{x}</bdi> ({w.synAr[k]}){k < w.syn.length - 1 ? ' · ' : ''}</span>)}</span> : 'لا يوجد' },
            { label: 'مضادات', value: w.ant.length ? <span>{w.ant.map((x: string, k: number) => <span key={k}><bdi dir="ltr">{x}</bdi> ({w.antAr[k]}){k < w.ant.length - 1 ? ' · ' : ''}</span>)}</span> : 'لا يوجد مضاد مباشر' },
            ...(w.forms ? [{ label: 'تصريف الفعل', value: <bdi dir="ltr">{w.forms}</bdi> }] : []),
            { label: 'مثال', value: <span><bdi dir="ltr">{w.ex}</bdi><br />{w.exAr}</span> },
        ]} />
    </div>;
}
function Lesson({ n }: { n: number }) {
    const ws = lessonWords(n); const { sc, set } = useScores();
    const lcolor = React.useContext(ColorCtx); const kind = kindFor(lcolor, n); const bld = useBuilds();
    const locked = !(n === 1 || (sc[n - 1] || 0) >= PASS);
    const [i, setI] = useState(0); const [detail, setDetail] = useState(false);
    const [phase, setPhase] = useState<'study' | 'quiz' | 'done'>('study');
    const quiz = useMemo(() => makeQuiz(n), [n]);
    const [qi, setQi] = useState(0); const [picked, setPicked] = useState<string | null>(null); const [score, setScore] = useState(0);
    const [wrongs, setWrongs] = useState<string[]>([]);
    if (locked) return <Group label="Daily Words" heading={`الدرس ${n}`}><Callout title="الدرس مقفول" tone="warning">لازم تنجح في الدرس {n - 1} ({PASS} من {PER} على الأقل) عشان تفتح هذا الدرس.</Callout><Link className="elh-chip" to="/words">رجوع للدروس</Link></Group>;
    const restart = () => { setI(0); setDetail(false); setPhase('study'); setQi(0); setPicked(null); setScore(0); setWrongs([]); };
    if (phase === 'study') {
        const w = ws[i];
        return <Group label={`الدرس ${n} · كلمة ${i + 1} من ${ws.length}`} heading="تعلّم الكلمة">
            <div className="elh-bar"><i style={{ width: ((i + (detail ? 1 : 0.5)) / ws.length * 100) + '%' }} /></div>
            {!detail ? <div className="elh-wcard">
                <span className="elh-wcard-w" dir="ltr">{w.w}</span>
                <span className="elh-wcard-ipa" dir="ltr">{w.ipa}</span>
                {canSpeak() ? <FileButton variant="secondary" compact onClick={() => speak(w.w)}>🔊 استمع للنطق</FileButton> : <Caption>متصفحك لا يدعم النطق المسموع هنا. اعتمد على الرمز الصوتي أعلاه.</Caption>}
                <FileButton onClick={() => setDetail(true)}>التالي: التفاصيل</FileButton>
            </div> : <>
                <WordDetail w={w} />
                {canSpeak() && <FileButton variant="secondary" compact onClick={() => speak(w.ex)}>🔊 استمع للمثال</FileButton>}
                <div className="elh-btns">
                    <FileButton variant="secondary" onClick={() => setDetail(false)}>رجوع</FileButton>
                    {i < ws.length - 1 ? <FileButton onClick={() => { setI(i + 1); setDetail(false); }}>الكلمة التالية</FileButton> : <FileButton onClick={() => setPhase('quiz')}>ابدأ الامتحان</FileButton>}
                </div>
            </>}
        </Group>;
    }
    if (phase === 'quiz') {
        const q = quiz[qi]; const done = picked != null;
        return <Group label={`الدرس ${n} · سؤال ${qi + 1} من ${quiz.length}`} heading="الامتحان">
            <div className="elh-bar"><i style={{ width: (qi / quiz.length * 100) + '%' }} /></div>
            {kind && <Assembly kind={kind} count={score} fresh={done && picked === q.ans} />}
            <p className="elh-p">{q.prompt}</p>
            <div className="elh-wcard"><span className="elh-wcard-w" dir="ltr">{q.q}</span><span className="elh-wcard-ipa" dir="ltr">{q.ipa}</span></div>
            <div className="elh-opts">{q.opts.map((o: string) => <button key={o} type="button" disabled={done} dir={q.rtl ? 'ltr' : 'rtl'} className={'elh-opt' + (done && o === q.ans ? ' is-ok' : '') + (done && o === picked && o !== q.ans ? ' is-bad' : '')} onClick={() => { setPicked(o); if (o === q.ans) setScore(score + 1); else setWrongs([...wrongs, q.why]); }}>{o}</button>)}</div>
            {done && <p className="elh-p">{picked === q.ans ? '✓ صح' : `✗ غلط. الصحيح: ${q.ans}`}</p>}
            {done && <FileButton onClick={() => { if (qi < quiz.length - 1) { setQi(qi + 1); setPicked(null); } else { set(n, score); if (kind) bld.save(kind, n, score); setPhase('done'); } }}>{qi < quiz.length - 1 ? 'السؤال التالي' : 'اعرض النتيجة'}</FileButton>}
        </Group>;
    }
    const pass = score >= PASS;
    return <Group label={`الدرس ${n}`} heading="نتيجتك">
        {kind && <Assembly kind={kind} count={score} />}
        <div className="elh-score"><strong dir="ltr">{score} / {quiz.length}</strong><span>{Math.round(score / quiz.length * 100)}%</span></div>
        {pass ? <Callout title="نجحت" tone="success">{n < LESSONS ? `الدرس ${n + 1} اتفتح.` : 'خلّصت كل الدروس.'}</Callout> : <Callout title="لسه" tone="warning">محتاج {PASS} من {PER} على الأقل عشان تفتح الدرس اللي بعده. راجع الكلمات وجرّب تاني.</Callout>}
        {wrongs.length > 0 && <><p className="elh-rel-h">راجع هذه</p><ul className="elh-links">{wrongs.map((x, k) => <li key={k} dir="auto">{x}</li>)}</ul></>}
        <div className="elh-btns">
            <FileButton variant="secondary" onClick={restart}>أعد الدرس والامتحان</FileButton>
            {pass && n < LESSONS && <Link className="elh-chip" to={`/words/${n + 1}`}>الدرس التالي</Link>}
            <Link className="elh-chip" to="/words">كل الدروس</Link>
        </div>
    </Group>;
}


/* ---------- themed fire animations (russian, mafia) ---------- */
const GUN_SVG = '<svg viewBox="0 0 200 90" width="200" height="90" stroke="#14161a" stroke-width="3" stroke-linejoin="round"><path d="M2 40L46 33V57L10 63Z" fill="#8a5a33"/><rect x="45" y="27" width="72" height="28" rx="6" fill="#3b4048"/><rect x="115" y="32" width="62" height="13" rx="3" fill="#6a727c"/><path d="M130 32v13M142 32v13M154 32v13M166 32v13" stroke-width="2"/><rect x="175" y="29" width="15" height="19" rx="3" fill="#2b2f35"/><circle cx="82" cy="72" r="19" fill="#4a5058"/><circle cx="82" cy="72" r="7" fill="#30343a"/><rect x="138" y="44" width="11" height="26" rx="4" fill="#8a5a33"/><rect x="98" y="52" width="13" height="28" rx="4" fill="#8a5a33" transform="rotate(12 104 66)"/></svg>';
const TANK_SVG = '<svg viewBox="0 0 250 120" width="250" height="120" stroke="#141a12" stroke-width="3" stroke-linejoin="round"><rect x="8" y="76" width="204" height="34" rx="17" fill="#2c3628"/><circle cx="28" cy="93" r="9" fill="#6b7a5a"/><circle cx="62" cy="93" r="9" fill="#6b7a5a"/><circle cx="96" cy="93" r="9" fill="#6b7a5a"/><circle cx="130" cy="93" r="9" fill="#6b7a5a"/><circle cx="164" cy="93" r="9" fill="#6b7a5a"/><circle cx="192" cy="93" r="9" fill="#6b7a5a"/><path d="M22 76L40 54H186L204 76Z" fill="#6c7e4a"/><path d="M70 54L84 30H152L168 54Z" fill="#7d9158"/><rect x="150" y="34" width="86" height="11" rx="3" fill="#56653c"/><rect x="232" y="30" width="14" height="19" rx="3" fill="#3a4528"/><polygon points="118,36 121,44 129,44 123,49 125,57 118,52 111,57 113,49 107,44 115,44" fill="#d93a3a" stroke-width="1.5"/></svg>';
const JET_SVG = '<svg viewBox="0 0 230 80" width="230" height="80" stroke="#1d2327" stroke-width="3" stroke-linejoin="round"><path d="M6 40L64 33L112 6H132L110 33L196 37L226 40L196 43L110 47L132 74H112L64 47Z" fill="#9aa6b0"/><ellipse cx="158" cy="38" rx="22" ry="5" fill="#7fd0ff"/><path d="M6 40L30 36V44Z" fill="#ff8c3a"/><rect x="76" y="52" width="30" height="6" rx="3" fill="#d93a3a"/></svg>';
let _fireBusy = 0; let _jet = false;
function themedFire(color: string, el: Element) {
    if (color !== 'russian' && color !== 'mafia') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = Date.now(); if (now - _fireBusy < 1100) return; _fireBusy = now;
    const r = el.getBoundingClientRect(); const vw = window.innerWidth, vh = window.innerHeight;
    if (r.width < 8 || r.bottom < 0 || r.top > vh) return;
    const T = { x: Math.min(Math.max(r.left + r.width / 2, 10), vw - 10), y: Math.min(Math.max(r.top + r.height / 2, 10), vh - 10) };
    const body = document.body;
    const mk = (css: string, html = '') => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;pointer-events:none;z-index:99999;' + css; d.innerHTML = html; body.appendChild(d); return d; };
    const kill = (d: HTMLElement, ms: number) => setTimeout(() => d.remove(), ms);
    const word = (txt: string, x: number, y: number) => { const w = mk(`left:${x}px;top:${y}px;transform:translate(-50%,-50%) rotate(-8deg);font:900 28px/1 system-ui,sans-serif;color:#ffe14a;-webkit-text-stroke:2px #1a1a1a;paint-order:stroke fill;text-shadow:3px 3px 0 #1a1a1a;white-space:nowrap`, txt); w.animate([{ opacity: 0, transform: 'translate(-50%,-50%) rotate(-8deg) scale(.3)' }, { opacity: 1, transform: 'translate(-50%,-70%) rotate(-8deg) scale(1.2)', offset: .25 }, { opacity: 0, transform: 'translate(-50%,-110%) rotate(-8deg) scale(1)' }], { duration: 900, easing: 'ease-out' }); kill(w, 950); };
    const shake = () => { try { (el as HTMLElement).animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-5px,3px)' }, { transform: 'translate(5px,-3px)' }, { transform: 'translate(-3px,-2px)' }, { transform: 'translate(0,0)' }], { duration: 320 }); } catch (e) { /* element gone */ } };
    const boom = (x: number, y: number, big: number) => {
        const e = mk(`left:${x - big / 2}px;top:${y - big / 2}px;width:${big}px;height:${big}px;border-radius:50%;background:radial-gradient(circle,#fff6b0 0%,#ffb21e 35%,#ff5a14 65%,rgba(60,20,10,.0) 72%)`);
        e.animate([{ transform: 'scale(.15)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: .35 }, { transform: 'scale(1.6)', opacity: 0 }], { duration: 650, easing: 'ease-out' }); kill(e, 700);
        for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, d = big * (.5 + Math.random()); const p = mk(`left:${x - 7}px;top:${y - 7}px;width:14px;height:14px;border-radius:50%;background:#3a3a3a`); p.animate([{ transform: 'translate(0,0) scale(.4)', opacity: .8 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 20}px) scale(2)`, opacity: 0 }], { duration: 900, easing: 'ease-out' }); kill(p, 950); }
        shake(); word('بوووم!', x, y - big / 2);
    };
    const fly = (x0: number, y0: number, x1: number, y1: number, css: string, ms: number, done: () => void) => { const p = mk(css); const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; p.animate([{ transform: `translate(${x0}px,${y0}px) rotate(${ang}deg)` }, { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg)` }], { duration: ms, easing: 'linear', fill: 'forwards' }); setTimeout(() => { p.remove(); done(); }, ms); };
    if (color === 'mafia') {
        const O = { x: Math.min(vw - 20, Math.max(230, T.x + (T.x > vw / 2 ? -300 : 300))), y: Math.min(vh - 30, T.y + 200) };
        const ang = Math.atan2(T.y - O.y, T.x - O.x) * 180 / Math.PI;
        const g = mk(`left:${O.x - 189}px;top:${O.y - 39}px;width:200px;height:90px;transform-origin:189px 39px;transform:rotate(${ang}deg)`, GUN_SVG);
        g.animate([{ opacity: 0, transform: `rotate(${ang}deg) translate(-60px,60px)` }, { opacity: 1, transform: `rotate(${ang}deg) translate(0,0)` }], { duration: 160, fill: 'forwards' });
        for (let i = 0; i < 7; i++) setTimeout(() => {
            g.animate([{ transform: `rotate(${ang}deg) translate(0,0)` }, { transform: `rotate(${ang}deg) translate(-10px,0)` }, { transform: `rotate(${ang}deg) translate(0,0)` }], { duration: 70 });
            const f = mk(`left:${O.x - 22}px;top:${O.y - 22}px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ffd84a 40%,rgba(255,120,20,0) 70%)`); f.animate([{ opacity: 1, transform: 'scale(.6)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 110 }); kill(f, 130);
            const jx = (Math.random() - .5) * r.width * .6, jy = (Math.random() - .5) * r.height * .6;
            fly(O.x, O.y, T.x + jx, T.y + jy, 'left:0;top:0;width:34px;height:4px;border-radius:2px;background:linear-gradient(90deg,rgba(255,220,80,0),#ffe14a);box-shadow:0 0 8px #ffb21e', 150, () => {
                const h = mk(`left:${T.x + jx - 7}px;top:${T.y + jy - 7}px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#111 35%,#555 60%,rgba(0,0,0,0) 70%)`); h.animate([{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 1500 }); kill(h, 1550);
                const sp = mk(`left:${T.x + jx - 10}px;top:${T.y + jy - 10}px;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle,#fff,#ffd84a 50%,rgba(255,150,0,0) 70%)`); sp.animate([{ opacity: 1, transform: 'scale(.4)' }, { opacity: 0, transform: 'scale(1.8)' }], { duration: 220 }); kill(sp, 250);
            });
        }, 180 + i * 85);
        setTimeout(() => { shake(); word('رات-تات-تات!', T.x, T.y - 30); }, 450);
        setTimeout(() => { g.animate([{ opacity: 1 }, { opacity: 0, transform: `rotate(${ang}deg) translate(-60px,60px)` }], { duration: 220, fill: 'forwards' }); kill(g, 240); }, 950);
        return;
    }
    _jet = !_jet;
    if (!_jet) { // tank from bottom-left corner
        const tx0 = Math.max(10, T.x - 520); const y0 = Math.max(10, Math.min(vh - 130, T.y + 10));
        const tx = mk(`left:0;top:0;width:250px;height:120px`, TANK_SVG);
        tx.animate([{ transform: `translate(-280px,${y0}px)` }, { transform: `translate(${tx0}px,${y0}px)`, offset: .3 }, { transform: `translate(${tx0}px,${y0}px)`, offset: .78 }, { transform: `translate(-280px,${y0}px)` }], { duration: 1500, fill: 'forwards' }); kill(tx, 1550);
        setTimeout(() => {
            const sx = tx0 + 250, sy = y0 + 39;
            const f = mk(`left:${sx - 20}px;top:${sy - 30}px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ffd84a 40%,rgba(255,120,20,0) 70%)`); f.animate([{ opacity: 1, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: 200 }); kill(f, 220);
            fly(sx + 10, sy, T.x, T.y, 'left:0;top:0;width:26px;height:10px;border-radius:5px;background:linear-gradient(90deg,#444,#e0e0e0);box-shadow:0 0 10px #ffb21e', 260, () => boom(T.x, T.y, Math.max(90, Math.min(r.width, 190))));
        }, 450);
        return;
    }
    // jet crosses the screen above the target and fires a missile
    const y = Math.max(20, T.y - 150);
    const j = mk('left:0;top:0;width:230px;height:80px', JET_SVG);
    const dur = 1300; j.animate([{ transform: `translate(${-260}px,${y}px)` }, { transform: `translate(${vw + 40}px,${y}px)` }], { duration: dur, easing: 'ease-in', fill: 'forwards' }); kill(j, dur + 50);
    setTimeout(() => {
        const jx = T.x - 100;
        fly(Math.max(0, jx), y + 40, T.x, T.y, 'left:0;top:0;width:34px;height:8px;border-radius:4px;background:linear-gradient(90deg,#ff7a1a,#eee);box-shadow:-12px 0 12px #ffb21e', 260, () => boom(T.x, T.y, Math.max(90, Math.min(r.width, 190))));
    }, Math.max(150, (T.x / (vw + 300)) ** 0.5 * dur * 0.9));
}

/* ---------- pages ---------- */
function Dashboard() {
    const dn = useDone(); const { sc } = useScores(); const xpx = useXpx();
    const [st, setSt] = useLocalState<{ last: number; n: number }>('elh-streak.v1', { last: 0, n: 0 });
    const today = Math.floor((Date.now() + 2 * 3600000) / 86400000);
    React.useEffect(() => { if (st.last !== today) setSt({ last: today, n: st.last === today - 1 ? st.n + 1 : 1 }); }, []);
    const bestOf = (n: number) => sc[n] || 0;
    const passed = Array.from({ length: LESSONS }, (_, i) => i + 1).filter((n) => bestOf(n) >= PASS).length;
    const correct = Array.from({ length: LESSONS }, (_, i) => i + 1).reduce((a, n) => a + bestOf(n), 0);
    const bonus = Object.values(xpx.x).reduce((a: number, b: any) => a + (b as number), 0);
    const xp = correct * 10 + dn.done.length * 5 + bonus;
    const skillPct = (k: string) => { const l = D.posts.filter((p: any) => p.skills.includes(k)); return l.length ? Math.round(l.filter((p: any) => dn.has(p.n)).length / l.length * 100) : 0; };
    const bars = [{ t: 'كلمات اليوم (دروس ناجحة)', p: Math.round(passed / LESSONS * 100) }, { t: 'القواعد', p: skillPct('G') }, { t: 'الاستماع', p: skillPct('L') }, { t: 'المحادثة', p: skillPct('S') }];
    const nextLesson = Array.from({ length: LESSONS }, (_, i) => i + 1).find((n) => bestOf(n) < PASS) || 1;
    const w = WORDS[today % WORDS.length]; const vid = VIDEOS[today % VIDEOS.length]; const idi = IDIOMS[today % IDIOMS.length];
    return <section className="elh-dsh" aria-label="لوحة التعلم">
        <div className="elh-dsh-top"><span className="elh-dsh-tag">لوحة التعلم</span><span className="elh-dsh-brand">ENGLISH HUB</span></div>
        <h2 className="elh-dsh-h">أهلًا بعودتك!</h2>
        <p className="elh-meta">رحلتك في الإنجليزي مستمرة النهاردة.</p>
        <div className="elh-dsh-stats">
            <div className="elh-dsh-card"><div className="elh-dsh-num"><span className="elh-dsh-ic">🏆</span><strong dir="ltr">{xp.toLocaleString('en')} XP</strong></div><span className="elh-meta">إجمالي النقاط</span></div>
            <div className="elh-dsh-card"><div className="elh-dsh-num"><span className="elh-dsh-ic">🔥</span><strong>{st.n || 1} {(st.n || 1) === 1 ? 'يوم' : 'أيام'}</strong></div><span className="elh-meta">أيام متتالية</span></div>
        </div>
        <h3 className="elh-dsh-s">تقدّمك في التعلم</h3>
        <div className="elh-dsh-bars">{bars.map((b) => <div key={b.t} className="elh-dsh-bar"><div className="elh-dsh-bl"><span>{b.t}</span><span dir="ltr">{b.p}%</span></div><div className="elh-bar"><i style={{ width: b.p + '%' }} /></div></div>)}</div>
        <h3 className="elh-dsh-s">خطة اليوم</h3>
        <ul className="elh-plain elh-dsh-plan">
            <li><Link to={`/words/${nextLesson}`}><span className="elh-dsh-xp">+80 XP</span><span><strong>تعلّم 8 كلمات جديدة</strong><small>الدرس {nextLesson} · 10 دقائق</small></span><span className="elh-dsh-pi">📖</span></Link></li>
            <li><Link to="/videos"><span className="elh-dsh-xp">استماع</span><span><strong dir="ltr">{vid.en}</strong><small>فيديو بترجمة جملة بجملة · {Math.max(1, Math.round(vid.dur / 60))} دقيقة</small></span><span className="elh-dsh-pi">🎧</span></Link></li>
            <li><Link to="/idioms"><span className="elh-dsh-xp">تكلّم</span><span><strong dir="ltr">{idi.en}</strong><small>استخدمه في جملة عن يومك · 5 دقائق</small></span><span className="elh-dsh-pi">🎙️</span></Link></li>
        </ul>
        <div className="elh-dsh-wod"><span className="elh-dsh-wl">كلمة اليوم</span><strong dir="ltr" className="elh-dsh-w">{w.w}</strong>
            <span dir="ltr" className="elh-meta">{w.ipa} · {w.pos}</span>
            <p dir="ltr" className="elh-dsh-def">{w.def}. <em>{w.ex}</em></p>
            <p className="elh-dsh-ar"><strong>المعنى:</strong> {w.ar}</p>
            {w.defAr && <p className="elh-dsh-ar"><strong>الشرح:</strong> {w.defAr}</p>}
            {w.exAr && <p className="elh-dsh-ar"><strong>ترجمة المثال:</strong> {w.exAr}</p>}
            {w.synAr && w.synAr.length > 0 && <p className="elh-dsh-ar"><strong>مرادفات:</strong> <span dir="ltr">{w.syn.join(', ')}</span> ({w.synAr.join('، ')})</p>}
            <p className="elh-meta">الشرح والترجمة العربية من كتابتي ولم تُراجَع على قاموس.</p>
            {canSpeak() && <button type="button" className="elh-chip" onClick={() => speak(w.w + '. ' + w.ex)}>🔊 استمع</button>}</div>
        <div className="elh-dsh-ch"><strong>جاهز لتحدي اليوم؟</strong><span className="elh-meta">اختبر اللي اتعلمته: امتحان الدرس {nextLesson} (تنجح من {PASS} من {PER}).</span><Link className="elh-watch" to={`/words/${nextLesson}`}>ابدأ التحدي</Link></div>
        <p className="elh-meta">النقاط: 10 لكل إجابة صحيحة في امتحان الكلمات (أفضل نتيجة لكل درس) + 5 لكل منشور علّمته كمدروس + 10 لأول تشغيل لكل فيديو + 1 لكل جملة فيديو تسمعها + 2 لكل تعبير تسمعه (مرة واحدة لكل عنصر). التقدّم والأيام المتتالية محفوظة على هذا الجهاز فقط.</p>
    </section>;
}

function Home() {
    const flagged = D.posts.filter((p: any) => p.flag).length;
    const dn = useDone();
    const total = D.posts.length; const pct = Math.round((dn.done.length / total) * 100);
    const day = Math.floor(Date.now() / 86400000); const pool = D.posts.filter((p: any) => !p.flag && !dn.has(p.n) && !/reel\/|\d{8,}|http/i.test(p.title)); const pick = pool.length ? pool[day % pool.length] : null;
    return <>
        <ThemeExtras />
        <Dashboard />
        <div className="elh-dash">
            <div className="elh-dcard"><span className="elh-dl">تقدّمك</span><strong className="elh-dn">{dn.done.length} / {total}</strong><div className="elh-bar"><i style={{ width: pct + '%' }} /></div><span className="elh-meta">{pct}% من المنشورات علّمتها كمدروسة</span></div>
            {pick && <div className="elh-dcard"><span className="elh-dl">اقتراح اليوم</span><strong className="elh-dt">{pick.title}</strong><Link className="elh-watch" to={`/p/${pick.n}`}>ابدأ الآن</Link></div>}
            <div className="elh-dcard"><span className="elh-dl">المكتبة</span><strong className="elh-dn">{D.resources.length + D.apps.length}</strong><span className="elh-meta">مصدر وتطبيق مرتبطان بمنشوراتك</span></div>
        </div>
        <Group label="الأقسام" heading="ابدأ من قسم">
            <div className="elh-grid">
                {D.sections.map((s: any) => {
                    const n = D.posts.filter((p: any) => p.skills.includes(s.key)).length;
                    return <Link key={s.key} to={`/s/${s.key}`} className="elh-tile"><strong>{s.ar}</strong><span className="elh-en">{s.en}</span><span className="elh-meta">{n} منشور</span></Link>;
                })}
            </div>
        </Group>
        <Group label="كل شيء مرتبط" heading="كيف تتنقل">
            <Text><Paragraph>المكتبة قاعدة بيانات واحدة. من أي منشور تصل إلى مصادره وتطبيقاته وشرحه المكتوب وخطوته في خريطة التعلم، ومن أي مصدر تعود إلى منشوراته الأصلية. استخدم البحث في الأعلى للوصول لأي عنصر.</Paragraph></Text>
            <Rows>
                <Row number={1} name="خريطة التعلم" detail="ابدأ منها: ترتيب المصادر حسب الأولوية ومتابعة تقدمك." />
                <Row number={2} name="الشروحات" detail={`${D.explanations.length} شرحاً مكتوباً مع نص صوتي جاهز.`} />
                <Row number={3} name="مكتبة التطبيقات" detail={`${D.apps.filter((a: any) => !a.named).length} تطبيقاً بصور وروابط متجر، و${D.apps.filter((a: any) => a.named).length} مذكوراً بالاسم فقط.`} />
            </Rows>
            <div className="elh-btns"><Link className="file-button is-compact" data-variant="secondary" to="/roadmap">افتح خريطة التعلم</Link><Link className="file-button is-compact" data-variant="secondary" to="/explanations">الشروحات</Link></div>
        </Group>
        <Group label="الحالة" heading="ما الذي تحتويه المكتبة">
            <Facts items={[
                { label: 'المنشورات', value: `${D.posts.length}` },
                { label: 'المصادر', value: `${D.resources.length}` },
                { label: 'التطبيقات', value: `${D.apps.length}` },
                { label: 'الشروحات', value: `${D.explanations.length}` },
                { label: 'روابط مستخرجة', value: `${D.links.length}` },
                { label: 'بحاجة لحذر', value: `${flagged} منشوراً` },
            ]} />
            <Callout title="كيف تقرأ العلامات" tone="warning">ثقة مرتفعة تعني أن نص الشاشة والصوت تطابقا في المراجعة. كل ادعاء داخل فيديو (نتائج، شهادات، أسعار) يبقى غير متحقق منه حتى لو كان العنصر مرتفع الثقة. الفيديوهات الطويلة الأربعة (25 و47 و58 و93) لم تُراجع بطلبك.</Callout>
        </Group>
    </>;
}

const LONG = [25, 47, 58, 93];
const isVid = (p: any) => /فيديو|Reel|ريل|Video/.test(p.type) && !LONG.includes(p.n);

function InlineMediaViewer({ post, onClose }: { post: any; onClose: () => void }) {
    const url = String(post.url || '');
    const isYouTube = /(?:youtube\.com|youtu\.be)/i.test(url);
    const ytId = isYouTube ? (url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/) || [])[1] : '';
    const isFacebook = /facebook\.com|fb\.watch/i.test(url);
    const embedUrl = ytId
        ? `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`
        : isFacebook
            ? `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=560`
            : '';
    const mediaUrl = /\.(mp4|webm|ogg|mp3|wav|m4a)(?:$|[?#])/i.test(url);
    const isAudio = /\.(mp3|wav|m4a|ogg)(?:$|[?#])/i.test(url);
    return <div className="elh-media-backdrop" role="dialog" aria-modal="true" aria-label="مشغل الوسائط" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <section className="elh-media-dialog">
            <header className="elh-media-head">
                <div><strong>{post.title}</strong><span>المشاهدة داخل English Learning Hub</span></div>
                <button type="button" className="elh-media-close" onClick={onClose} aria-label="إغلاق">✕</button>
            </header>
            <div className="elh-media-stage">
                {mediaUrl ? (isAudio
                    ? <audio controls autoPlay src={url} className="elh-audio" />
                    : <video controls autoPlay playsInline src={url} className="elh-media-video" />)
                    : embedUrl
                        ? <iframe title={post.title} src={embedUrl} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
                        : <div className="elh-media-fallback">
                            <strong>المصدر لا يوفّر رابط تشغيل مباشر يمكن تضمينه.</strong>
                            <p>قد يكون الفيديو داخل منشور Facebook أو منصة تمنع التشغيل المضمّن. جرّب فتح المنشور الأصلي من هنا.</p>
                            <a className="elh-watch" href={url} target="_blank" rel="noreferrer">فتح المصدر الأصلي</a>
                          </div>}
            </div>
            {isFacebook && <p className="elh-meta">إذا لم يظهر المنشور، فقد يكون خاصاً أو أن Facebook يمنع عرضه داخل مواقع خارجية. هذا القيد من المنصة نفسها.</p>}
            <div className="elh-media-foot"><a href={url} target="_blank" rel="noreferrer">المصدر الأصلي</a><button type="button" className="elh-chip" onClick={onClose}>العودة للقسم</button></div>
        </section>
    </div>;
}

function YouTubeShadowingStudio() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [selected, setSelected] = useState<any>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [captions, setCaptions] = useState('');
    const [activeLine, setActiveLine] = useState(0);
    const apiKey = (process as any).env?.YOUTUBE_API_KEY || '';
    const lines = captions.split(/\r?\n/).map((line) => {
        const parts = line.split('|').map((x) => x.trim());
        return { time: parts.length >= 3 ? parts[0] : '', en: parts.length >= 3 ? parts[1] : parts[0], ar: parts.length >= 3 ? parts.slice(2).join(' | ') : (parts[1] || '') };
    }).filter((line) => line.en || line.ar);
    const search = async () => {
        if (!query.trim()) return;
        if (!apiKey) { setError('البحث المباشر يحتاج مفتاح YouTube Data API. أضِف YOUTUBE_API_KEY في إعدادات الاستضافة، أو استخدم رابط بحث YouTube أدناه مؤقتاً.'); return; }
        setBusy(true); setError(''); setResults([]);
        try {
            const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&q=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`;
            const response = await fetch(url);
            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || 'تعذّر البحث في YouTube');
            setResults(data.items || []);
            if (!(data.items || []).length) setError('لم نعثر على نتائج. جرّب كلمات بحث أخرى.');
        } catch (e: any) { setError(e.message || 'حدث خطأ أثناء البحث.'); }
        finally { setBusy(false); }
    };
    const seconds = (value: string) => { const m = value.match(/^(?:(\d+):)?(\d{1,2}):(\d{2})$/); return m ? Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0; };
    const current = selected ? `https://www.youtube-nocookie.com/embed/${selected.id.videoId}?rel=0&start=${seconds(lines[activeLine]?.time || '')}` : '';
    return <div className="elh-shadow-studio">
        <div className="elh-shadow-intro"><strong>ابحث عن محتوى تحبه وتعلّم منه</strong><p>أفلام، مسلسلات، مقابلات وأغانٍ — ابحث واختر فيديو، ثم تدرب على جمله.</p></div>
        <form className="elh-shadow-search" onSubmit={(e) => { e.preventDefault(); search(); }}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="مثال: Friends interview / The Office scenes" aria-label="ابحث في YouTube" />
            <button type="submit" disabled={busy}>{busy ? 'جاري البحث…' : 'ابحث في YouTube'}</button>
        </form>
        <div className="elh-shadow-search-link"><a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(query || 'English conversation')}`} target="_blank" rel="noreferrer">فتح نتائج البحث على YouTube</a></div>
        {error && <p className="elh-shadow-error">{error}</p>}
        {results.length > 0 && <div className="elh-shadow-results">{results.map((item) => <button type="button" className={`elh-shadow-result ${selected?.id.videoId === item.id.videoId ? 'is-active' : ''}`} key={item.id.videoId} onClick={() => { setSelected(item); setActiveLine(0); }}><img src={item.snippet.thumbnails?.medium?.url} alt="" /><span><strong>{item.snippet.title}</strong><small>{item.snippet.channelTitle}</small></span></button>)}</div>}
        {selected && <div className="elh-shadow-workspace">
            <h3>{selected.snippet.title}</h3>
            <div className="elh-shadow-player"><iframe key={`${selected.id.videoId}-${activeLine}`} src={current} title={selected.snippet.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
            <div className="elh-shadow-caption-head"><strong>النص والترجمة</strong><span>أضف الترجمة المتاحة للمقطع بالصيغة الموضحة</span></div>
            <textarea value={captions} onChange={(e) => { setCaptions(e.target.value); setActiveLine(0); }} placeholder={'00:03 | I didn’t mean to hurt you. | لم أقصد أن أؤذيك.\n00:07 | What are you talking about? | عمّ تتحدث؟'} rows={5} />
            <p className="elh-shadow-help">كل سطر: <bdi>وقت البداية | الجملة بالإنجليزية | الترجمة العربية</bdi>. يمكنك نسخ النص من ترجمة الفيديو أو كتابته بنفسك. لا يستطيع YouTube إتاحة نص الترجمة تلقائياً لكل فيديو من خلال مشغل التضمين.</p>
            {lines.length > 0 && <div className="elh-shadow-lines">{lines.map((line, i) => <button type="button" key={i} className={`elh-shadow-line ${activeLine === i ? 'is-active' : ''}`} onClick={() => setActiveLine(i)}><small>{line.time || `جملة ${i + 1}`}</small><strong dir="ltr">{line.en}</strong><span>{line.ar}</span></button>)}</div>}
            <div className="elh-shadow-tips"><strong>نصائح لتدريب فعّال</strong><ol><li>اسمع الجملة مرة لفهم المعنى، ثم مرة مع التركيز على النطق.</li><li>قسّم الجملة إلى مجموعات كلمات قصيرة، وقلّد الربط بينها.</li><li>اضغط على الجملة للانتقال إلى توقيتها، ثم كررها بصوت مرتفع.</li><li>سجّل صوتك وقارنه بالأصل، وركّز على الإيقاع لا على السرعة فقط.</li><li>اختر من 5 إلى 8 جمل مفيدة، وراجعها في اليوم التالي.</li></ol></div>
        </div>}
        {!selected && <div className="elh-shadow-empty">بعد اختيار فيديو من نتائج البحث سيظهر المشغل ومساحة الترجمة هنا.</div>}
    </div>;
}

function WatchPanel({ k }: { k: string }) {
    const vids = D.posts.filter((p: any) => p.skills.includes(k) && isVid(p));
    const [more, setMore] = useState(false);
    const [txt, setTxt] = useState<number | null>(null);
    const [playing, setPlaying] = useState<any>(null);
    if (vids.length === 0) return null;
    const shown = more ? vids : vids.slice(0, 8);
    return <Group label="شاهد وتدرّب" heading={`فيديوهات هذا القسم (${vids.length})`}>
        <Callout title="المشاهدة داخل الموقع" tone="note">اضغط «شاهد هنا» لفتح مشغّل داخل الصفحة. روابط الفيديو المباشرة وYouTube القابلة للتضمين تعمل داخل المشغّل، أما منشورات Facebook فقد لا تظهر إذا كانت خاصة أو منعت المنصة التضمين؛ عندها ستجد رابط المصدر الأصلي داخل نافذة المشاهدة. لا نعيد رفع أي فيديو.</Callout>
        {k === 'SH' && <><YouTubeShadowingStudio /><ol className="elh-plain"><li>شاهد المقطع مرة بدون كلام.</li><li>اقرأ النص المستخرج هنا.</li><li>أعد المقطع وكرّر الجملة بعده مباشرة (Shadowing) بنفس السرعة والنغمة.</li><li>سجّل صوتك وقارن.</li></ol></>}
        <div className="elh-vids">{shown.map((p: any) => <div className="elh-vid" key={p.n}>
            <div className="elh-vid-t"><span className="elh-num">{p.n}</span><Link to={`/p/${p.n}`}>{p.title}</Link></div>
            <div className="elh-meta">{p.type} · {CONF_AR[p.confLevel]}{p.flag ? ` · ${KIND_AR[p.flag.kind]}` : ''}</div>
            <div className="elh-btns"><button type="button" className="elh-watch" onClick={() => setPlaying(p)}>▶ شاهد هنا</button><FileButton variant="ghost" compact onClick={() => setTxt(txt === p.n ? null : p.n)}>{txt === p.n ? 'إخفاء النص' : 'النص المستخرج'}</FileButton></div>
            {txt === p.n && <p className="elh-p elh-pre">{p.expl || 'لم يُراجع محتوى هذا المنشور.'}</p>}
        </div>)}</div>
        {vids.length > 8 && <FileButton variant="secondary" compact onClick={() => setMore(!more)}>{more ? 'عرض أقل' : `عرض كل الفيديوهات (${vids.length})`}</FileButton>}
        {playing && <InlineMediaViewer post={playing} onClose={() => setPlaying(null)} />}
    </Group>;
}
function SectionPage({ k }: { k: string }) {
    const s = SEC[k];
    const posts = D.posts.filter((p: any) => p.skills.includes(k));
    const [personal] = useLocalState<UserResource[]>('elh-user-resources.v1', []);
    const own = personal.filter((r) => r.skills.includes(k));
    const res = D.resources.filter((r: any) => r.skills.includes(k));
    const apps = D.apps.filter((a: any) => a.skills.includes(k));
    const exps = D.explanations.filter((e: any) => e.skills.includes(k));
    return <>
        <Group label={s.en} heading={s.ar}>
            <Text><Paragraph>{s.note}</Paragraph></Text>
            <Facts items={[{ label: 'منشورات', value: `${posts.length}` }, { label: 'مصادر', value: `${res.length + own.length}` }, { label: 'تطبيقات', value: `${apps.length}` }, { label: 'شروحات', value: `${exps.length}` }]} />
        </Group>
        {k === 'G' && <Group label="ملخص القواعد" heading="ملخص القواعد بالعربي والإنجليزي">
            <Text><Paragraph>25 قاعدة أساسية + الكلمات الصغيرة الصعبة، بشرح عربي تحت كل قاعدة. أُعيد بناؤه بنفس المحتوى من الملف الأصلي (9 صفحات).</Paragraph></Text>
            <div className="elh-btns"><Link className="elh-watch" to="/grammar">افتح الملخص</Link></div>
        </Group>}
        <WatchPanel k={k} />
        {k === 'S' && <Group label="مقابلات العمل" heading="عبارات المقابلة (49)"><Phrases /></Group>}
        {exps.length > 0 && <Group label="شروحات" heading="الشروحات"><ul className="elh-plain">{exps.map((e: any) => <li key={e.id}><Link to={`/e/${e.id}`}>{e.title}</Link></li>)}</ul></Group>}
        {(res.length > 0 || own.length > 0) && <Group label="مصادر" heading="المصادر"><div className="elh-cards">{res.map((r: any) => <ResourceCard key={r.id} r={r} />)}{own.map((r) => <article className="elh-card" key={r.id}><h3>{r.name}</h3><p>{r.note}</p>{r.urls.map((u) => <p key={u}><a href={u} target="_blank" rel="noreferrer" dir="ltr">{u}</a></p>)}</article>)}</div></Group>}
        {apps.length > 0 && <Group label="تطبيقات" heading="التطبيقات"><div className="elh-cards">{apps.map((a: any) => <AppCard key={a.id} a={a} />)}</div></Group>}
        <Group label="المنشورات" heading={`المنشورات (${posts.length})`}><ul className="elh-plain elh-plist">{posts.map((p: any) => <PostRow key={p.n} p={p} />)}</ul></Group>
    </>;
}

function Phrases() {
    const [open, setOpen] = useState(false);
    return <div>
        <FileButton variant="secondary" compact onClick={() => setOpen(!open)}>{open ? 'إخفاء العبارات' : 'عرض العبارات'}</FileButton>
        {open && <ul className="elh-phr">{D.phrases.map((p: any, i: number) => <li key={i}><span className="elh-meta">{p.sit}</span><span dir="ltr" className="elh-en-line">{p.en}</span><span>{p.ar}</span></li>)}</ul>}
        <Caption>من صور المنشور 6. الترجمات العربية من الصور كما هي.</Caption>
    </div>;
}

function Resources() {
    const [skill, setSkill] = useState('all'); const [level, setLevel] = useState('all');
    const [personal] = useLocalState<UserResource[]>('elh-user-resources.v1', []);
    const list = D.resources.filter((r: any) => (skill === 'all' || r.skills.includes(skill)) && lvlOk(r.levels, level));
    const own = personal.filter((r) => (skill === 'all' || r.skills.includes(skill)) && (level === 'all' || r.level === level || (level === 'u' && r.level === 'غير محدد')));
    return <>
    <Group label="المصادر" heading={`المصادر (${list.length + own.length} إجمالاً)`}>
        <SkillFilter skill={skill} setSkill={setSkill} /><LevelFilter level={level} setLevel={setLevel} />
        {list.length === 0 && own.length === 0 ? <Callout title="لا نتائج" tone="note">لا مصدر بهذا الاختيار.</Callout> : <div className="elh-cards">{list.map((r: any) => <ResourceCard key={r.id} r={r} />)}{own.map((r) => <article className="elh-card" key={r.id}>{r.image && <img src={r.image} alt={r.name} style={{ width: '100%', maxHeight: '140px', objectFit: 'cover' }} />}<h3>{r.name}</h3><p>{r.note}</p><Tags items={[...r.skills.map((k) => SEC[k]?.ar || k), r.level]} />{r.urls.map((u) => <p key={u}><a href={u} target="_blank" rel="noreferrer" dir="ltr">{u}</a></p>)}{r.pastedText && <details><summary>النص المرفق</summary><p>{r.pastedText}</p></details>}</article>)}</div>}
        <Caption>المستوى لا يُعرض إلا إذا كتبه صاحب المصدر. "غير محدد" لا يعني أنه مناسب لكل المستويات.</Caption>
    </Group><div className="elh-btns"><Link className="elh-watch" to="/add">أضف مصدراً جديداً</Link></div></>;
}

function Apps() {
    const [skill, setSkill] = useState('all');
    const real = D.apps.filter((a: any) => !a.named && (skill === 'all' || a.skills.includes(skill)));
    const named = D.apps.filter((a: any) => a.named && (skill === 'all' || a.skills.includes(skill)));
    const groups: Record<string, any[]> = {};
    real.forEach((a: any) => { (groups[a.group] = groups[a.group] || []).push(a); });
    return <>
        <Group label="مكتبة التطبيقات" heading={`التطبيقات (${real.length})`}>
            <Text><Paragraph>الصور هي أيقونات من صفحات المتجر نفسها. لم أضع صورة ولا رابطاً دون صفحة متجر فتحتها وتطابق اسمها. التكلفة الداخلية (اشتراكات) لم أفحصها.</Paragraph></Text>
            <SkillFilter skill={skill} setSkill={setSkill} />
        </Group>
        {Object.keys(groups).map((g) => <Group key={g} label="مجموعة" heading={g}><div className="elh-cards">{groups[g].map((a) => <AppCard key={a.id} a={a} />)}</div></Group>)}
        {named.length > 0 && <Group label="بلا صفحة متجر مؤكدة" heading="ذُكرت بالاسم فقط"><div className="elh-cards">{named.map((a: any) => <AppCard key={a.id} a={a} />)}</div></Group>}
    </>;
}

function AudioBlock({ e }: { e: any }) {
    const src = AUDIO[e.id];
    const [open, setOpen] = useState(false);
    return <Group label="الصوت" heading="الشرح الصوتي بالعربية">
        {src ? <audio controls preload="none" dir="ltr" src={src} className="elh-audio" /> : <Callout title="الملف الصوتي لم يُنشأ بعد" tone="note">لا يوجد مشغّل لأنني لا أضع مشغلاً وهمياً. النص أدناه جاهز للتحويل إلى صوت وسيُضاف المشغّل في المكان نفسه.</Callout>}
        <FileButton variant="secondary" compact onClick={() => setOpen(!open)}>{open ? 'إخفاء النص الصوتي' : `عرض النص الصوتي (${e.script.length} مقطع)`}</FileButton>
        {open && e.script.map((t: string, i: number) => <div className="elh-script" key={i}><Caption>المقطع {i + 1} من {e.script.length} ({t.length} حرفاً)</Caption><p className="elh-p elh-pre">{t}</p></div>)}
    </Group>;
}
function ExplanationPage({ e }: { e: any }) {
    return <>
        <Group label="شرح" heading={e.title}>
            <Tags items={[...e.skills.map((k: string) => SEC[k].ar), ...e.levels]} />
            <Text>{e.body.map((t: string, i: number) => <Paragraph key={i}>{t}</Paragraph>)}</Text>
            {e.examples.length > 0 && <><p className="elh-rel-h">أمثلة من المنشورات</p><ul className="elh-plain">{e.examples.map((x: string, i: number) => <li key={i} dir="ltr" className="elh-en-line">{x}</li>)}</ul></>}
            {e.mine.length > 0 && <Callout title="أمثلة توضيحية مني (ليست من المنشورات)" tone="note">{e.mine.join(' ')}</Callout>}
            <Callout title="حدود هذا الشرح" tone="warning">{e.caveat}</Callout>
            <p className="elh-rel-h">المنشورات الأصلية</p><PostLinks ids={e.posts} />
            <Related r={{ resources: e.resources, apps: e.apps, steps: e.steps }} />
        </Group>
        <AudioBlock e={e} />
    </>;
}
function Explanations() {
    return <Group label="الشروحات" heading={`الشروحات (${D.explanations.length})`}>
        <Text><Paragraph>كل شرح مكتوب أولاً، وتحته مكان الصوت. لا مشغّل صوتي قبل وجود ملف حقيقي.</Paragraph></Text>
        <Rows>{D.explanations.map((e: any, i: number) => <Row key={e.id} number={i + 1} name={e.title} detail={`${e.posts.length} منشور · ${AUDIO[e.id] ? 'فيه صوت' : 'نص صوتي جاهز'}`} />)}</Rows>
        <ul className="elh-plain">{D.explanations.map((e: any) => <li key={e.id}><Link to={`/e/${e.id}`}>{e.title}</Link></li>)}</ul>
    </Group>;
}

function PostPage({ p }: { p: any }) {
    const dn = useDone();
    return <>
        <Group label={`منشور ${p.n} · ${p.type}`} heading={p.title}>
            <Tags items={[...p.skills.map((k: string) => SEC[k].ar), ...p.levels, CONF_AR[p.confLevel]]} />
            {p.flag && <Callout title={KIND_AR[p.flag.kind]} tone="warning">{p.flag.text}</Callout>}
            <div className="elh-btns"><Ext href={p.url}>افتح المنشور الأصلي في Facebook</Ext><button type="button" className={'elh-done' + (dn.has(p.n) ? ' is-on' : '')} onClick={() => dn.toggle(p.n)}>{dn.has(p.n) ? '✓ تمت دراسته' : 'علّم كمدروس'}</button></div>
            <Facts items={[{ label: 'القسم الأصلي', value: p.sectionRaw }, { label: 'الدفعة', value: p.batch }, { label: 'حالة التحليل', value: p.status }, { label: 'حالة التحقق', value: p.verif }]} />
            {p.sources && <><p className="elh-rel-h">المصادر المستخرجة</p><p className="elh-p">{p.sources}</p></>}
            {p.apps && <><p className="elh-rel-h">التطبيقات المذكورة</p><p className="elh-p">{p.apps}</p></>}
            <p className="elh-rel-h">المحتوى المستخرج</p><p className="elh-p">{p.expl || 'لم يُراجع'}</p>
            <Callout title="درجة الثقة والملاحظات" tone="note">{p.conf}</Callout>
            <Related r={{ resources: p.resources, apps_ids: p.apps_ids, explanations: p.explanations }} />
        </Group>
        <Group label="المنشورات المجاورة" heading="">
            <div className="elh-btns">{p.n > 1 && <Link className="file-button is-compact" data-variant="secondary" to={`/p/${p.n - 1}`}>السابق ({p.n - 1})</Link>}{p.n < D.posts.length && <Link className="file-button is-compact" data-variant="secondary" to={`/p/${p.n + 1}`}>التالي ({p.n + 1})</Link>}</div>
        </Group>
    </>;
}
function Posts() {
    const [skill, setSkill] = useState('all'); const [conf, setConf] = useState('all');
    const list = D.posts.filter((p: any) => (skill === 'all' || p.skills.includes(skill)) && (conf === 'all' || (conf === 'flag' ? !!p.flag : p.confLevel === conf)));
    return <Group label="المنشورات" heading={`المنشورات (${list.length} من ${D.posts.length})`}>
        <SkillFilter skill={skill} setSkill={setSkill} />
        <ChoiceRow label="الثقة" options={[{ value: 'all', label: 'الكل' }, { value: 'high', label: 'مرتفعة' }, { value: 'medium', label: 'متوسطة' }, { value: 'long', label: 'فيديو طويل' }, { value: 'flag', label: 'بحاجة لحذر' }]} value={conf} onChange={setConf} />
        <ul className="elh-plain elh-plist">{list.map((p: any) => <PostRow key={p.n} p={p} />)}</ul>
    </Group>;
}

function NavGroup({ label, items, paths }: { label: string; items: { to: string; t: string }[]; paths: string[] }) {
    const [open, setOpen] = useState(false); const loc = useLocation();
    const act = paths.some((p) => loc.pathname === p || loc.pathname.startsWith(p.endsWith('/') ? p : p + '/'));
    return <div className={'elh-ng' + (open ? ' is-open' : '') + (act ? ' is-act' : '')} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
        <button type="button" className="elh-nt" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)}>{label} <span aria-hidden="true">▾</span></button>
        <div className="elh-nd" role="menu">{items.map((i) => <NavLink key={i.to} to={i.to} onClick={() => setOpen(false)}>{i.t}</NavLink>)}</div>
    </div>;
}

const VSEC: any = { science: 'علوم وفضاء', medicine: 'طب وصحة', business: 'أعمال واقتصاد', philosophy: 'فلسفة', psychology: 'علم النفس' };
function VideoCard({ v }: { v: any }) {
    const ref = React.useRef<any>(null);
    const [cur, setCur] = useState(-1); const [a, setA] = useState('0'); const [b, setB] = useState(String(Math.floor(v.dur)));
    const xp = useXpx(); const [loop, setLoop] = useState(false); const [view, setView] = useState('both'); const [err, setErr] = useState(false);
    const idx = (t: number) => v.cues.findIndex((c: any) => t >= c.a && t < c.b);
    const onTime = () => {
        const m = ref.current; if (!m) return; const t = m.currentTime; setCur(idx(t));
        const end = parseFloat(b); const st = parseFloat(a);
        if (loop && end > st && t >= end) { m.currentTime = st; }
    };
    const jump = (t: number) => { const m = ref.current; if (m) { m.currentTime = t; m.play(); } };
    const seg = () => { const m = ref.current; if (!m) return; m.currentTime = Math.max(0, parseFloat(a) || 0); m.play(); };
    const rate = (r: number) => { if (ref.current) ref.current.playbackRate = r; };
    const Tag: any = v.kind === 'audio' ? 'audio' : 'video';
    return <div className="elh-vid">
        <Tag ref={ref} className="elh-vplayer" controls preload="metadata" playsInline src={v.url} onTimeUpdate={onTime} onPlay={() => xp.add('v-' + v.id, 10)} onError={() => setErr(true)} />
        {err && <Callout tone="warning">المشغّل ما قدرش يحمّل الملف الآن. افتح الصفحة الأصلية من الرابط تحت.</Callout>}
        <div className="elh-vctl">
            <label>من ثانية <input type="number" min="0" max={Math.floor(v.dur)} value={a} onChange={(e) => setA(e.target.value)} /></label>
            <label>إلى ثانية <input type="number" min="0" max={Math.ceil(v.dur)} value={b} onChange={(e) => setB(e.target.value)} /></label>
            <button type="button" className="elh-chip" onClick={seg}>شغّل المقطع</button>
            <button type="button" className={'elh-chip' + (loop ? ' is-on' : '')} onClick={() => setLoop(!loop)}>{loop ? '🔁 التكرار شغّال' : 'كرّر المقطع'}</button>
            {[0.75, 1, 1.25].map((r) => <button key={r} type="button" className="elh-chip" onClick={() => rate(r)}>{r}x</button>)}
        </div>
        <div className="elh-vctl">
            {[['both', 'عربي + إنجليزي'], ['en', 'إنجليزي'], ['ar', 'عربي']].map(([k, l]) => <button key={k} type="button" className={'elh-chip' + (view === k ? ' is-on' : '')} onClick={() => setView(k)}>{l}</button>)}
            {canSpeak() && <span className="elh-meta">اضغط أي جملة للانتقال إليها</span>}
        </div>
        <ol className="elh-vcues">{v.cues.map((c: any, i: number) => <li key={i} className={i === cur ? 'is-cur' : ''} onClick={() => jump(c.a)}>
            <span className="elh-vt">{Math.floor(c.a / 60)}:{String(Math.floor(c.a % 60)).padStart(2, '0')}</span>
            {view !== 'ar' && <span dir="ltr" className="elh-ven">{c.en}</span>}
            {view !== 'en' && <span className="elh-var">{c.ar}</span>}
            {canSpeak() && <button type="button" className="elh-vsp" aria-label="استمع" onClick={(e) => { e.stopPropagation(); speak(c.en); xp.add('vs-' + v.id + '-' + i, 1); }}>🔊</button>}
        </li>)}</ol>
        {v.clip && <p className="elh-meta">الترجمة هنا تغطي المقطع الأول فقط ({Math.round(v.dur)} ثانية). الفيديو نفسه أطول وتقدر تكمله بالمشغّل. النص الإنجليزي من ترجمة الملف على Commons مع إضافة الحروف الكبيرة وعلامات الترقيم من عندي.</p>}
        <p className="elh-meta">المصدر: <a href={v.page} target="_blank" rel="noreferrer">صفحة الملف على Wikimedia Commons</a> · المؤلف: {v.auth} · الترخيص: {v.lic}. النص الإنجليزي هو ترجمة الملف الرسمية على Commons، والعربي من كتابتي ولم تُراجَع.</p>
    </div>;
}

function VideosPage() {
    const [sec, setSec] = useState('all'); const [lvl, setLvl] = useState('all'); const [open, setOpen] = useState('');
    const list = VIDEOS.filter((v: any) => (sec === 'all' || v.sec === sec) && (lvl === 'all' || v.lvl === lvl));
    return <Group label="فيديوهات" heading={`فيديوهات مرخّصة (${list.length} من ${VIDEOS.length})`}>
        <Callout>كل الفيديوهات هنا من Wikimedia Commons بترخيص حر (ملك عام أو CC BY) وبتشتغل داخل الموقع. تحت كل فيديو ترجمة جملة بجملة بالإنجليزي والعربي. المستوى (B1 أو B2) تقديري من عندي. الترجمة العربية من كتابتي ولم تُراجَع. بالنسبة لـTED والأفلام والمسلسلات: ترخيصها لا يسمح بتشغيلها هنا ولا بترجمتي، فهي روابط فقط (تحت).</Callout>
        <ChoiceRow label="القسم" options={[{ value: 'all', label: 'الكل' }, ...Object.keys(VSEC).map((k) => ({ value: k, label: VSEC[k] }))]} value={sec} onChange={setSec} />
        <ChoiceRow label="المستوى" options={[{ value: 'all', label: 'الكل' }, { value: 'B1', label: 'B1' }, { value: 'B2', label: 'B2' }]} value={lvl} onChange={setLvl} />
        
        <ul className="elh-plain elh-plist">{list.map((v: any) => <li key={v.id} className="elh-vrow">
            <button type="button" className="elh-vhead" aria-expanded={open === v.id} onClick={() => setOpen(open === v.id ? '' : v.id)}>
                <strong dir="ltr">{v.en}</strong><span>{v.ar}</span>
                <span className="elh-meta">{VSEC[v.sec]} · {v.lvl} · {Math.round(v.dur)} ثانية · {v.kind === 'audio' ? 'صوت' : 'فيديو'} · {v.lic}</span>
            </button>
            {open === v.id && <VideoCard v={v} />}
        </li>)}</ul>
        <h2>روابط فقط (لا تشتغل داخل الموقع)</h2>
        <ul className="elh-plain elh-plist"><li className="elh-vrow"><div className="elh-vhead"><strong>TED Talks</strong><span>التشغيل من موقع TED نفسه. ترخيص TED (CC BY-NC-ND) لا يسمح بترجمة غير مصرّح بها منهم ولا بتعديل النص، فمفيش ترجمة مني هنا.</span><a className="elh-watch" href="https://www.ted.com/talks" target="_blank" rel="noreferrer">افتح TED</a></div></li></ul>
    </Group>;
}

function IdiomsPage() {
    const xp = useXpx(); const [t, setT] = useState('all'); const [q, setQ] = useState('');
    const lab: any = { proverb: 'مثل', idiom: 'تعبير اصطلاحي', slang: 'سلانج' };
    const list = IDIOMS.filter((x: any) => (t === 'all' || x.t === t) && (!q || (x.en + ' ' + x.ar).toLowerCase().includes(q.toLowerCase())));
    return <Group label="الأمثال والسلانج" heading={`الأمثال والتعبيرات والسلانج (${list.length} من ${IDIOMS.length})`}>
        <Callout>الأمثال والتعبيرات تُقال بالمعنى وليس بالحرف. الشرح العربي والأمثلة من كتابتي أنا ولم تُراجَع على قاموس. العناصر المرتبطة بمنشور من منشوراتك عليها رابط المنشور. لم أضف أي سلانج بذيء.</Callout>
        <ChoiceRow label="النوع" options={[{ value: 'all', label: 'الكل' }, { value: 'proverb', label: 'أمثال' }, { value: 'idiom', label: 'تعبيرات' }, { value: 'slang', label: 'سلانج' }]} value={t} onChange={setT} />
        <TextField label="بحث" value={q} onChange={setQ} />
        <ul className="elh-plain elh-plist">{list.map((x: any, i: number) => <li key={i} className="elh-idi">
            <div className="elh-idi-top"><strong dir="ltr">{x.en}</strong><span className="elh-idi-tag">{lab[x.t]}</span></div>
            <div>{x.ar}</div>
            <div dir="ltr" className="elh-idi-ex">{x.ex}</div>
            <div className="elh-idi-ex">{x.exAr}</div>
            <div className="elh-btns">{canSpeak() && <button type="button" className="elh-watch" onClick={() => { speak(x.en + '. ' + x.ex); xp.add('i-' + x.en, 2); }}>استمع</button>}{x.post && <Link className="elh-watch" to={`/p/${x.post}`}>من المنشور {x.post}</Link>}{!x.post && <span className="elh-idi-tag">كتابتي، لم تُراجَع</span>}</div>
        </li>)}</ul>
    </Group>;
}

function LinksPage() {
    const [st, setSt] = useState('all');
    const list = D.links.filter((l: any) => l.status !== 'fb' && (st === 'all' || l.status === st));
    const cnt = (s: string) => D.links.filter((l: any) => l.status === s).length;
    return <Group label="الروابط" heading={`الروابط المستخرجة (${list.length})`}>
        <Text><Paragraph>تعني "يعمل" أن الصفحة ردّت، وليس أن توصيتها صحيحة. "غير مؤكد" غالباً موقع يحجب الفحص الآلي، وليس ميتاً. فحصت الرؤوس فقط ولم أحمّل ملفات.</Paragraph></Text>
        <ChoiceRow label="الحالة" options={[{ value: 'all', label: 'الكل' }, { value: 'ok', label: `يعمل ${cnt('ok')}` }, { value: 'unconfirmed', label: `غير مؤكد ${cnt('unconfirmed')}` }, { value: 'dead', label: `ميت ${cnt('dead')}` }, { value: 'none', label: `اسم فقط ${cnt('none')}` }]} value={st} onChange={setSt} />
        <ul className="elh-links elh-linklist">{list.map((l: any) => <li key={l.i}>
            {l.status === 'none' ? <span dir="auto">{l.url}</span> : <Ext href={l.url.startsWith('http') ? l.url : `https://${l.url}`}><bdi>{l.title || l.url.slice(0, 60)}</bdi></Ext>}
            {' '}<span className={`elh-st elh-st-${l.status}`}>{STATUS_AR[l.status]}</span>
            <span className="elh-meta"> · منشور {l.posts.join('، ')}</span>
        </li>)}</ul>
    </Group>;
}

const STAT_OPTS = [{ value: 'todo', label: 'لم يبدأ' }, { value: 'doing', label: 'قيد الدراسة' }, { value: 'done', label: 'مكتمل' }];
function Roadmap() {
    const [track, setTrack, saved] = useLocalState<Record<string, string>>('elh-track.v1', {});
    const done = D.steps.filter((s: any) => track[s.id] === 'done').length;
    const doing = D.steps.filter((s: any) => track[s.id] === 'doing').length;
    return <>
        <Group label="خريطة التعلم" heading="من B1 إلى C1">
            <Text><Paragraph>الترتيب والمدد والمستويات هنا اقتراح مني مبني على جودة المصادر المراجعة (روابط تعمل، طريقة مشروحة في المنشور) وليس على عددها. المنشورات لا تضمن وقتاً للوصول إلى C1؛ رقم 600 ساعة في المنشور 95 ادعاء بلا مصدر.</Paragraph></Text>
            <Facts items={[{ label: 'الخطوات', value: `${D.steps.length}` }, { label: 'مكتمل', value: `${done}` }, { label: 'قيد الدراسة', value: `${doing}` }, { label: 'لم يبدأ', value: `${D.steps.length - done - doing}` }]} />
            <Caption>{saved.message || 'تقدمك يُحفظ على هذا الجهاز فقط.'}</Caption>
        </Group>
        <Group label="جدول يومي" heading="أسبوع نموذجي (ثلاثة عناصر أو أقل يومياً)">
            <ul className="elh-week">{D.week.map((w: any) => <li key={w.day}><strong>{w.day}</strong><span>{w.focus}</span><span className="elh-meta">{w.what}</span><span className="elh-meta">{w.time}</span></li>)}</ul>
        </Group>
        {D.phases.map((ph: any) => <Group key={ph.id} label={ph.weeks} heading={ph.name}>
            <Text><Paragraph>{ph.goal}</Paragraph></Text>
            {D.steps.filter((s: any) => s.phase === ph.id).map((s: any) => <article className="elh-card" id={s.id} key={s.id}>
                <header><h3 className="elh-card-t"><span className="elh-num">{s.priority}</span> {s.title}</h3><Tags items={[SEC[s.skill].ar, `${s.minutes} دقيقة`]} /></header>
                <p className="elh-p">{s.how}</p>
                <Caption>لماذا هنا: {s.why}</Caption>
                <Related r={{ resources: s.resources, apps: s.apps, explanations: s.explanations }} />
                <ChoiceRow label="حالتي" options={STAT_OPTS} value={track[s.id] || 'todo'} onChange={(v) => { if (saved.ready) setTrack({ ...track, [s.id]: v }); }} />
            </article>)}
        </Group>)}
    </>;
}

function Report() {
    const [history] = useLocalState<ResourceLog[]>('elh-user-resource-log.v1', []);
    const batches: Record<string, number> = {}; D.posts.forEach((p: any) => { batches[p.batch] = (batches[p.batch] || 0) + 1; });
    const flagged = D.posts.filter((p: any) => p.flag && p.flag.kind !== 'long');
    const dead = D.links.filter((l: any) => l.status === 'dead'); const unc = D.links.filter((l: any) => l.status === 'unconfirmed');
    return <>
        <Group label="التقرير النهائي" heading="حالة المنشورات الـ104">
            <Facts items={[{ label: 'منشورات', value: `${D.posts.length}` }, { label: 'ثقة مرتفعة', value: `${D.posts.filter((p: any) => p.confLevel === 'high').length}` }, { label: 'ثقة متوسطة', value: `${D.posts.filter((p: any) => p.confLevel === 'medium').length}` }, { label: 'لم تُراجع (طويلة)', value: `${D.longVideos.length}` }, { label: 'الدفعات', value: Object.keys(batches).map((b) => `${b}: ${batches[b]}`).join(' · ') }]} />
            <Text><Paragraph>لا يوجد منشور مفقود: كل الأرقام من 1 إلى 104 موجودة وكل منها له صفحة. الفيديوهات الأربعة الطويلة مفصولة أدناه.</Paragraph></Text>
        </Group>
        <Group label="فيديوهات طويلة" heading="لم تُراجع بطلبك">
            <ul className="elh-plain">{D.longVideos.map((v: any) => <li key={v.n}><Link to={`/p/${v.n}`}>منشور {v.n}</Link> · <bdi>{v.title}</bdi> · {v.dur}</li>)}</ul>
        </Group>
        <Group label="بحاجة لحذر" heading={`منشورات بعلامة (${flagged.length})`}>
            <ul className="elh-plain">{flagged.map((p: any) => <li key={p.n}><Link to={`/p/${p.n}`}>منشور {p.n}</Link>: <strong>{KIND_AR[p.flag.kind]}</strong>. {p.flag.text}</li>)}</ul>
        </Group>
        <Group label="الروابط" heading="ما تعذر الوصول إليه">
            <Facts items={[{ label: 'روابط مستخرجة', value: `${D.links.length}` }, { label: 'تعمل', value: `${D.links.filter((l: any) => l.status === 'ok').length}` }, { label: 'غير مؤكدة', value: `${unc.length}` }, { label: 'ميتة', value: `${dead.length}` }]} />
            <Text><Paragraph>الرابط الميت الوحيد: {dead.map((l: any) => l.url).join('، ')}. غير المؤكدة غالباً مواقع تحجب الفحص الآلي.</Paragraph></Text>
            <Link className="file-button is-compact" data-variant="secondary" to="/links">كل الروابط</Link>
        </Group>
        <Group label="سجل الإضافات" heading="سجل الإضافات"><AdditionsLog items={history} /></Group>
        <Group label="مرفقات" heading="نسخ من المكتبة نفسها">
            <Text><Paragraph>ملف Excel والملفات الصوتية نسخ من هذه المكتبة نفسها وليست مشاريع منفصلة. تحدّث كلها من البيانات نفسها عند كل إضافة.</Paragraph></Text>
        </Group>
    </>;
}
type UserResource = { id: string; name: string; urls: string[]; note: string; pastedText: string; skills: string[]; level: string; image?: string; imageName?: string; createdAt: string };
type ResourceLog = { id: string; title: string; date: string; action: string };
function AdditionsLog({ items }: { items: ResourceLog[] }) {
    if (!items.length) return <Caption>لا توجد إضافات محلية حتى الآن.</Caption>;
    return <ul className="elh-plain">{items.map((l) => <li key={l.id}><strong>{l.date}</strong> · {l.title} — {l.action}</li>)}</ul>;
}
function normUrl(u: string) { try { const x = new URL(u.trim()); return (x.hostname.replace(/^www\./, '') + x.pathname).replace(/\/$/, '').toLowerCase(); } catch { return u.trim().toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/+$/, ''); } }
function AddResource() {
    const [saved, setSaved] = useLocalState<UserResource[]>('elh-user-resources.v1', []);
    const [history, setHistory] = useLocalState<ResourceLog[]>('elh-user-resource-log.v1', []);
    const [name, setName] = useState(''); const [urls, setUrls] = useState(''); const [note, setNote] = useState(''); const [text, setText] = useState('');
    const [skills, setSkills] = useState<string[]>([]); const [level, setLevel] = useState('غير محدد');
    const [image, setImage] = useState(''); const [imageName, setImageName] = useState(''); const [preview, setPreview] = useState(false); const [message, setMessage] = useState('');
    const links = urls.split(/[\s,]+/).map((x) => x.trim()).filter(Boolean);
    const allKnown = [...D.resources.flatMap((r: any) => r.links || (r.url ? [r.url] : [])), ...D.links.map((l: any) => l.url), ...D.posts.map((p: any) => p.url), ...saved.flatMap((r) => r.urls)].filter((x: any) => typeof x === 'string' && x.trim());
    const duplicates = links.map((u) => ({ url: u, exists: allKnown.some((x) => normUrl(x) === normUrl(u)) }));
    const valid = links.every((u) => /^https?:\/\//i.test(u));
    const toggleSkill = (k: string) => setSkills(skills.includes(k) ? skills.filter((x) => x !== k) : [...skills, k]);
    const pickImage = (file?: File) => {
        if (!file) return;
        if (!file.type.startsWith('image/')) { setMessage('الملف المختار ليس صورة.'); return; }
        if (file.size > 2 * 1024 * 1024) { setMessage('حجم الصورة أكبر من 2 ميجابايت. اختر صورة أصغر.'); return; }
        const reader = new FileReader(); reader.onload = () => { setImage(String(reader.result || '')); setImageName(file.name); setMessage(''); }; reader.readAsDataURL(file);
    };
    const save = () => {
        if (!name.trim() || (!links.length && !text.trim() && !image)) { setMessage('اكتب اسم المصدر وأضف رابطاً أو نصاً أو صورة على الأقل.'); return; }
        if (links.some((u) => !/^https?:\/\//i.test(u))) { setMessage('تأكد أن كل رابط يبدأ بـ https:// أو http://'); return; }
        const fresh = links.filter((u) => !allKnown.some((x) => normUrl(x) === normUrl(u)));
        if (links.length && fresh.length === 0 && !text.trim() && !image) { setMessage('كل الروابط موجودة بالفعل. لم تتم إضافة نسخة مكررة.'); return; }
        const id = 'local-' + Date.now().toString(36);
        const item: UserResource = { id, name: name.trim(), urls: fresh, note: note.trim(), pastedText: text.trim(), skills, level, image, imageName, createdAt: new Date().toLocaleString('ar-EG') };
        setSaved([...saved, item]); setHistory([{ id, title: item.name, date: item.createdAt, action: fresh.length < links.length ? `أُضيف مع تجاهل ${links.length - fresh.length} رابط مكرر` : 'أُضيف بعد موافقتك' }, ...history]);
        setName(''); setUrls(''); setNote(''); setText(''); setSkills([]); setLevel('غير محدد'); setImage(''); setImageName(''); setPreview(false); setMessage('تمت الإضافة إلى مكتبتك.');
    };
    return <>
        <Group label="إضافة مصدر جديد" heading="ابنِ مكتبتك الخاصة">
            <Callout title="معاينة ثم موافقتك" tone="note">الإضافة تحفظ محلياً دون حساب، وتتزامن تلقائياً مع حسابك السحابي عند تسجيل الدخول. لا يوجد تحليل آلي للرابط أو استخراج تلقائي للمحتوى؛ أدخل المعلومات بنفسك، راجع المعاينة، ثم اضغط «موافقة وحفظ».</Callout>
            <div className="elh-form">
                <TextField label="اسم المصدر *" value={name} onChange={setName} />
                <label className="elh-lab" htmlFor="elh-urls">الروابط (رابط في كل سطر، ويمكن إضافة أكثر من رابط)</label>
                <textarea id="elh-urls" className="elh-ta" dir="ltr" rows={4} value={urls} onChange={(e) => setUrls(e.target.value)} placeholder="https://example.com/resource" />
                {duplicates.length > 0 && <ul className="elh-plain">{duplicates.map((c, i) => <li key={i} dir="auto"><strong>{c.exists ? 'موجود مسبقاً — سيُتجاهل' : 'رابط جديد'}</strong> <span className="elh-meta" dir="ltr">{c.url}</span></li>)}</ul>}
                <TextField label="ملاحظة شخصية (اختياري)" value={note} onChange={setNote} />
                <label className="elh-lab" htmlFor="elh-text">الصق نص المصدر هنا إذا كان الرابط مغلقاً أو يتطلب تسجيل دخول</label>
                <textarea id="elh-text" className="elh-ta" rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="الصق النص أو ملخص المحتوى..." />
                <label className="elh-lab" htmlFor="elh-image">رفع صورة أو لقطة شاشة (حتى 2 ميجابايت)</label>
                <input id="elh-image" type="file" accept="image/*" onChange={(e) => pickImage(e.target.files?.[0])} />
                {image && <div><img src={image} alt="معاينة الصورة المرفوعة" style={{ maxWidth: '220px', maxHeight: '180px', borderRadius: '12px' }} /><button type="button" className="elh-chip" onClick={() => { setImage(''); setImageName(''); }}>إزالة الصورة</button><Caption>{imageName}</Caption></div>}
                <div className="elh-lab">اربط المصدر بأكثر من قسم</div>
                <div className="elh-tags">{D.sections.map((sec: any) => <label className="elh-tag" key={sec.key}><input type="checkbox" checked={skills.includes(sec.key)} onChange={() => toggleSkill(sec.key)} /> {sec.ar}</label>)}</div>
                <label className="elh-lab" htmlFor="elh-level">المستوى</label>
                <select id="elh-level" value={level} onChange={(e) => setLevel(e.target.value)}>{['غير محدد', ...LEVELS].map((x) => <option key={x}>{x}</option>)}</select>
                <div className="elh-btns"><button type="button" className="elh-watch" disabled={!name.trim() || (!links.length && !text.trim() && !image) || !valid} onClick={() => { setPreview(true); setMessage(''); }}>معاينة قبل الحفظ</button><button type="button" className="elh-chip" onClick={() => { setName(''); setUrls(''); setNote(''); setText(''); setSkills([]); setImage(''); setImageName(''); setPreview(false); setMessage(''); }}>مسح الحقول</button></div>
                {preview && <div className="elh-resource-preview"><h3>راجع المصدر قبل إضافته</h3><strong>{name}</strong><p>{note || 'لا توجد ملاحظة.'}</p><p>القسم: {skills.length ? skills.map((k) => SEC[k].ar).join('، ') : 'غير محدد'} · المستوى: {level}</p><p>{links.length} رابطاً · {duplicates.filter((x) => x.exists).length} مكرراً سيتم تجاهله</p>{text && <p>يوجد نص مرفق ({text.length} حرفاً).</p>}{image && <p>الصورة: {imageName}</p>}<button type="button" className="elh-watch" onClick={save}>موافقة وحفظ في المكتبة</button></div>}
                {message && <p role="status" className="elh-meta">{message}</p>}
            </div>
        </Group>
        <Group label="مكتبتك الشخصية" heading={`المصادر التي أضفتها (${saved.length})`}>
            {!saved.length && <Caption>لم تضف مصادر بعد. أي مصدر تحفظه سيظهر هنا وفي صفحة المكتبة والأقسام المرتبطة به.</Caption>}
            <div className="elh-cards">{saved.map((r) => <article className="elh-card" key={r.id}>{r.image && <img src={r.image} alt={r.imageName || r.name} style={{ width: '100%', maxHeight: '150px', objectFit: 'cover', borderRadius: '10px' }} />}<h3>{r.name}</h3><p>{r.note}</p><Tags items={[...r.skills.map((k) => SEC[k]?.ar || k), r.level]} />{r.urls.map((u) => <p key={u}><a href={u} target="_blank" rel="noreferrer" dir="ltr">{u}</a></p>)}{r.pastedText && <details><summary>النص المرفق</summary><p className="elh-pre">{r.pastedText}</p></details>}<Caption>أُضيف في {r.createdAt}</Caption><button type="button" className="elh-chip" onClick={() => { setSaved(saved.filter((x) => x.id !== r.id)); setHistory([{ id: r.id + '-del', title: r.name, date: new Date().toLocaleString('ar-EG'), action: 'حُذف من مكتبتك' }, ...history]); }}>حذف من مكتبتي</button></article>)}</div>
        </Group>
        <Group label="سجل الإضافات" heading="سجل الإضافات بالتاريخ"><AdditionsLog items={history} /></Group>
    </>;
}

function Creators() {
    return <Group label="حسابات المحتوى" heading="أصحاب الفيديوهات">
        <ul className="elh-plain">{D.creators.map((c: any) => <li key={c.name}><bdi>{c.name}</bdi> ({c.posts.length}): <PostLinks ids={c.posts} /></li>)}</ul>
    </Group>;
}

function SearchResults({ q }: { q: string }) {
    const t = q.trim().toLowerCase();
    const has = (...s: any[]) => s.join(' ').toLowerCase().includes(t);
    const posts = D.posts.filter((p: any) => has(p.n, p.title, p.sources, p.apps, p.expl, p.sectionRaw)).slice(0, 40);
    const [personal] = useLocalState<UserResource[]>('elh-user-resources.v1', []);
    const res = D.resources.filter((r: any) => has(r.name, r.desc, r.kind));
    const own = personal.filter((r) => has(r.name, r.note, r.pastedText, r.urls.join(' ')));
    const apps = D.apps.filter((a: any) => has(a.name, a.desc, a.group));
    const exps = D.explanations.filter((e: any) => has(e.title, e.body.join(' ')));
    const total = posts.length + res.length + own.length + apps.length + exps.length;
    return <Group label="البحث" heading={`نتائج "${q}" (${total})`}>
        {total === 0 && <Callout title="لا نتائج" tone="note">جرّب كلمة أخرى، أو رقم المنشور.</Callout>}
        {exps.length > 0 && <><p className="elh-rel-h">شروحات</p><ul className="elh-plain">{exps.map((e: any) => <li key={e.id}><Link to={`/e/${e.id}`}>{e.title}</Link></li>)}</ul></>}
        {(res.length > 0 || own.length > 0) && <><p className="elh-rel-h">مصادر</p><div className="elh-cards">{res.map((r: any) => <ResourceCard key={r.id} r={r} />)}{own.map((r) => <article className="elh-card" key={r.id}><h3>{r.name}</h3><p>{r.note}</p>{r.urls.map((u) => <p key={u}><a href={u} target="_blank" rel="noreferrer" dir="ltr">{u}</a></p>)}</article>)}</div></>}
        {apps.length > 0 && <><p className="elh-rel-h">تطبيقات</p><div className="elh-cards">{apps.map((a: any) => <AppCard key={a.id} a={a} />)}</div></>}
        {posts.length > 0 && <><p className="elh-rel-h">منشورات</p><ul className="elh-plain elh-plist">{posts.map((p: any) => <PostRow key={p.n} p={p} />)}</ul></>}
    </Group>;
}

export function App() {
    const [q, setQ] = useState('');
    const [palOpen, setPalOpen] = useState(false);
    const [theme, setTheme] = useLocalState<string>('elh-theme.v1', 'dark');
    const [color, setColor] = useLocalState<string>('elh-color.v1', 'green');
    const C = COLORS[color] || COLORS.green;
    React.useEffect(() => {
        const t = themeVars(color, theme);
        const r = document.documentElement;
        Object.keys(t).forEach((k) => r.style.setProperty(k, t[k]));
        r.setAttribute('data-elh', theme); r.setAttribute('data-elh-c', color);
        const v = theme === 'dark' ? `linear-gradient(rgba(${C.veil},.30), rgba(${C.veil},.72))` : 'linear-gradient(rgba(245,247,245,.62), rgba(245,247,245,.86))';
        document.body.style.backgroundImage = `${v}, url(${C.img})`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundAttachment = 'fixed';
        document.body.style.backgroundPosition = 'center';
        document.body.style.color = t['--ds-ink'];
    }, [theme, color]);
    React.useEffect(() => {
        const h = (ev: MouseEvent) => {
            const t = ev.target as Element | null; if (!t || !t.closest) return;
            if (t.closest('.elh-pal')) return;
            const el = t.closest('a, button, .elh-opt');
            if (!el) return;
            themedFire(color, el);
        };
        document.addEventListener('click', h, true);
        return () => document.removeEventListener('click', h, true);
    }, [color]);
    const searching = q.trim().length > 0;
    const loc = useLocation();
    return <ColorCtx.Provider value={color}><FileCard lang="ar" dir="rtl">
        <div className={'elh-hero' + (loc.pathname === '/' ? '' : ' is-slim')} style={{ backgroundImage: `url(${C.hero || C.img})`, backgroundPosition: C.hpos || 'center' }}>{color === 'mafia' && <Deco />}<div className="elh-hero-in"><div className="elh-glass"><span className="elh-mood">{C.mood}</span><h1 className="elh-h1">English Learning Hub</h1>{loc.pathname === '/' && <><p className="elh-hero-f">{`${D.posts.length} منشوراً · ${D.resources.length} مصدراً · ${D.apps.length} تطبيقاً`}</p><div className="elh-hero-btns"><Link className="elh-watch" to="/roadmap">ابدأ من خريطة التعلم</Link><Link className="elh-ghost" to="/s/L">تصفّح الأقسام</Link></div></>}</div></div></div>
        <div className="elh-search"><div className={'elh-pal' + (palOpen ? ' is-open' : '')}><button type="button" className="elh-pal-btn" aria-expanded={palOpen} onClick={() => setPalOpen(!palOpen)}><span className="elh-pal-th" style={{ backgroundImage: `url(${C.img})`, boxShadow: `0 0 0 2px ${C.a}` }} /><span className="elh-pal-tx"><small>اللون:</small><b>{C.ar}</b></span><span className="elh-pal-ch">{palOpen ? '▴' : '▾'}</span></button>{palOpen && <div className="elh-pal-pop" role="group" aria-label="اختر اللون">{Object.keys(COLORS).map((k) => <button key={k} type="button" className={'elh-pal-it' + (k === color ? ' is-on' : '')} title={COLORS[k].mood} onClick={() => { setColor(k); setPalOpen(false); }}><span className="elh-pal-im" style={{ backgroundImage: `url(${COLORS[k].img})`, boxShadow: k === color ? `0 0 0 2px ${COLORS[k].a}` : 'none' }}><i style={{ background: COLORS[k].a }} /></span><span>{COLORS[k].ar}</span></button>)}</div>}</div><FileButton variant="secondary" compact onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀ وضع أبيض' : '☾ وضع رمادي غامق'}</FileButton><TextField label="بحث في المكتبة كلها" value={q} onChange={setQ} />{searching && <FileButton variant="ghost" compact onClick={() => setQ('')}>مسح البحث</FileButton>}</div>
        <div className="elh-shell">
            <nav className="elh-nav" aria-label="الأقسام">
                <NavLink to="/" end className="elh-nt">الرئيسية</NavLink>
                <NavGroup label="المهارات" paths={['/s/']} items={SEC_ORDER.filter((k) => SEC[k]).map((k) => ({ to: `/s/${k}`, t: SEC[k].ar }))} />
                <NavGroup label="التعلم" paths={['/words', '/roadmap', '/idioms', '/videos', '/grammar']} items={[{ to: '/words', t: 'كلمات اليوم' }, { to: '/videos', t: 'فيديوهات' }, { to: '/idioms', t: 'الأمثال والسلانج' }, { to: '/roadmap', t: 'خريطة التعلم' }]} />
                <NavGroup label="المكتبة" paths={['/resources', '/apps', '/explanations', '/posts', '/links', '/creators', '/p/', '/r/', '/a/', '/e/']} items={[{ to: '/resources', t: 'المصادر' }, { to: '/apps', t: 'التطبيقات' }, { to: '/explanations', t: 'الشروحات' }, { to: '/posts', t: 'المنشورات' }, { to: '/links', t: 'الروابط' }, { to: '/creators', t: 'الحسابات' }]} />
                <NavGroup label="المشروع" paths={['/report', '/add', '/account']} items={[{ to: '/report', t: 'التقرير' }, { to: '/add', t: 'إضافة مصدر' }, { to: '/account', t: 'حسابي والمزامنة' }]} />
            </nav>
            <main className="elh-main">
                <Boundary>{searching ? <SearchResults q={q} /> : <Routes>
                    <Route path="/" element={<Home />} /><Route path="/grammar" element={<GrammarPage />} />
                    <Route path="/roadmap" element={<Roadmap />} /><Route path="/words" element={<WordsHome />} />
                    {Array.from({ length: LESSONS }, (_, i) => i + 1).map((n) => <Route key={n} path={`/words/${n}`} element={<Lesson n={n} />} />)}
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/apps" element={<Apps />} />
                    <Route path="/explanations" element={<Explanations />} />
                    <Route path="/posts" element={<Posts />} />
                    <Route path="/links" element={<LinksPage />} /><Route path="/idioms" element={<IdiomsPage />} /><Route path="/videos" element={<VideosPage />} />
                    <Route path="/creators" element={<Creators />} />
                    <Route path="/report" element={<Report />} />
                    <Route path="/add" element={<AddResource />} />
                    <Route path="/account" element={<AccountPage />} />
                    {D.sections.map((s: any) => <Route key={s.key} path={`/s/${s.key}`} element={<SectionPage k={s.key} />} />)}
                    {D.resources.map((r: any) => <Route key={r.id} path={`/r/${r.id}`} element={<Group label="مصدر" heading=""><ResourceCard r={r} open /></Group>} />)}
                    {D.apps.map((a: any) => <Route key={a.id} path={`/a/${a.id}`} element={<Group label="تطبيق" heading=""><AppCard a={a} open /></Group>} />)}
                    {D.explanations.map((e: any) => <Route key={e.id} path={`/e/${e.id}`} element={<ExplanationPage e={e} />} />)}
                    {D.posts.map((p: any) => <Route key={p.n} path={`/p/${p.n}`} element={<PostPage p={p} />} />)}
                </Routes>}</Boundary>
            <p className="elh-credit">{`صورة الخلفية (${C.ar}): ${C.credit} على Pexels، رخصة Pexels (استخدام حر).`} <a href={`https://www.pexels.com/photo/${C.pid}/`} target="_blank" rel="noreferrer">المصدر</a>{C.hcredit && <>{` · صورة الغلاف: ${C.hcredit} على Pexels. `}<a href={`https://www.pexels.com/photo/${C.hpid}/`} target="_blank" rel="noreferrer">المصدر</a></>}</p></main>
        </div>
        <Closing>آخر تحديث 30 نوفمبر 2026. كل ادعاء داخل فيديو (نتيجة، شهادة، سعر) غير متحقق منه ما لم يُذكر غير ذلك.</Closing>
    </FileCard></ColorCtx.Provider>;
}

function GrammarPage() {
    const css = GRAM.css.replace(/@page\{[^}]*\}/, '').replace(/body\{[^}]*\}/, '').replace(/(^|\})\s*([^{}@]+)\{/g, (m: string, a: string, sel: string) => `${a}${sel.split(',').map((x: string) => '.gm ' + x.trim()).join(',')}{`);
    return <Group label="القواعد" heading="English Grammar Made Simple">
        <style>{css}</style>
        <div className="gm" dangerouslySetInnerHTML={{ __html: GRAM.body }} />
    </Group>;
}
