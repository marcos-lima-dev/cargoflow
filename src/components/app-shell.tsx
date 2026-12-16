import Link from "next/link";
import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  active?: "overview" | "services";
};

function Brand() {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 px-5 py-6 max-md:justify-center max-md:px-2">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f28b32] text-xl font-extrabold text-white shadow-lg shadow-black/10">
        C
      </div>
      <div className="min-w-0 max-md:hidden">
        <strong className="block text-lg font-bold tracking-tight text-white">
          CargoFlow
        </strong>
        <span className="block text-[9px] font-semibold tracking-[1.5px] text-slate-400">
          GESTÃO DE TRANSPORTE
        </span>
      </div>
    </div>
  );
}

function Sidebar({ active }: { active: AppShellProps["active"] }) {
  const linkBase =
    "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors max-md:justify-center max-md:px-0";

  const inactiveLink = "text-slate-300 hover:bg-white/10 hover:text-white";
  const activeLink = "bg-[#f28b32] text-white shadow-md shadow-black/10";

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-[#14263f] text-white max-md:w-16">
      <Brand />

      <div className="px-5 pt-7 text-[9px] font-bold tracking-[1.5px] text-slate-500 max-md:hidden">
        MENU PRINCIPAL
      </div>

      <nav className="flex flex-1 flex-col gap-2 px-4 pt-4 max-md:px-2" aria-label="Menu principal">
        <Link
          href="/"
          title="Visão geral"
          aria-current={active === "overview" ? "page" : undefined}
          className={`${linkBase} ${active === "overview" ? activeLink : inactiveLink}`}
        >
          <span className="text-lg" aria-hidden="true">▦</span>
          <span className="max-md:hidden">Visão geral</span>
        </Link>

        <Link
          href="/servicos/novo"
          title="Serviços"
          aria-current={active === "services" ? "page" : undefined}
          className={`${linkBase} ${active === "services" ? activeLink : inactiveLink}`}
        >
          <span className="text-lg" aria-hidden="true">▤</span>
          <span className="max-md:hidden">Serviços</span>
        </Link>

        <div className={`${linkBase} cursor-not-allowed text-slate-500`} title="Clientes — em desenvolvimento">
          <span className="text-lg" aria-hidden="true">♧</span>
          <span className="max-md:hidden">Clientes</span>
        </div>

        <div className={`${linkBase} cursor-not-allowed text-slate-500`} title="Frota — em desenvolvimento">
          <span className="text-lg" aria-hidden="true">▱</span>
          <span className="max-md:hidden">Frota</span>
        </div>

        <div className={`${linkBase} cursor-not-allowed text-slate-500`} title="Ocorrências — em desenvolvimento">
          <span className="text-lg" aria-hidden="true">◉</span>
          <span className="max-md:hidden">Ocorrências</span>
        </div>
      </nav>

      <div className="border-t border-white/10 p-5 max-md:hidden">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="size-2 rounded-full bg-emerald-400" />
          <span>Banco de dados conectado</span>
        </div>
        <div className="mt-4 text-[10px] text-slate-500">
          CargoFlow · Versão inicial
        </div>
      </div>
    </aside>
  );
}

export function AppShell({ children, active }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <Sidebar active={active} />
      <div className="ml-64 min-h-screen min-w-0 max-md:ml-16">
        {children}
      </div>
    </div>
  );
}
