import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ServiceForm } from "@/components/services/service-form";

export default function NewServicePage() {
  return (
    <AppShell active="services">
      <main className="min-w-0">
        <header className="flex min-h-18 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 max-sm:px-4">
          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/"
              className="text-slate-500 transition hover:text-[#14263f]"
            >
              Início
            </Link>
            <span className="text-slate-300">/</span>
            <strong className="font-semibold text-slate-800">
              Novo serviço
            </strong>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 max-sm:hidden">
              <span className="size-2 rounded-full bg-emerald-500" />
              AMBIENTE LOCAL
            </span>
            <div
              className="flex size-9 items-center justify-center rounded-full bg-[#14263f] text-xs font-bold text-white"
              aria-label="Operação"
            >
              OP
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl space-y-8 p-6 max-sm:space-y-6 max-sm:p-4">
          <section>
            <span className="text-xs font-bold tracking-[0.16em] text-[#e47b26]">
              GESTÃO DE TRANSPORTE
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#14263f] sm:text-3xl">
              Novo serviço
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Registre as informações e organize as etapas da operação.
            </p>
          </section>

          <ServiceForm />

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
            <span>
              <strong className="font-semibold text-slate-600">CargoFlow</strong>{" "}
              — Cada serviço no caminho certo.
            </span>
            <span>Projeto em desenvolvimento</span>
          </footer>
        </div>
      </main>
    </AppShell>
  );
}
