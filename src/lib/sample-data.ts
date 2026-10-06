export const docentes = [
  { id: "d1", nombre: "Juan Pérez", correo: "jperez@universidad.edu", especialidad: "Desarrollo de software" },
  { id: "d2", nombre: "María Ríos", correo: "mrios@universidad.edu", especialidad: "Bases de datos" },
  { id: "d3", nombre: "Carlos Mendoza", correo: "cmendoza@universidad.edu", especialidad: "Matemáticas" },
  { id: "d4", nombre: "Lucía Fernández", correo: "lfernandez@universidad.edu", especialidad: "Redes y comunicaciones" },
  { id: "d5", nombre: "Andrés Salazar", correo: "asalazar@universidad.edu", especialidad: "Humanidades" },
];

export const alumnos = [
  { id: "a1", nombre: "Valeria Gómez", codigo: "20231045", ciclo: 5 },
  { id: "a2", nombre: "Diego Torres", codigo: "20231102", ciclo: 5 },
  { id: "a3", nombre: "Camila Herrera", codigo: "20222087", ciclo: 7 },
  { id: "a4", nombre: "Sebastián Rojas", codigo: "20240311", ciclo: 3 },
  { id: "a5", nombre: "Ana Lucía Vargas", codigo: "20231178", ciclo: 5 },
  { id: "a6", nombre: "Mateo Castillo", codigo: "20222140", ciclo: 7 },
];

export const cursos = [
  { id: "c1", nombre: "Programación Web", codigo: "SIS-301", creditos: 4, docente: "d1", color: "bg-primary/15 text-primary" },
  { id: "c2", nombre: "Base de Datos", codigo: "SIS-305", creditos: 4, docente: "d2", color: "bg-success/15 text-success" },
  { id: "c3", nombre: "Cálculo II", codigo: "MAT-202", creditos: 3, docente: "d3", color: "bg-accent/25 text-accent-foreground" },
  { id: "c4", nombre: "Estadística", codigo: "MAT-210", creditos: 3, docente: "d3", color: "bg-navy/10 text-navy" },
  { id: "c5", nombre: "Redes de Computadoras", codigo: "SIS-320", creditos: 4, docente: "d4", color: "bg-destructive/10 text-destructive" },
  { id: "c6", nombre: "Ética Profesional", codigo: "HUM-110", creditos: 2, docente: "d5", color: "bg-muted text-muted-foreground" },
];

export const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"] as const;

export type Estado = "Programada" | "Suspendida" | "Cancelada";
export const horarios: { curso: string; dia: (typeof dias)[number]; inicio: string; fin: string; aula: string; estado: Estado }[] = [
  { curso: "c1", dia: "Lunes", inicio: "10:00", fin: "12:00", aula: "Lab. 204", estado: "Programada" },
  { curso: "c2", dia: "Lunes", inicio: "12:00", fin: "14:00", aula: "Aula 112", estado: "Programada" },
  { curso: "c3", dia: "Lunes", inicio: "16:00", fin: "18:00", aula: "Aula 305", estado: "Programada" },
  { curso: "c2", dia: "Martes", inicio: "08:00", fin: "10:00", aula: "Lab. 101", estado: "Programada" },
  { curso: "c6", dia: "Martes", inicio: "14:00", fin: "16:00", aula: "Aula 210", estado: "Programada" },
  { curso: "c1", dia: "Miércoles", inicio: "10:00", fin: "12:00", aula: "Lab. 204", estado: "Suspendida" },
  { curso: "c4", dia: "Miércoles", inicio: "12:00", fin: "14:00", aula: "Aula 108", estado: "Programada" },
  { curso: "c5", dia: "Jueves", inicio: "08:00", fin: "10:00", aula: "Lab. 302", estado: "Programada" },
  { curso: "c3", dia: "Jueves", inicio: "14:00", fin: "16:00", aula: "Aula 305", estado: "Cancelada" },
  { curso: "c5", dia: "Viernes", inicio: "10:00", fin: "12:00", aula: "Lab. 302", estado: "Programada" },
  { curso: "c4", dia: "Viernes", inicio: "14:00", fin: "16:00", aula: "Aula 108", estado: "Programada" },
];
