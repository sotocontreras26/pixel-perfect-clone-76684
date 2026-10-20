import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarClock, Clock, ListOrdered, CalendarDays, Info, Check, Bell, Monitor, Smartphone, Tablet,
  Users, BookOpen, ShieldCheck, LogIn, UserCircle, Sun, GraduationCap, Presentation, Menu, X, ChevronDown, MapPin,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cursos, dias, teacherName, previewSessions, previewCurrent, previewNext } from "@/lib/sample-data";
const currentCourse = cursos.find(c => c.id === previewCurrent?.curso);
const nextCourse = cursos.find(c => c.id === previewNext?.curso);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UniHorario – Tu horario universitario, siempre a tu alcance" },
      { name: "description", content: "Consulta tu clase actual, tus próximas clases y tu horario semanal desde una sola plataforma universitaria." },
      { property: "og:title", content: "UniHorario – Tu horario universitario, siempre a tu alcance" },
      { property: "og:description", content: "Organiza tu tiempo. Consulta tu horario. Llega preparado a cada clase." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Inicio", "#inicio"], ["Características", "#caracteristicas"], ["Cómo funciona", "#como-funciona"],
  ["Beneficios", "#beneficios"], ["Preguntas frecuentes", "#faq"],
] as const;

function Index() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Roles />
      <Realtime />
      <Notifications />
      <Devices />
      <Admin />
      <HowItWorks />
      <Benefits />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className={`flex items-center gap-2 font-display text-xl font-semibold ${light ? "text-navy-foreground" : "text-navy"}`}>
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground"><CalendarClock className="h-5 w-5" /></span>
      UniHorario
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:inline-flex">Iniciar sesión</Link>
          <button aria-label="Menú" onClick={() => setOpen(!open)} className="rounded-lg p-2 lg:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-5 py-4 lg:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5 font-medium">{l}</a>)}
          <Link to="/login" className="mt-3 block rounded-lg bg-primary py-3 text-center font-semibold text-primary-foreground">Iniciar sesión</Link>
        </div>
      )}
    </header>
  );
}

function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className={`text-sm font-semibold uppercase tracking-widest ${light ? "text-accent" : "text-primary"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-semibold sm:text-4xl ${light ? "text-navy-foreground" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`}>{text}</p>}
    </Reveal>
  );
}

const week = dias.map(d => ({ d: d.slice(0, 3), c: previewSessions.filter(h => h.dia === d).slice(0, 4).map((h, i) => { const c = cursos.find(c => c.id === h.curso); return [c?.nombre ?? "Tutoría", i, c?.color ?? "bg-muted"] as const; }) }));

function Hero() {
  return (
    <section id="inicio" className="relative pt-28 pb-20 sm:pt-36">
      <div className="absolute inset-0 -z-10 grid-dots [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-success" /> Organiza tu tiempo. Consulta tu horario.
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
            Tu horario universitario, <span className="text-primary">simple, organizado</span> y siempre disponible.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Consulta tu clase actual, revisa tus próximas clases y organiza toda tu semana desde una sola plataforma.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-float transition hover:-translate-y-0.5">Iniciar sesión</Link>
            <Link to="/demo" className="rounded-xl border border-border bg-card px-6 py-3.5 font-semibold text-navy transition hover:border-primary/40">Conocer la plataforma</Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Todo lo que necesitas para organizar tu jornada académica, en un solo lugar.</p>
        </Reveal>
        <Reveal delay={150}><DashboardMock /></Reveal>
      </div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-float">
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-5 py-3">
          <div className="flex gap-1.5"><span className="h-3 w-3 rounded-full bg-destructive/60" /><span className="h-3 w-3 rounded-full bg-accent" /><span className="h-3 w-3 rounded-full bg-success/70" /></div>
          <span className="text-xs text-muted-foreground">Lunes · 09:42 · Ejemplo EPIIS</span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <div className="rounded-xl bg-gradient-navy p-4 text-navy-foreground">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />Clase actual</p>
            <p className="mt-2 font-display text-lg font-semibold">{currentCourse?.nombre}</p>
            <p className="mt-1 text-sm text-navy-foreground/70">{teacherName(currentCourse?.docente ?? "")}</p>
            <div className="mt-3 flex justify-between text-sm"><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{previewCurrent?.aula}</span><span>{previewCurrent?.inicio} – {previewCurrent?.fin}</span></div>
            <div className="mt-3 h-1.5 rounded-full bg-navy-foreground/15"><div className="h-full w-[35%] rounded-full bg-accent" /></div>
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Próxima clase</p>
            <p className="mt-2 font-display text-lg font-semibold text-navy">{nextCourse?.nombre}</p>
            <p className="mt-1 text-sm text-muted-foreground">{teacherName(nextCourse?.docente ?? "")}</p>
            <div className="mt-3 flex justify-between text-sm text-muted-foreground"><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{previewNext?.aula}</span><span>{previewNext?.inicio} – {previewNext?.fin}</span></div>
          </div>
        </div>
        <div className="px-5 pb-5">
          <p className="mb-3 text-sm font-semibold text-navy">Horario semanal</p>
          <div className="grid grid-cols-5 gap-2">
            {week.map((w) => (
              <div key={w.d} className="space-y-1.5">
                <p className="text-center text-xs font-medium text-muted-foreground">{w.d}</p>
                {[0, 1, 2, 3].map((slot) => {
                  const c = w.c.find((x) => x[1] === slot);
                  return <div key={slot} className={`h-9 truncate rounded-md px-1.5 py-1 text-[10px] font-semibold leading-tight ${c ? c[2] : "bg-muted/60"}`}>{c?.[0]}</div>;
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  [Clock, "Clase actual", "Consulta rápidamente qué clase tienes en este momento, incluyendo curso, docente, aula y horario."],
  [ListOrdered, "Próximas clases", "Visualiza las siguientes clases del día para anticiparte y organizar mejor tus actividades."],
  [CalendarDays, "Horario semanal", "Consulta toda tu programación académica de la semana desde una vista clara y ordenada."],
  [Info, "Información de cada clase", "Conoce el curso, docente, aula, día, hora de inicio, hora de finalización y estado de la clase."],
] as const;

function Features() {
  return (
    <section id="caracteristicas" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="¿Qué puedes hacer?" title="Todo tu horario, en un solo lugar" text="UniHorario centraliza la información académica que necesitas para organizar mejor tu tiempo y consultar tus clases de manera rápida y confiable." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-primary/30">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-semibold text-navy">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3">
          <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${light ? "bg-accent text-accent-foreground" : "bg-success/15 text-success"}`}><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
          <span className={light ? "text-navy-foreground/90" : "text-foreground"}>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function Roles() {
  return (
    <section className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Una plataforma pensada para ti" title="Funciones según tu rol" text="El sistema muestra información y herramientas distintas para alumnos, profesores y administradores." />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-border bg-card p-8 shadow-card sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary"><GraduationCap className="h-4 w-4" />Para estudiantes</span>
              <h3 className="mt-5 text-2xl font-semibold text-navy">Organiza mejor tu vida universitaria</h3>
              <p className="mt-3 mb-7 text-muted-foreground">Encuentra rápidamente tus clases, consulta tu horario y conoce qué viene después sin perder tiempo buscando información.</p>
              <CheckList items={["Consulta tu clase actual", "Revisa tus próximas clases", "Visualiza tu horario semanal", "Busca cursos de tu horario", "Recibe avisos sobre cambios o cancelaciones"]} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-3xl bg-gradient-navy p-8 text-navy-foreground shadow-float sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-foreground/10 px-3 py-1 text-sm font-semibold text-accent"><Presentation className="h-4 w-4" />Para profesores</span>
              <h3 className="mt-5 text-2xl font-semibold">Controla tu programación académica</h3>
              <p className="mt-3 mb-7 text-navy-foreground/70">Consulta tus clases asignadas y comunica oportunamente cualquier suspensión o cancelación.</p>
              <CheckList light items={["Consulta tus clases actuales", "Revisa tus próximas clases", "Consulta aulas y horarios", "Suspende o cancela clases asignadas", "Notifica a los estudiantes afectados"]} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Realtime() {
  const hours = ["07:00", "09:00", "11:00", "13:00", "16:00"];
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-24 text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead light eyebrow="Información en tiempo real" title="Siempre sabrás qué viene después" text="Tu horario se actualiza conforme avanza el tiempo. Cuando una clase comienza o termina, la plataforma actualiza automáticamente tu clase actual y tus próximas clases." />
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="relative flex justify-between">
            <div className="absolute inset-x-0 top-[7px] h-0.5 bg-navy-foreground/15" />
            <div className="absolute left-0 top-[7px] h-0.5 w-[33%] bg-accent" />
            {hours.map((h, i) => (
              <div key={h} className="relative flex flex-col items-center gap-3">
                <span className={`h-4 w-4 rounded-full border-2 ${i === 1 ? "border-accent bg-accent ring-4 ring-accent/30" : i < 1 ? "border-accent bg-accent" : "border-navy-foreground/40 bg-navy"}`} />
                <span className={`text-sm font-semibold ${i === 1 ? "text-accent" : "text-navy-foreground/60"}`}>{h}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="h-full rounded-2xl bg-card p-6 text-card-foreground shadow-float">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-success" />Clase actual</p>
              <p className="mt-3 font-display text-2xl font-semibold text-navy">{currentCourse?.nombre}</p>
              <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><UserCircle className="h-4 w-4" />Docente: {teacherName(currentCourse?.docente ?? "")}</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />Aula: {previewCurrent?.aula}</p>
                <p className="flex items-center gap-2"><Clock className="h-4 w-4" />{previewCurrent?.inicio} – {previewCurrent?.fin}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-center rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Próxima clase</p>
              <p className="mt-3 font-display text-xl font-semibold">{nextCourse?.nombre}</p>
              <p className="mt-2 text-sm text-navy-foreground/70">{previewNext?.inicio} – {previewNext?.fin}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Notifications() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Notificaciones</p>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">Los cambios importantes no pasarán desapercibidos</h2>
          <p className="mt-4 text-lg text-muted-foreground">Si una clase es suspendida o cancelada, los estudiantes afectados recibirán una notificación dentro de la plataforma y por correo electrónico.</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6 shadow-float">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/25 text-accent-foreground"><Bell className="h-5 w-5" /></span>
              <div className="flex-1">
                <div className="flex items-center justify-between"><p className="font-semibold text-navy">Horario tentativo</p><span className="text-xs text-muted-foreground">2026-II</span></div>
                <p className="mt-1 font-display text-lg font-semibold text-primary">{currentCourse?.nombre}</p>
                <p className="mt-2 text-sm text-muted-foreground">{previewCurrent?.dia} · {previewCurrent?.inicio} – {previewCurrent?.fin} · {previewCurrent?.aula}</p>
                <p className="mt-2 text-sm"><span className="font-semibold text-navy">Fuente:</span> <span className="text-muted-foreground">Horario EPIIS · UNAMBA.</span></p>
                <Link to="/demo" className="mt-5 inline-flex rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground">Ver horario</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MiniSchedule({ rows = 3 }: { rows?: number }) {
  const items = previewSessions.filter(h => h.dia === "Lunes").map(h => [cursos.find(c => c.id === h.curso)?.nombre ?? "Tutoría", h.inicio, "bg-primary"]);
  return (
    <div className="space-y-2">
      {items.slice(0, rows).map(([n, h, c]) => (
        <div key={n} className="flex items-center gap-2 rounded-md bg-muted/70 p-2">
          <span className={`h-6 w-1 rounded-full ${c}`} />
          <span className="flex-1 truncate text-[11px] font-semibold text-navy">{n}</span>
          <span className="text-[10px] text-muted-foreground">{h}</span>
        </div>
      ))}
    </div>
  );
}

function Devices() {
  return (
    <section className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Accede desde cualquier dispositivo" title="Tu horario contigo, donde lo necesites" text="Consulta tu programación desde una computadora, tablet o celular. La plataforma se adapta a cualquier pantalla sin perder sus funciones principales." />
        <Reveal className="mt-16 flex flex-wrap items-end justify-center gap-8">
          <div className="text-center">
            <div className="w-72 rounded-xl border-[6px] border-navy bg-card p-3 shadow-float sm:w-96">
              <div className="grid grid-cols-[1fr_1.5fr] gap-3">
                <div className="rounded-md bg-gradient-navy p-2 text-navy-foreground"><p className="text-[9px] font-bold text-accent">AHORA</p><p className="text-xs font-semibold">{currentCourse?.nombre}</p><p className="text-[10px] opacity-70">{previewCurrent?.aula}</p></div>
                <MiniSchedule rows={4} />
              </div>
            </div>
            <div className="mx-auto h-3 w-24 rounded-b-lg bg-navy" />
            <p className="mt-4 flex items-center justify-center gap-2 font-semibold text-navy"><Monitor className="h-4 w-4 text-primary" />Computadora</p>
          </div>
          <div className="text-center">
            <div className="w-44 rounded-2xl border-[6px] border-navy bg-card p-3 shadow-float"><MiniSchedule rows={4} /></div>
            <p className="mt-4 flex items-center justify-center gap-2 font-semibold text-navy"><Tablet className="h-4 w-4 text-primary" />Tablet</p>
          </div>
          <div className="text-center">
            <div className="w-28 rounded-[1.25rem] border-[5px] border-navy bg-card p-2 shadow-float"><div className="mx-auto mb-2 h-1 w-8 rounded-full bg-navy/20" /><MiniSchedule rows={3} /></div>
            <p className="mt-4 flex items-center justify-center gap-2 font-semibold text-navy"><Smartphone className="h-4 w-4 text-primary" />Celular</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const admin = [
  [Users, "Gestión de usuarios", "Crear, modificar, activar y desactivar cuentas de alumnos y profesores."],
  [BookOpen, "Gestión académica", "Registrar cursos, docentes, aulas y horarios."],
  [ShieldCheck, "Control de horarios", "Detectar posibles cruces de docentes o aulas antes de guardar una programación."],
] as const;

function Admin() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Para administradores" title="Una gestión académica más ordenada" text="Los administradores pueden mantener actualizadas las cuentas, cursos, aulas, docentes y horarios desde una plataforma centralizada." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {admin.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-navy-foreground"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-semibold text-navy">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  [LogIn, "Inicia sesión", "Ingresa con las credenciales proporcionadas por la institución."],
  [UserCircle, "Consulta tu información", "El sistema identifica tu rol y muestra las funciones correspondientes."],
  [Sun, "Organiza tu día", "Consulta tu clase actual, próximas clases y horario semanal."],
] as const;

function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="¿Cómo funciona?" title="Empieza en tres pasos" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card">
                <span className="absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none text-primary/10">0{i + 1}</span>
                <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground"><Icon className="h-6 w-6" /></span>
                <h3 className="relative mt-6 text-xl font-semibold text-navy">{t}</h3>
                <p className="relative mt-2 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = ["Información académica centralizada", "Consulta rápida del horario", "Información personalizada según el usuario", "Actualización automática de clases", "Notificaciones de cambios importantes", "Acceso desde computadora, tablet y celular", "Interfaz sencilla y fácil de utilizar"];
  return (
    <section id="beneficios" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Beneficios</p>
          <h2 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">Menos confusión.<br /><span className="text-primary">Más organización.</span></h2>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it} delay={i * 60}>
              <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-success/15 text-success"><Check className="h-4 w-4" strokeWidth={3} /></span>
                <span className="text-sm font-medium">{it}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["¿Quiénes pueden usar UniHorario?", "Estudiantes, profesores y administradores de la institución. Cada uno ve las funciones correspondientes a su rol."],
  ["¿Cómo obtengo mis credenciales?", "Las credenciales de acceso son proporcionadas por la institución."],
  ["¿Mi horario se actualiza automáticamente?", "Sí. La clase actual y las próximas clases se actualizan conforme avanza el día y cuando se registran cambios en el horario."],
  ["¿Cómo me entero si una clase se suspende?", "Recibirás una notificación dentro de la plataforma y por correo electrónico."],
  ["¿Puedo consultar mi horario desde el celular?", "Sí. UniHorario funciona en computadora, tablet y celular."],
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" />
        <div className="mt-12 space-y-3">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 60}>
              <div className="rounded-xl border border-border bg-card shadow-card">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-navy" aria-expanded={open === i}>
                  {q}<ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <p className="px-5 pb-5 text-muted-foreground">{a}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-5 py-24">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-navy px-6 py-16 text-center text-navy-foreground shadow-float sm:px-16 sm:py-20">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-5xl">Empieza a organizar tu jornada académica de una manera más inteligente.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-navy-foreground/70">Todo tu horario, tus clases y la información que necesitas, en un solo lugar.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/login" className="rounded-xl bg-accent px-7 py-3.5 font-semibold text-accent-foreground transition hover:-translate-y-0.5">Iniciar sesión</Link>
            <a href="#caracteristicas" className="rounded-xl border border-navy-foreground/25 px-7 py-3.5 font-semibold transition hover:bg-navy-foreground/10">Conocer más</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy py-14 text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <Logo light />
          <p className="mt-4 text-sm text-navy-foreground/60">Organizando tu tiempo académico de manera simple y eficiente.</p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {[["Inicio", "#inicio"], ["Características", "#caracteristicas"], ["Cómo funciona", "#como-funciona"], ["Preguntas frecuentes", "#faq"]].map(([l, h]) => (
            <a key={h} href={h} className="text-navy-foreground/70 hover:text-navy-foreground">{l}</a>
          ))}
          <Link to="/login" className="text-navy-foreground/70 hover:text-navy-foreground">Iniciar sesión</Link>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-navy-foreground/10 px-5 pt-6 text-sm text-navy-foreground/50">© 2026 UniHorario. Todos los derechos reservados.</p>
    </footer>
  );
}
