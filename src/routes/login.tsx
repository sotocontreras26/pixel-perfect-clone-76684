import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, ArrowLeft } from "lucide-react";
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
        <form className="w-full max-w-sm space-y-5" onSubmit={(e) => e.preventDefault()}>
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
          <div>
            <h2 className="text-3xl font-semibold">Iniciar sesión</h2>
            <p className="mt-1 text-muted-foreground">Bienvenido de nuevo a UniHorario.</p>
          </div>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Correo institucional</span>
            <input type="email" required placeholder="usuario@universidad.edu" className="w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Contraseña</span>
            <input type="password" required placeholder="••••••••" className="w-full rounded-lg border border-input bg-card px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <Button disabled className="h-12 w-full">Ingresar</Button>
          <p className="text-sm text-muted-foreground">El acceso con cuentas reales todavía no está habilitado.</p>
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
