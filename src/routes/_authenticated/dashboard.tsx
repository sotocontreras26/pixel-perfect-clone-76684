import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { cursos, dias, horarios, matchesCourse, matchesAula, teacherName } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/dashboard")({
  validateSearch: (s: Record<string, unknown>): { q?: string; by?: string; cycle?: string; group?: string } => ({
    ...(typeof s['q'] === 'string' ? { q: s['q'] } : {}),
    ...(typeof s['by'] === 'string' ? { by: s['by'] } : {}),
    ...(typeof s['cycle'] === 'string' ? { cycle: s['cycle'] } : {}),
    ...(typeof s['group'] === 'string' ? { group: s['group'] } : {}),
  }),
  head: () => ({ meta: [
    { title: "Mi cuenta — UniHorario" }, { name: "description", content: "Consulta el horario tentativo EPIIS 2026-II desde tu cuenta." },
    { property: "og:title", content: "Mi cuenta — UniHorario" }, { property: "og:description", content: "Busca clases por curso, docente o laboratorio." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: Dashboard,
});

function Dashboard() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const q = search.q ?? "";
  const by = ['curso', 'docente', 'aula'].includes(search.by ?? '') ? search.by ?? 'todos' : 'todos';
  const cycle = search.cycle ?? 'todos';
  const group = search.group ?? 'todos';
  const matching = cursos.filter(c => (cycle === 'todos' || String(c.ciclo) === cycle) && (group === 'todos' || c.grupo === group || c.grupo === 'Único') && matchesCourse(c, q, by));
  const sessions = horarios.filter(h => matching.some(c => c.id === h.curso) && (by !== 'aula' || !q || matchesAula(h, q)));
  const update = (key: 'q' | 'by' | 'cycle' | 'group', value: string) => { void navigate({ to: '.', search: prev => ({ ...prev, [key]: value }), replace: true }); };
  async function logout() {
    setBusy(true); setError('');
    try {
      await queryClient.cancelQueries(); queryClient.clear();
      const { error } = await supabase.auth.signOut();
      if (error) { setError('No se pudo cerrar la sesión. Inténtalo otra vez.'); return; }
      await navigate({ to: '/auth', replace: true });
    } catch { setError('No se pudo cerrar la sesión. Revisa tu conexión.'); }
    finally { setBusy(false); }
  }
  return <div className="role-workspace min-h-screen bg-background">
    <header className="bg-gradient-navy text-navy-foreground"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6"><Link to="/" className="font-display text-xl font-semibold">UniHorario</Link><Button onClick={logout} disabled={busy} variant="outline" className="text-foreground">{busy ? 'Cerrando sesión…' : 'Cerrar sesión'}</Button></div></header>
    <main className="mx-auto max-w-7xl px-5 py-8">
      <p className="text-sm font-semibold text-primary">CUENTA PERSONAL · CONSULTA DE ESTUDIANTE</p><h1 className="mt-2 text-3xl font-semibold text-navy">Bienvenido a UniHorario</h1>
      <p className="mt-3 text-muted-foreground">UNAMBA · EPIIS · Semestre 2026-II</p>
      <div className="my-6 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">Tu acceso es real. Este horario es tentativo y no representa tu matrícula personal. Todavía no hay alumnos ni matrículas vinculados a tu cuenta.</div>
      {error && <p role="alert" className="mb-4 text-destructive">{error}</p>}
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-semibold">Buscar curso, docente o laboratorio<input type="search" value={q} onChange={e => update('q', e.target.value)} placeholder="Ej. Quispe, Software, Lab. 207" className="mt-2 h-11 w-full rounded-lg border border-input bg-card px-3 font-normal" /></label>
        <label className="text-sm font-semibold">Buscar por<select value={by} onChange={e => update('by', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-card px-3"><option value="todos">Curso, docente o laboratorio</option><option value="curso">Nombre del curso</option><option value="docente">Nombre del docente</option><option value="aula">Laboratorio o aula</option></select></label>
        <label className="text-sm font-semibold">Ciclo<select value={cycle} onChange={e => update('cycle', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-card px-3"><option value="todos">Todos</option>{Array.from({ length: 10 }, (_, i) => <option key={i} value={String(i + 1)}>{i + 1}</option>)}</select></label>
        <label className="text-sm font-semibold">Grupo<select value={group} onChange={e => update('group', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-card px-3"><option value="todos">Todos</option>{['A', 'B', 'C'].map(g => <option key={g}>{g}</option>)}</select></label>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">{matching.length} grupos de curso · {sessions.length} clases encontradas</p>
      {sessions.length === 0 && <p role="status" className="rounded-xl border border-border bg-card p-6">No se encontraron resultados. Prueba otro nombre o cambia los filtros.</p>}
      <div className="grid gap-4 lg:grid-cols-5">{dias.map(day => <section key={day} className="rounded-xl border border-border bg-card p-4 shadow-card"><h2 className="mb-4 font-semibold text-navy">{day}</h2><div className="space-y-3">{sessions.filter(h => h.dia === day).sort((a,b) => a.inicio.localeCompare(b.inicio)).map(h => {
        const course = cursos.find(c => c.id === h.curso); if (!course) return null;
        return <article key={`${h.curso}-${h.inicio}`} className="rounded-lg border border-primary/15 bg-primary/5 p-3"><p className="text-xs text-primary">{course.codigo} · Ciclo {course.ciclo} · Grupo {course.grupo}</p><h3 className="mt-1 text-sm font-semibold">{course.nombre}</h3><p className="mt-2 text-xs">{h.inicio} – {h.fin} · {h.aula}</p><p className="mt-1 text-xs text-muted-foreground">{teacherName(course.docente)}</p></article>;
      })}</div></section>)}</div>
    </main>
  </div>;
}
