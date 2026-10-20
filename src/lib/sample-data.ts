import data from "./epiis-2026-ii.json";

export const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"] as const;
export type Estado = "Programada" | "Suspendida" | "Cancelada";
export type Horario = { curso: string; dia: (typeof dias)[number]; inicio: string; fin: string; aula: string; estado: Estado };
const colors = ["bg-primary/15 text-primary", "bg-success/15 text-success", "bg-accent/25 text-accent-foreground", "bg-navy/10 text-navy", "bg-destructive/10 text-destructive"];
export const docentes = data.docentes;
export const cursos = data.cursos.map(c => ({ ...c, color: colors[(c.ciclo - 1) % colors.length] }));
export const horarios: Horario[] = data.horarios.map(h => ({ ...h, dia: dias.find(d => d === h.dia) ?? "Lunes", estado: "Programada" }));
export const academicSource = { semestre: "2026-II", institucion: "UNAMBA", escuela: "Ingeniería Informática y Sistemas", tipo: "Horario tentativo", fecha: "18 de agosto de 2026" };
export const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
export function teacherName(id: string) { return docentes.find(d => d.id === id)?.nombre ?? "Docente no indicado"; }
export function matchesAula(h: Horario, search: string) {
  return normalize(h.aula).includes(normalize(search));
}
export function matchesCourse(c: (typeof cursos)[number], search: string, by = "todos") {
  const q = normalize(search);
  if (!q) return true;
  if (by === "aula") return horarios.some(h => h.curso === c.id && matchesAula(h, q));
  const text = by === "docente" ? teacherName(c.docente) : by === "curso" ? `${c.nombre} ${c.codigo}` : `${c.nombre} ${c.codigo} ${teacherName(c.docente)}`;
  return normalize(text).includes(q) || (by === "todos" && horarios.some(h => h.curso === c.id && matchesAula(h, q)));
}
export const defaultTeacherId = docentes.find(d => d.nombre === "Rafael Ricardo Quispe Merma")?.id ?? "";
export const previewSessions = horarios.filter(h => cursos.some(c => c.id === h.curso && c.ciclo === 5 && (c.grupo === "A" || c.grupo === "Único")));
export const previewCurrent = previewSessions.find(h => h.dia === "Lunes" && h.inicio === "09:00");
export const previewNext = previewSessions.find(h => h.dia === "Lunes" && h.inicio === "11:00");

export const alumnos = [
  { id: "a1", nombre: "Valeria Gómez", codigo: "20231045", ciclo: 5 },
  { id: "a2", nombre: "Diego Torres", codigo: "20231102", ciclo: 5 },
  { id: "a3", nombre: "Camila Herrera", codigo: "20222087", ciclo: 7 },
  { id: "a4", nombre: "Sebastián Rojas", codigo: "20240311", ciclo: 3 },
  { id: "a5", nombre: "Ana Lucía Vargas", codigo: "20231178", ciclo: 5 },
  { id: "a6", nombre: "Mateo Castillo", codigo: "20222140", ciclo: 7 },
];

