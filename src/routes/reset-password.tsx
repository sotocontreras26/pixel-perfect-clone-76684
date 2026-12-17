import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext, useEffect, useState, type FormEvent } from "react";
import { AccountSessionContext } from "@/components/AccountSession";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute('/reset-password')({
  head: () => ({ meta: [{ title: 'Cambiar contraseña — UniHorario' }, { name: 'description', content: 'Define una nueva contraseña usando tu enlace de recuperación.' }, { property: 'og:title', content: 'Cambiar contraseña — UniHorario' }, { property: 'og:description', content: 'Recupera el acceso a tu cuenta de UniHorario.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: ResetPassword,
});
function ResetPassword() {
  const { session, ready, recovery } = useContext(AccountSessionContext);
  const [fromLink, setFromLink] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => { setFromLink(new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery'); }, []);
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (!session || !(recovery || fromLink)) { setError('Abre un enlace de recuperación válido.'); return; }
    if (password !== confirm) { setError('Las contraseñas no coinciden.'); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) { setError('No se pudo cambiar la contraseña. Usa una contraseña segura o solicita un nuevo enlace.'); return; }
      setPassword(''); setConfirm(''); setDone(true);
    } catch { setError('Revisa tu conexión e inténtalo otra vez.'); }
    finally { setBusy(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-secondary/40 p-6"><div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-card"><h1 className="text-2xl font-semibold">Cambiar contraseña</h1>
    {!ready ? <p role="status" className="mt-4">Comprobando enlace…</p> : done ? <><p role="status" className="my-4 text-success">Tu contraseña se actualizó.</p><Button asChild><Link to="/dashboard">Ir a mi cuenta</Link></Button></> : !(recovery || fromLink) || !session ? <><p className="my-4">El enlace no es válido o ha caducado. Solicita uno nuevo desde «Olvidé mi contraseña».</p><Link to="/login" className="text-primary">Volver a iniciar sesión</Link></> : <form onSubmit={submit} className="mt-5 space-y-4"><label className="block">Nueva contraseña<input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input px-3" /></label><label className="block">Repetir contraseña<input type="password" autoComplete="new-password" required minLength={8} value={confirm} onChange={e => setConfirm(e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input px-3" /></label>{error && <p role="alert" className="text-destructive">{error}</p>}<Button disabled={busy} type="submit">{busy ? 'Guardando…' : 'Guardar contraseña'}</Button></form>}
  </div></main>;
}
