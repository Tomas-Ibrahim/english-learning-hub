import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createClient, Session, SupabaseClient } from '@supabase/supabase-js';

declare const process: { env: { SUPABASE_URL?: string; SUPABASE_PUBLISHABLE_KEY?: string; SUPABASE_ANON_KEY?: string } };
const url = process.env.SUPABASE_URL || '';
// Publishable keys are the current Supabase browser key; keep the legacy anon variable as a fallback.
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '';
export const backendConfigured = Boolean(url && publishableKey);
const client: SupabaseClient | null = backendConfigured ? createClient(url, publishableKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;

type BackendContextValue = { client: SupabaseClient | null; session: Session | null; ready: boolean };
const BackendContext = createContext<BackendContextValue>({ client: null, session: null, ready: false });
export function BackendProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!client) { setReady(true); return; }
    client.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = client.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);
  const value = useMemo(() => ({ client, session, ready }), [session, ready]);
  return <BackendContext.Provider value={value}>{children}</BackendContext.Provider>;
}
export function useBackend() { return useContext(BackendContext); }

function readLocal<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
export function useLocalState<T>(key: string, initial: T): [T, (value: T) => void, { ready: boolean; message: string }] {
  const { client: db, session } = useBackend();
  const [value, setValue] = useState<T>(() => readLocal(key, initial));
  const [cloudLoaded, setCloudLoaded] = useState(false);
  useEffect(() => {
    let alive = true;
    setCloudLoaded(false);
    if (!db || !session?.user?.id) { setCloudLoaded(true); return () => { alive = false; }; }
    (async () => {
      const { data, error } = await db.from('elh_user_state').select('state_value').eq('user_id', session.user.id).eq('state_key', key).maybeSingle();
      if (!alive) return;
      if (!error && data) {
        setValue(data.state_value as T);
        try { localStorage.setItem(key, JSON.stringify(data.state_value)); } catch {}
      } else if (!error) {
        const local = readLocal(key, initial);
        await db.from('elh_user_state').upsert({ user_id: session.user.id, state_key: key, state_value: local }, { onConflict: 'user_id,state_key' });
      }
      if (alive) setCloudLoaded(true);
    })();
    return () => { alive = false; };
  }, [db, session?.user?.id, key]);
  const save = useCallback((next: T) => {
    setValue(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
    if (db && session?.user?.id) {
      void db.from('elh_user_state').upsert({ user_id: session.user.id, state_key: key, state_value: next }, { onConflict: 'user_id,state_key' });
    }
  }, [db, session?.user?.id, key]);
  const status = { ready: cloudLoaded, message: session?.user?.id ? (cloudLoaded ? 'تقدمك يتزامن مع حسابك السحابي.' : 'جارٍ تحميل بيانات حسابك...') : 'تقدمك يُحفظ على هذا الجهاز فقط؛ سجّل الدخول لتفعيل المزامنة السحابية.' };
  return [value, save, status];
}

export function AccountPage() {
  const { client: db, session, ready } = useBackend();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setBusy(true); setMessage('');
    const result = mode === 'signup'
      ? await db.auth.signUp({ email: email.trim(), password })
      : await db.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    setMessage(result.error ? result.error.message : mode === 'signup' ? 'تم إنشاء الحساب. إذا طُلب منك تأكيد البريد، افتح رسالة التأكيد ثم سجّل الدخول.' : 'تم تسجيل الدخول بنجاح.');
  };
  const signOut = async () => { if (db) { await db.auth.signOut(); setMessage('تم تسجيل الخروج.'); } };
  if (!backendConfigured) return <section className="ds-group"><div className="ds-label">الحساب والمزامنة</div><h2>فعّل قاعدة البيانات أولاً</h2><p>الموقع جاهز للربط، لكن لم تُضف مفاتيح Supabase بعد. أضف SUPABASE_URL وSUPABASE_ANON_KEY في إعدادات الاستضافة، ونفّذ ملف supabase/schema.sql.</p></section>;
  if (!ready) return <section className="ds-group"><h2>جارٍ تحميل الحساب...</h2></section>;
  if (session) return <section className="ds-group"><div className="ds-label">الحساب والمزامنة السحابية</div><h2>أهلاً بك</h2><p dir="ltr">{session.user.email}</p><p>تقدمك، إعداداتك، الكلمات المحفوظة، والمصادر الشخصية تتم مزامنتها مع حسابك على السحابة.</p><button className="elh-watch" type="button" onClick={signOut}>تسجيل الخروج</button>{message && <p role="status">{message}</p>}</section>;
  return <section className="ds-group"><div className="ds-label">الحساب والمزامنة السحابية</div><h2>{mode === 'signup' ? 'أنشئ حسابك' : 'تسجيل الدخول'}</h2><p>أنشئ حساباً لحفظ تقدمك ومصادرك ومزامنتها بين أجهزتك.</p><form className="elh-form" onSubmit={submit}><label className="elh-lab">البريد الإلكتروني</label><input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} /><label className="elh-lab">كلمة المرور (8 أحرف على الأقل)</label><input type="password" minLength={8} required autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} /><button className="elh-watch" type="submit" disabled={busy}>{busy ? 'جارٍ التنفيذ...' : mode === 'signup' ? 'إنشاء حساب' : 'دخول'}</button></form><button className="elh-chip" type="button" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setMessage(''); }}>{mode === 'signup' ? 'لديك حساب؟ سجّل الدخول' : 'ليس لديك حساب؟ أنشئ حساباً'}</button>{message && <p role="status">{message}</p>}</section>;
}
