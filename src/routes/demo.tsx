import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CalendarClock } from "lucide-react";
import { alumnos, cursos, dias, docentes, horarios } from "@/lib/sample-data";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Demo de horarios — UniHorario" },
      { name: "description", content: "Explora UniHorario con datos de ejemplo de docentes, alumnos, cursos y horarios." },
      { property: "og:title", content: "Demo de horarios — UniHorario" },
      { property: "og:description", content: "Horario semanal, cursos, docentes y alumnos de ejemplo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Demo,
});

const tabs = ["Horario", "Cursos", "Docentes", "Alumnos"] as const;
const curso = (id: string) => cursos.find((c) => c.id === id)!;
const docente = (id: string) => docentes.find((d) => d.id === id)!;
const estadoCls = { Programada: "bg-success/15 text-success", Suspendida: "bg-accent/25 text-accent-foreground", Cancelada: "bg-destructive/10 text-destructive" };

function Demo() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Horario");
  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="bg-gradient-navy text-navy-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold"><CalendarClock className="h-6 w-6 text-accent" />UniHorario</Link>
          <Link to="/" className="flex items-center gap-1 text-sm text-navy-foreground/70 hover:text-navy-foreground"><ArrowLeft className="h-4 w-4" />Inicio</Link>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Datos de ejemplo</p>
          <h1 className="mt-2 text-3xl font-semibold">Semestre 2026-II</h1>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === t ? "bg-primary text-primary-foreground" : "bg-card text-navy hover:bg-muted"}`}>{t}</button>
          ))}
        </div>

        {tab === "Horario" && (
          <div className="grid gap-4 md:grid-cols-5">
            {dias.map((d) => (
              <div key={d} className="rounded-2xl border border-border bg-card p-4 shadow-card">
                <p className="mb-3 font-display font-semibold text-navy">{d}</p>
                <div className="space-y-2">
                  {horarios.filter((h) => h.dia === d).map((h, i) => {
                    const c = curso(h.curso);
                    return (
                      <div key={i} className={`rounded-lg p-3 ${c.color}`}>
                        <p className="text-sm font-semibold">{c.nombre}</p>
                        <p className="text-xs opacity-80">{h.inicio} – {h.fin} · {h.aula}</p>
                        <p className="text-xs opacity-80">{docente(c.docente).nombre}</p>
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
          <Table head={["Código", "Curso", "Créditos", "Docente"]} rows={cursos.map((c) => [c.codigo, c.nombre, String(c.creditos), docente(c.docente).nombre])} />
        )}
        {tab === "Docentes" && (
          <Table head={["Nombre", "Correo", "Especialidad", "Cursos"]} rows={docentes.map((d) => [d.nombre, d.correo, d.especialidad, cursos.filter((c) => c.docente === d.id).map((c) => c.nombre).join(", ")])} />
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
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/60 text-navy"><tr>{head.map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-5 py-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
