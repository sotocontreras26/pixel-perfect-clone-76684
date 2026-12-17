import { createContext, useContext } from "react";
import type { Session } from "@supabase/supabase-js";
import { Link } from "@tanstack/react-router";
export const AccountSessionContext = createContext<{ session: Session | null; ready: boolean; recovery: boolean }>({ session: null, ready: false, recovery: false });
export function AccountLink({ className }: { className: string }) {
  const { session } = useContext(AccountSessionContext);
  return <Link to={session ? '/dashboard' : '/login'} className={className}>{session ? 'Mi cuenta' : 'Iniciar sesión'}</Link>;
}
