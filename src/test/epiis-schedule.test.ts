import { describe, expect, it } from "vitest";
import { cursos, docentes, horarios, matchesCourse, teacherName } from "@/lib/sample-data";

describe("Horario EPIIS 2026-II", () => {
  it("includes all ten cycles from the PDF", () => {
    expect([...new Set(cursos.map(c => c.ciclo))].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
  it("preserves the Tuesday software I group A block and room", () => {
    expect(horarios.find(h => h.curso === "AIS53-A" && h.dia === "Martes")).toMatchObject({ inicio: "07:00", fin: "09:00", aula: "Lab. 207", estado: "Programada" });
  });
  it("preserves the Friday one-hour integral calculus groups", () => {
    expect(horarios.find(h => h.curso === "AIS51-B" && h.dia === "Viernes")).toMatchObject({ inicio: "16:00", fin: "17:00", aula: "Lab. 207" });
  });
  it("searches the imported teacher name without accents", () => {
    const course = cursos.find(c => c.id === "AIS53-A");
    expect(course).toBeDefined();
    if (!course) return;
    expect(teacherName(course.docente)).toBe("Rafael Ricardo Quispe Merma");
    expect(matchesCourse(course, "quispe merma", "docente")).toBe(true);
    expect(matchesCourse(course, "Juan Pérez", "docente")).toBe(false);
  });
  it("searches by imported course name and code", () => {
    const course = cursos.find(c => c.id === "AIS34-A");
    expect(course).toBeDefined();
    if (!course) return;
    expect(matchesCourse(course, "base de datos i", "curso")).toBe(true);
    expect(matchesCourse(course, "AIS34", "curso")).toBe(true);
    expect(matchesCourse(course, "calculo", "curso")).toBe(false);
  });
  it("does not invent absent credits or group B teachers", () => {
    expect(cursos.every(c => c.creditos === null)).toBe(true);
    expect(cursos.find(c => c.id === "AIS53-B")?.docente).toBe("");
  });
  it("keeps every meeting linked to a valid group and valid times", () => {
    expect(horarios.length).toBe(300);
    expect(horarios.every(h => cursos.some(c => c.id === h.curso) && h.inicio < h.fin)).toBe(true);
    expect(cursos.every(c => !c.docente || docentes.some(d => d.id === c.docente))).toBe(true);
    expect(new Set(horarios.map(h => `${h.curso}-${h.dia}-${h.inicio}`)).size).toBe(300);
  });
});