// Cartoon assembly builds for the exam: each correct answer snaps one piece into place.
// All art is simple vector drawing made for this site (not photos).
const S = 'stroke="#0d0e11" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

export type Piece = { n: string; s: string; fx: number; fy: number };
export type Build = { id: string; title: string; done: string; vb: string; pieces: Piece[] };

const TOMMY: Build = {
    id: 'tommy', title: 'تومسون', done: 'اكتمل التومسون!', vb: '0 0 440 210',
    pieces: [
        { n: 'الأخمص', fx: -120, fy: 20, s: `<path ${S} d="M8 84 L98 92 L98 122 L20 134 Q6 136 6 122Z" fill="#7a1f2e"/><path d="M20 100 L86 104" stroke="#b8475a" stroke-width="3" fill="none" stroke-linecap="round"/>` },
        { n: 'الجسم', fx: 0, fy: -90, s: `<rect ${S} x="96" y="76" width="112" height="42" rx="7" fill="#3a3f47"/><rect x="112" y="86" width="44" height="9" rx="3" fill="#15171b"/><path d="M104 108 H200" stroke="#6b737d" stroke-width="2.5"/>` },
        { n: 'السبطانة', fx: 120, fy: -30, s: `<rect ${S} x="206" y="80" width="104" height="28" rx="4" fill="#59616b"/><path d="M220 80 V108 M234 80 V108 M248 80 V108 M262 80 V108 M276 80 V108 M290 80 V108" stroke="#2b2f35" stroke-width="3"/><rect ${S} x="308" y="88" width="48" height="12" rx="3" fill="#7d8691"/>` },
        { n: 'كاتم الارتداد', fx: 140, fy: 40, s: `<rect ${S} x="354" y="82" width="30" height="24" rx="4" fill="#2b2f35"/><path d="M362 86 V102 M370 86 V102 M378 86 V102" stroke="#8a929c" stroke-width="2.5"/>` },
        { n: 'الأسطوانة (الدرام)', fx: -20, fy: 120, s: `<circle ${S} cx="190" cy="150" r="34" fill="#262a30"/><circle cx="190" cy="150" r="22" fill="#3c424b" stroke="#0d0e11" stroke-width="2.5"/><circle cx="190" cy="150" r="7" fill="#c9a24a" stroke="#0d0e11" stroke-width="2"/><path d="M190 128 V172 M168 150 H212 M174 134 L206 166 M206 134 L174 166" stroke="#161a1e" stroke-width="2"/>` },
        { n: 'مقبض المسدس', fx: -60, fy: 110, s: `<path ${S} d="M126 114 L152 114 L158 164 L134 168Z" fill="#7a1f2e"/><path d="M134 126 L150 126" stroke="#b8475a" stroke-width="3" stroke-linecap="round"/>` },
        { n: 'المقبض الأمامي', fx: 90, fy: 110, s: `<rect ${S} x="236" y="108" width="18" height="52" rx="7" fill="#7a1f2e"/><path d="M242 118 V150" stroke="#b8475a" stroke-width="3" stroke-linecap="round"/>` },
        { n: 'الزناد والمشاهد', fx: 0, fy: -120, s: `<path ${S} d="M158 118 Q158 140 142 140" fill="none"/><circle ${S} cx="150" cy="70" r="7" fill="#c9a24a"/><rect ${S} x="340" y="68" width="8" height="14" rx="2" fill="#c9a24a"/><rect ${S} x="104" y="66" width="22" height="10" rx="2" fill="#c9a24a"/>` },
    ],
};

const CAR: Build = {
    id: 'car', title: 'السيارة الكلاسيكية', done: 'السيارة جاهزة للانطلاق!', vb: '0 0 440 210',
    pieces: [
        { n: 'الهيكل', fx: 0, fy: 90, s: `<path ${S} d="M22 150 L22 120 Q22 106 42 104 L126 100 L300 100 Q352 100 384 118 L406 134 L406 152 L22 152Z" fill="#17181d"/><path d="M30 126 H398" stroke="#c9a24a" stroke-width="3" fill="none"/>` },
        { n: 'العجلة الخلفية', fx: -110, fy: 40, s: `<circle ${S} cx="96" cy="156" r="29" fill="#0d0e11"/><circle cx="96" cy="156" r="21" fill="#e8e1cf" stroke="#0d0e11" stroke-width="2"/><circle cx="96" cy="156" r="12" fill="#9aa0a8" stroke="#0d0e11" stroke-width="2"/><circle cx="96" cy="156" r="4" fill="#c9a24a"/>` },
        { n: 'العجلة الأمامية', fx: 110, fy: 40, s: `<circle ${S} cx="330" cy="156" r="29" fill="#0d0e11"/><circle cx="330" cy="156" r="21" fill="#e8e1cf" stroke="#0d0e11" stroke-width="2"/><circle cx="330" cy="156" r="12" fill="#9aa0a8" stroke="#0d0e11" stroke-width="2"/><circle cx="330" cy="156" r="4" fill="#c9a24a"/>` },
        { n: 'السقف', fx: 0, fy: -110, s: `<path ${S} d="M128 102 L150 60 Q154 50 168 50 L262 50 Q277 50 285 63 L306 102Z" fill="#17181d"/>` },
        { n: 'الزجاج', fx: 60, fy: -90, s: `<path ${S} d="M154 99 L170 62 L206 62 L206 99Z" fill="#a9c1cf"/><path ${S} d="M214 99 L214 62 L260 62 Q269 62 275 74 L290 99Z" fill="#a9c1cf"/><path d="M176 92 L186 70 M222 92 L230 70" stroke="#e8f2f7" stroke-width="3" stroke-linecap="round"/>` },
        { n: 'الشبك الأمامي', fx: 120, fy: 0, s: `<path ${S} d="M384 106 L408 130 L408 152 L384 152Z" fill="#cfd2d7"/><path d="M392 118 V150 M399 124 V150" stroke="#5c626a" stroke-width="2"/>` },
        { n: 'المصابيح والمصدّات', fx: 90, fy: -40, s: `<circle ${S} cx="372" cy="116" r="11" fill="#ffe7a0"/><path ${S} d="M386 150 H416 V160 H386Z" fill="#cfd2d7"/><path ${S} d="M10 150 H34 V160 H10Z" fill="#cfd2d7"/><circle ${S} cx="40" cy="116" r="5" fill="#d92e3c"/>` },
        { n: 'الرفارف والزخرفة', fx: -60, fy: -70, s: `<path ${S} d="M60 160 A36 36 0 0 1 132 160" fill="none" stroke-width="10"/><path d="M60 160 A36 36 0 0 1 132 160" fill="none" stroke="#c9a24a" stroke-width="3"/><path ${S} d="M294 160 A36 36 0 0 1 366 160" fill="none" stroke-width="10"/><path d="M294 160 A36 36 0 0 1 366 160" fill="none" stroke="#c9a24a" stroke-width="3"/><path ${S} d="M398 118 l12 -8 l-3 12z" fill="#cfd2d7"/>` },
    ],
};

const AK: Build = {
    id: 'ak', title: 'كلاشنكوف', done: 'اكتمل الكلاشنكوف!', vb: '0 0 440 210',
    pieces: [
        { n: 'الأخمص', fx: -120, fy: 20, s: `<path ${S} d="M6 90 L88 96 L88 124 L18 140 Q4 142 4 126Z" fill="#6b2230"/><path d="M18 106 L78 108" stroke="#a04456" stroke-width="3" stroke-linecap="round"/>` },
        { n: 'الجسم', fx: 0, fy: -90, s: `<rect ${S} x="86" y="86" width="120" height="36" rx="5" fill="#2e3238"/><path d="M92 96 H200" stroke="#555c66" stroke-width="3"/><rect x="118" y="104" width="46" height="7" rx="3" fill="#13151a"/>` },
        { n: 'السبطانة', fx: 120, fy: -30, s: `<rect ${S} x="270" y="97" width="106" height="10" rx="3" fill="#6a727c"/>` },
        { n: 'غطاء اليد وأنبوب الغاز', fx: 70, fy: 90, s: `<rect ${S} x="204" y="92" width="68" height="28" rx="9" fill="#6b2230"/><path d="M216 100 V112 M228 100 V112 M240 100 V112 M252 100 V112" stroke="#a04456" stroke-width="3" stroke-linecap="round"/><rect ${S} x="204" y="80" width="96" height="10" rx="5" fill="#4a5059"/>` },
        { n: 'الخزنة المقوّسة', fx: 0, fy: 120, s: `<path ${S} d="M148 120 L184 120 Q198 160 220 188 L186 196 Q158 162 148 120Z" fill="#2a2e34"/><path d="M158 140 L188 138 M166 158 L198 154 M176 174 L206 170" stroke="#555c66" stroke-width="2.5"/>` },
        { n: 'المقبض', fx: -70, fy: 110, s: `<path ${S} d="M100 120 L126 120 L134 160 L110 164Z" fill="#6b2230"/>` },
        { n: 'كاتم اللهب', fx: 150, fy: 30, s: `<rect ${S} x="372" y="93" width="24" height="18" rx="4" fill="#2a2e34"/><path d="M380 96 V108 M388 96 V108" stroke="#8a929c" stroke-width="2.5"/>` },
        { n: 'النجمة والمشاهد', fx: 0, fy: -120, s: `<path ${S} d="M146.0 93.0 L148.7 100.3 L156.5 100.6 L150.4 105.4 L152.5 112.9 L146.0 108.6 L139.5 112.9 L141.6 105.4 L135.5 100.6 L143.3 100.3Z" fill="#d6262e"/><rect ${S} x="168" y="76" width="24" height="11" rx="2" fill="#c9a24a"/><rect ${S} x="340" y="82" width="8" height="16" rx="2" fill="#c9a24a"/>` },
    ],
};

export const BUILDS: Record<string, Build> = { tommy: TOMMY, car: CAR, ak: AK };
