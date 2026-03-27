import { Avatar, AvatarFallback } from "@/components/ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const initial = user?.email?.[0]?.toUpperCase() ?? "N";

  return (
    <header className="sticky top-0 z-50 h-14 flex items-center justify-between px-6 bg-[var(--color-surface)]/90 backdrop-blur-sm border-b border-[var(--color-border)]">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-mono font-semibold tracking-[0.12em] uppercase text-[var(--color-text-3)]">
          Noctra
        </span>
        <span className="text-sm font-bold text-[var(--color-text)]">
          Academy
        </span>
      </div>

      {/* Search placeholder */}
      <div className="hidden md:flex items-center gap-2 bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-md px-3 h-8 w-64 text-xs text-[var(--color-text-3)] cursor-pointer hover:border-[var(--color-border-2)]">
        <span>Buscar tema o tecnología...</span>
        <kbd className="ml-auto font-mono text-[10px] bg-[var(--color-surface-3)] px-1.5 py-0.5 rounded">
          ⌘K
        </kbd>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Lang switcher ES/EN */}
        <LocaleSwitcher />

        {/* Avatar + Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-full focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
              <Avatar className="h-8 w-8 cursor-pointer">
                <AvatarFallback className="bg-[var(--color-surface-2)] text-[var(--color-text)] text-xs font-bold border border-[var(--color-border)]">
                  {initial}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold text-[var(--color-text)]">
                  {user?.user_metadata?.full_name ?? "Usuario"}
                </span>
                <span className="text-[11px] text-[var(--color-text-3)]">
                  {user?.email}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configuración</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-[var(--color-danger)]">
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
