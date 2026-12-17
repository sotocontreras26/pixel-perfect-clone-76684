import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, ArrowLeft } from "lucide-react";
import { useContext, useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AccountSessionContext } from "@/components/AccountSession";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Iniciar sesión — UniHorario" },
      { name: "description", content: "Accede a UniHorario con las credenciales de tu institución." },
      { property: "og:title", content: "Iniciar sesión — UniHorario" },
      { property: "og:description", content: "Accede a tu horario universitario personalizado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = Route.useNavigate();
  const { session, ready, recovery } = useContext(AccountSessionContext);
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!ready || !session) return;
    void navigate({ to: recovery ? '/reset-password' : '/dashboard', replace: true });
  }, [session, ready, recovery, navigate]);
  function changeMode(next: typeof mode) { setMode(next); setPassword(''); setMessage(''); setError(''); }
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (result.error) { setError('No se pudo enviar el enlace. Revisa tu conexión e inténtalo más tarde.'); return; }
        setMessage('Si el correo tiene una cuenta, recibirás un enlace para cambiar tu contraseña.');
      } else if (mode === 'signup') {
        const result = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        setPassword('');
        if (result.error) { setError('No se pudo crear la cuenta. Revisa el correo, usa una contraseña segura o inténtalo más tarde.'); return; }
        if (result.data.session) await navigate({ to: '/dashboard', replace: true });
        else setMessage('Revisa tu correo y confirma tu cuenta antes de ingresar. Si ya tienes cuenta, usa Iniciar sesión.');
      } else {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        setPassword('');
        if (result.error) {
          setError(result.error.code === 'email_not_confirmed' ? 'Confirma tu correo antes de ingresar.' : 'No pudimos ingresar. Comprueba tu correo y contraseña; si no tienes cuenta, créala primero.'); return;
        }
        await navigate({ to: '/dashboard', replace: true });
      }
    } catch { setError('No pudimos conectar. Revisa tu conexión e inténtalo otra vez.'); }
    finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-gradient-navy p-12 text-navy-foreground lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
          <CalendarClock className="h-6 w-6 text-accent" /> UniHorario
        </Link>
        <div>
          <h1 className="text-4xl font-semibold leading-tight">Organiza tu tiempo.<br />Consulta tu horario.<br />Llega preparado.</h1>
          <p className="mt-4 max-w-sm text-navy-foreground/70">Ingresa con las credenciales proporcionadas por tu institución.</p>
        </div>
        <p className="text-sm text-navy-foreground/50">© 2026 UniHorario</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form className="w-full max-w-sm space-y-5" onSubmit={submit}>
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
          <div>
            <h2 className="text-3xl font-semibold">{mode === "signup" ? "Crear cuenta" : mode === "forgot" ? "Recuperar contraseña" : "Iniciar sesión"}</h2>
            <p className="mt-1 text-muted-foreground">Bienvenido de nuevo a UniHorario.</p>
          </div>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Correo institucional</span>
            <input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="usuario@universidad.edu" className="w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          </label>
          {mode !== "forgot" && <label className="block space-y-1.5">
            <span className="text-sm font-medium">Contraseña</span>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : undefined} required placeholder="••••••••" className="w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          </label>}
          <Button disabled={busy || !ready} type="submit" className="h-12 w-full">{busy ? "Procesando…" : mode === "signup" ? "Crear cuenta" : mode === "forgot" ? "Enviar enlace" : "Ingresar"}</Button>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="text-sm text-success">{message}</p>}
          <div className="flex flex-wrap gap-3 text-sm">
            <button type="button" disabled={busy} onClick={() => changeMode(mode === 'login' ? 'signup' : 'login')} className="font-semibold text-primary">{mode === 'login' ? 'Crear cuenta' : 'Volver a iniciar sesión'}</button>
            {mode === 'login' && <button type="button" disabled={busy} onClick={() => changeMode('forgot')} className="text-primary">Olvidé mi contraseña</button>}
          </div>
          <p className="text-sm text-muted-foreground">Usa un correo al que tengas acceso. Las cuentas nuevas deben confirmar su correo. El registro permite consultar el horario, no administrar otras cuentas.</p>
          <div className="border-t border-border pt-5">
            <h3 className="font-semibold">Ver ejemplos por perfil</h3>
            <p className="mt-1 text-sm text-muted-foreground">Horario EPIIS 2026-II · Cuentas de ejemplo sin contraseña.</p>
            <div className="mt-3 grid gap-2">
              {([['estudiante', 'Estudiante'], ['docente', 'Docente'], ['administrador', 'Administrador']] as const).map(([rol, label]) => (
                <Button key={rol} asChild variant="outline" className="h-11 justify-between">
                  <Link to="/ejemplo/$rol" params={{ rol }}>Ver como {label.toLowerCase()} <span aria-hidden="true">→</span></Link>
                </Button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
