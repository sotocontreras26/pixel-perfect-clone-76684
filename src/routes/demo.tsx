import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import horarioPdf from "@/assets/horario-epiis.asset.json";
import { useState } from "react";
import { ArrowLeft, CalendarClock, FileText } from "lucide-react";
import { alumnos, cursos, dias, docentes, horarios, teacherName, matchesCourse, matchesAula } from "@/lib/sample-data";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Demo de horarios — UniHorario" },
      { name: "description", content: "Consulta el horario tentativo EPIIS 2026-II de UNAMBA, por ciclo, grupo, curso y docente." },
      { property: "og:title", content: "Demo de horarios — UniHorario" },
      { property: "og:description", content: "Cursos y docentes del horario tentativo EPIIS 2026-II." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Demo,
});

const tabs = ["Horario", "Cursos", "Docentes", "Alumnos"] as const;
const curso = (id: string) => cursos.find((c) => c.id === id);
const estadoCls = { Programada: "bg-success/15 text-success", Suspendida: "bg-accent/25 text-accent-foreground", Cancelada: "bg-destructive/10 text-destructive" };

function Demo() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Horario");
  const [cycle, setCycle] = useState("5");
  const [group, setGroup] = useState("A");
  const [search, setSearch] = useState("");
  const [searchBy, setSearchBy] = useState("todos");
  const matching = cursos.filter(c => (cycle === "todos" || String(c.ciclo) === cycle) && (group === "todos" || c.grupo === group || c.grupo === "Único") && matchesCourse(c, search, searchBy));
  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="bg-gradient-navy text-navy-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold"><CalendarClock className="h-6 w-6 text-accent" />UniHorario</Link>
          <Link to="/" className="flex items-center gap-1 text-sm text-navy-foreground/70 hover:text-navy-foreground"><ArrowLeft className="h-4 w-4" />Inicio</Link>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">UNAMBA · EPIIS · Horario tentativo</p>
          <h1 className="mt-2 text-3xl font-semibold">Semestre 2026-II</h1>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-6 flex flex-wrap items-end gap-3">
          <label className="min-w-0 flex-1 basis-60"><span className="mb-1 block text-sm font-semibold">Buscar por curso, docente o laboratorio</span><input aria-label="Buscar por curso, docente o laboratorio" type="search" placeholder="Curso, docente o laboratorio (p. ej. Lab. 207)…" value={search} onChange={e => setSearch(e.target.value)} className="h-10 w-full rounded-md border border-input bg-card px-3" /></label>
          <label><span className="mb-1 block text-sm font-semibold">Buscar por</span><select aria-label="Buscar por" value={searchBy} onChange={e => setSearchBy(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3"><option value="todos">Curso, docente o laboratorio</option><option value="curso">Nombre del curso</option><option value="docente">Nombre del docente</option><option value="aula">Laboratorio o aula</option></select></label>
          <label><span className="mb-1 block text-sm font-semibold">Ciclo</span><select aria-label="Ciclo académico" value={cycle} onChange={e => setCycle(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3"><option value="todos">Todos</option>{Array.from({length:10}, (_, i) => <option key={i} value={i+1}>{i+1}</option>)}</select></label>
          <label><span className="mb-1 block text-sm font-semibold">Grupo</span><select aria-label="Grupo" value={group} onChange={e => setGroup(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3"><option value="todos">Todos</option>{["A", "B", "C"].map(g => <option key={g}>{g}</option>)}</select></label>
          <Button asChild variant="outline"><a href={horarioPdf.url} target="_blank" rel="noopener noreferrer"><FileText />PDF original</a></Button>
        </div>
        <p className="mb-5 text-sm text-muted-foreground">Horario tentativo del 18 de agosto de 2026 · Alumnos ficticios · Créditos y docentes ausentes no inventados.</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Button key={t} onClick={() => setTab(t)} variant={tab === t ? "default" : "outline"}>{t}</Button>
          ))}
        </div>

        {tab === "Horario" && (
          <div className="grid gap-4 md:grid-cols-5">
            {dias.map((d) => (
              <div key={d} className="rounded-lg border border-border bg-card p-4 shadow-card">
                <p className="mb-3 font-display font-semibold text-navy">{d}</p>
                <div className="space-y-2">
                  {horarios.filter((h) => h.dia === d && matching.some(c => c.id === h.curso) && (searchBy !== "aula" || !search || matchesAula(h, search))).sort((a, b) => a.inicio.localeCompare(b.inicio)).map((h, i) => {
                    const c = curso(h.curso);
                    if (!c) return null;
                    return (
                      <div key={i} className={`rounded-lg p-3 ${c.color}`}>
                        <p className="text-xs font-medium">{c.codigo} · Grupo {c.grupo}</p><p className="text-sm font-semibold">{c.nombre}</p>
                        <p className="text-xs opacity-80">{h.inicio} – {h.fin} · {h.aula}</p>
                        <p className="text-xs opacity-80">{teacherName(c.docente)}</p>
                        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${estadoCls[h.estado]}`}>{h.estado}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "Cursos" && (
          <Table head={["Código", "Curso", "Ciclo", "Grupo", "Docente"]} rows={matching.map((c) => [c.codigo, c.nombre, String(c.ciclo), c.grupo, teacherName(c.docente)])} />
        )}
        {tab === "Docentes" && (
          <Table head={["Nombre", "Cursos identificados"]} rows={docentes.filter(d => matching.some(c => c.docente === d.id)).map((d) => [d.nombre, matching.filter((c) => c.docente === d.id).map((c) => `${c.codigo} · ${c.grupo}`).join(", ")])} />
        )}
        {tab === "Alumnos" && (
          <Table head={["Código", "Nombre", "Ciclo"]} rows={alumnos.map((a) => [a.codigo, a.nombre, String(a.ciclo)])} />
        )}
      </main>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/60 text-navy"><tr>{head.map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-5 py-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
