import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarClock, CalendarDays, BookOpen, Users, GraduationCap, LogOut, Clock, MapPin, CheckCircle2, Bell, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { alumnos, cursos, docentes, dias, horarios, type Estado } from "@/lib/sample-data";

const profiles = {
  estudiante: { label: "Estudiante", name: "Valeria Gómez", detail: "20231045 · Ciclo 5", greeting: "Tu semana académica" },
  docente: { label: "Docente", name: "Juan Pérez", detail: "Desarrollo de software", greeting: "Tus clases y estudiantes" },
  administrador: { label: "Administrador", name: "Administración académica", detail: "Gestión de horarios", greeting: "Organización académica" },
};
type Role = keyof typeof profiles;
const isRole = (value: string): value is Role => value in profiles && Object.hasOwn(profiles, value);
const statusClasses: Record<Estado, string> = {
  Programada: "bg-success/15 text-success",
  Suspendida: "bg-accent/25 text-accent-foreground",
  Cancelada: "bg-destructive/10 text-destructive",
};

export const Route = createFileRoute("/ejemplo/$rol")({
  head: ({ params }) => {
    const label = isRole(params.rol) ? profiles[params.rol].label : "Perfil";
    const title = `${label}: ejemplo de acceso — UniHorario`;
    const description = `Vista de ejemplo de UniHorario para ${label.toLowerCase()}, con cursos y horarios ficticios.`;
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: RoleExample,
});

function RoleExample() {
  const { rol } = Route.useParams();
  if (!isRole(rol)) return <main className="p-8"><h1 className="text-2xl font-semibold">Perfil no disponible</h1><Button asChild variant="link"><Link to="/login">Elegir un perfil</Link></Button></main>;
  return <Workspace key={rol} role={rol} />;
}

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function Workspace({ role }: { role: Role }) {
  const profile = profiles[role];
  const [tab, setTab] = useState("Horario");
  const [day, setDay] = useState<string>("Todos");
  const [search, setSearch] = useState("");
  const [searchBy, setSearchBy] = useState("todos");
  const [sessions, setSessions] = useState(horarios);
  const [notice, setNotice] = useState("");
  const selectedCourses = cursos.filter(c => role === "administrador" || (role === "docente" ? c.docente === "d1" : ["c1", "c2", "c4", "c6"].includes(c.id)));
  const visibleSessions = sessions.filter(h => selectedCourses.some(c => c.id === h.curso));
  const matchingCourses = selectedCourses.filter(c => {
    const teacher = docentes.find(d => d.id === c.docente)?.nombre ?? "";
    const text = searchBy === "docente" ? teacher : searchBy === "curso" ? `${c.nombre} ${c.codigo}` : `${c.nombre} ${c.codigo} ${teacher}`;
    return normalize(text).includes(normalize(search));
  });
  const filteredSessions = visibleSessions.filter(h => matchingCourses.some(c => c.id === h.curso));
  const tabs = role === "administrador" ? ["Horario", "Cursos", "Docentes", "Alumnos"] : role === "docente" ? ["Horario", "Cursos", "Alumnos"] : ["Horario", "Cursos"];
  const icons = { Horario: CalendarDays, Cursos: BookOpen, Docentes: Users, Alumnos: GraduationCap };
  const changeStatus = (index: number, estado: Estado) => {
    setSessions(previous => previous.map((h, i) => i === index ? { ...h, estado } : h));
    setNotice("Estado actualizado en este ejemplo. Los cambios se restablecen al salir.");
  };
  return (
    <div className="role-workspace min-h-screen bg-background text-foreground">
      <div className="border-b border-primary/20 bg-secondary px-5 py-2 text-center text-xs font-medium text-foreground">Vista de ejemplo · Datos ficticios · Sin acceso a cuentas reales</div>
      <header className="border-b border-primary/20 bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-navy"><CalendarClock className="h-6 w-6 text-primary" />UniHorario</Link>
          <div className="flex items-center gap-3"><span className="rounded-md bg-secondary px-3 py-1 text-xs font-semibold">{profile.label}</span><Button asChild variant="ghost" size="sm"><Link to="/login"><LogOut />Salir del ejemplo</Link></Button></div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[220px_1fr]">
        <aside className="border-b border-border bg-secondary/50 p-5 lg:min-h-[calc(100vh-105px)] lg:border-b-0 lg:border-r">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">{role === "estudiante" ? "VG" : role === "docente" ? "JP" : "AA"}</div>
            <div className="min-w-0"><p className="text-sm font-semibold">{profile.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{profile.detail}</p></div>
          </div>
          <nav aria-label="Secciones del perfil" className="flex flex-wrap gap-2 lg:flex-col">
            {tabs.map(label => {
              const Icon = icons[label as keyof typeof icons];
              return <Button key={label} variant={tab === label ? "default" : "ghost"} className="justify-start" onClick={() => { setTab(label); setSearch(""); setSearchBy("todos"); }} aria-pressed={tab === label}><Icon />{label === "Horario" ? role === "administrador" ? "Horarios" : "Mi horario" : label === "Cursos" && role !== "administrador" ? "Mis cursos" : label}</Button>;
            })}
          </nav>
          <div className="mt-6 border-t border-border pt-4"><p className="mb-2 text-xs font-semibold text-muted-foreground">CAMBIAR PERFIL</p><div className="flex flex-wrap gap-1 lg:flex-col">{(Object.keys(profiles) as Role[]).map(r => <Button key={r} asChild variant="link" size="sm" className="justify-start"><Link to="/ejemplo/$rol" params={{ rol: r }} aria-current={role === r ? "page" : undefined}>{profiles[r].label}</Link></Button>)}</div></div>
        </aside>
        <main className="min-w-0 px-5 py-7 lg:px-8">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><div><p className="text-sm text-muted-foreground">Semestre 2026-II</p><h1 className="mt-1 text-2xl font-semibold text-navy">{profile.greeting}</h1><p className="mt-2 text-sm text-muted-foreground">{profile.name}</p></div><span className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs"><CalendarDays className="h-4 w-4 text-primary" />Horario semanal</span></div>
          <div className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-3">
            {[{ label: role === "administrador" ? "Cursos registrados" : "Cursos asignados", value: selectedCourses.length, icon: BookOpen }, { label: "Clases semanales", value: visibleSessions.length, icon: CalendarDays }, { label: role === "estudiante" ? "Créditos matriculados" : "Estudiantes de ejemplo", value: role === "estudiante" ? selectedCourses.reduce((n, c) => n + c.creditos, 0) : alumnos.length, icon: GraduationCap }].map(item => <div key={item.label} className="rounded-lg border border-border border-t-4 border-t-primary bg-card p-4"><item.icon className="mb-3 h-5 w-5 text-primary" /><p className="text-2xl font-semibold text-navy">{item.value}</p><p className="mt-1 text-xs text-muted-foreground">{item.label}</p></div>)}
          </div>
          {notice && <p role="status" className="mb-4 flex items-start gap-2 rounded-md bg-success/10 p-3 text-sm text-success"><CheckCircle2 className="h-4 w-4 shrink-0" />{notice}</p>}
          {(tab === "Horario" || tab === "Cursos") && <div className="mb-6 flex flex-wrap items-end gap-3 border-y border-border bg-secondary/40 py-4">
            <label className="min-w-0 flex-1 basis-64"><span className="mb-2 block text-sm font-semibold">Buscar curso o docente</span><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-primary" /><input type="search" aria-label="Buscar curso o docente" placeholder="Nombre del curso o del docente…" value={search} onChange={e => setSearch(e.target.value)} className="h-10 w-full rounded-md border border-input bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></div></label>
            <label><span className="mb-2 block text-sm font-medium">Buscar por</span><select aria-label="Buscar por" value={searchBy} onChange={e => setSearchBy(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3 text-sm"><option value="todos">Curso o docente</option><option value="curso">Nombre del curso</option><option value="docente">Nombre del docente</option></select></label>
            {search && <Button variant="outline" size="icon" aria-label="Limpiar búsqueda" title="Limpiar búsqueda" className="h-10 w-10" onClick={() => setSearch("")}><X /></Button>}
            {search && <p role="status" className="w-full text-sm text-muted-foreground">{matchingCourses.length} {matchingCourses.length === 1 ? "curso encontrado" : "cursos encontrados"}</p>}
          </div>}
          {tab === "Horario" ? <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">{role === "administrador" ? "Horarios de la institución" : "Mi horario"}</h2><select aria-label="Filtrar por día" value={day} onChange={e => setDay(e.target.value)} className="h-9 rounded-md border border-input bg-card px-3 text-sm"><option>Todos</option>{dias.map(d => <option key={d}>{d}</option>)}</select></div>
            <div className="space-y-5">{dias.filter(d => day === "Todos" || day === d).map(d => {
              const rows = filteredSessions.filter(h => h.dia === d);
              return <section key={d}><h3 className="mb-2 border-b border-border pb-2 text-sm font-semibold text-muted-foreground">{d}</h3>{rows.length === 0 ? <p className="py-3 text-sm text-muted-foreground">{search ? "Sin coincidencias para este día." : "Sin clases asignadas."}</p> : <div className="grid gap-3 xl:grid-cols-2">{rows.map(h => {
                const c = selectedCourses.find(c => c.id === h.curso);
                if (!c) return null;
                return <article key={`${h.curso}-${h.dia}-${h.inicio}`} className="rounded-lg border border-border border-l-4 border-l-primary bg-card p-4"><div className="flex flex-wrap items-center justify-between gap-2"><span className={`rounded-md px-2 py-1 text-xs font-semibold ${c.color}`}>{c.codigo}</span><span className={`rounded-md px-2 py-1 text-xs font-medium ${statusClasses[h.estado]}`}>{h.estado}</span></div><h4 className="mt-3 font-semibold">{c.nombre}</h4><div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{h.inicio} – {h.fin}</span><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{h.aula}</span></div><p className="mt-2 text-xs text-muted-foreground">{docentes.find(d => d.id === c.docente)?.nombre ?? "Sin docente"}</p>{role !== "estudiante" && <label className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs"><span>Estado de la clase</span><select aria-label={`Estado de ${c.nombre} del ${h.dia}`} value={h.estado} onChange={e => changeStatus(sessions.indexOf(h), e.target.value as Estado)} className="rounded-md border border-input bg-background p-1.5">{Object.keys(statusClasses).map(s => <option key={s}>{s}</option>)}</select></label>}</article>;
              })}</div>}</section>;
            })}</div>
            {role === "estudiante" && <section className="mt-6 border-t border-border pt-5"><h2 className="flex items-center gap-2 text-lg font-semibold"><Bell className="h-5 w-5 text-accent" />Avisos de clases</h2>{visibleSessions.filter(h => h.estado !== "Programada").map(h => <p key={h.curso + h.dia} className="mt-3 text-sm text-muted-foreground">{cursos.find(c => c.id === h.curso)?.nombre}: clase {h.estado.toLowerCase()} el {h.dia.toLowerCase()}, {h.inicio} – {h.fin}.</p>)}</section>}
          </> : <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">{tab === "Cursos" && role !== "administrador" ? "Mis cursos" : tab}</h2>{tab !== "Cursos" && <input type="search" aria-label={`Buscar ${tab.toLowerCase()}`} placeholder={`Buscar ${tab.toLowerCase()}…`} value={search} onChange={e => setSearch(e.target.value)} className="h-9 w-full rounded-md border border-input bg-card px-3 text-sm sm:w-60" />}</div>
            <Records search={tab === "Cursos" ? "" : search} head={tab === "Cursos" ? ["Código", "Curso", "Créditos", "Docente"] : tab === "Docentes" ? ["Nombre", "Correo", "Especialidad"] : ["Código", "Estudiante", "Ciclo"]} rows={tab === "Cursos" ? matchingCourses.map(c => [c.codigo, c.nombre, String(c.creditos), docentes.find(d => d.id === c.docente)?.nombre ?? "Sin docente"]) : tab === "Docentes" ? docentes.map(d => [d.nombre, d.correo, d.especialidad]) : alumnos.map(a => [a.codigo, a.nombre, String(a.ciclo)])} />
            {tab === "Alumnos" && role === "docente" && <p className="mt-3 text-xs text-muted-foreground">Grupo de ejemplo · Programación Web · SIS-301</p>}
          </>}
        </main>
      </div>
    </div>
  );
}

function Records({ head, rows, search }: { head: string[]; rows: string[][]; search: string }) {
  const filtered = rows.filter(row => normalize(row.join(" ")).includes(normalize(search)));
  return <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full text-left text-sm"><thead className="bg-secondary"><tr>{head.map(h => <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr></thead><tbody className="bg-card">{filtered.map((row, i) => <tr key={i} className="border-t border-border">{row.map((cell, j) => <td key={j} className="px-4 py-4">{cell}</td>)}</tr>)}{!filtered.length && <tr><td colSpan={head.length} className="p-6 text-center text-muted-foreground">No se encontraron resultados.</td></tr>}</tbody></table></div>;
}