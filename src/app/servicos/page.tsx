import { Suspense } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { prisma } from "@/lib/prisma";
import type { ServiceStatus } from "@/domain/services";

const statuses: ServiceStatus[] = [
  "requested",
  "registered",
  "planned",
  "executing",
  "completed",
  "cancelled",
];

const statusLabels: Record<ServiceStatus, string> = {
  requested: "Solicitado",
  registered: "Registrado",
  planned: "Planejado",
  executing: "Em execução",
  completed: "Concluído",
  cancelled: "Cancelado",
};

const statusStyles: Record<ServiceStatus, string> = {
  requested: "bg-slate-100 text-slate-700",
  registered: "bg-sky-100 text-sky-800",
  planned: "bg-blue-100 text-blue-800",
  executing: "bg-amber-100 text-amber-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
};

function StatusBadge({ status }: { status: ServiceStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

type SearchParams = Promise<{
  q?: string;
  status?: string;
  attention?: string;
}>;

async function ServicesContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const query = params.q?.trim() ?? "";
  const status = statuses.includes(params.status as ServiceStatus)
    ? (params.status as ServiceStatus)
    : undefined;
  const attention = params.attention === "true";

  const services = await prisma.service.findMany({
    where: {
      ...(query
        ? {
            OR: [
              { client: { contains: query, mode: "insensitive" } },
              { id: { contains: query, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(status ? { status } : {}),
      ...(attention
        ? { occurrences: { some: { status: "pending" } } }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    include: {
      stops: {
        orderBy: { sequence: "asc" },
      },
      occurrences: {
        where: { status: "pending" },
        select: { description: true },
      },
    },
  });

  const hasFilters = Boolean(query || status || attention);

  return (
    <AppShell active="services">
      <main className="min-w-0">
        <header className="flex min-h-18 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 max-sm:px-4">
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" className="text-slate-500 transition-colors hover:text-[#e47b26]">
              Início
            </Link>
            <span className="text-slate-300">/</span>
            <strong className="font-semibold text-slate-800">Serviços</strong>
          </div>

          <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 max-sm:hidden">
            <span className="size-2 rounded-full bg-emerald-500" />
            AMBIENTE LOCAL
          </span>
        </header>

        <div className="mx-auto w-full max-w-7xl space-y-7 p-6 max-sm:space-y-5 max-sm:p-4">
          <section className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.16em] text-[#e47b26]">
                OPERAÇÃO
              </span>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#14263f] sm:text-3xl">
                Serviços
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Consulte e acompanhe os serviços de transporte registrados.
              </p>
            </div>

            <Link
              href="/servicos/novo"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#e47b26] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#cc6b1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e47b26]"
            >
              <span aria-hidden="true" className="text-lg">+</span>
              Novo serviço
            </Link>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <form
              action="/servicos"
              method="get"
              className="grid grid-cols-1 items-end gap-4 md:grid-cols-[minmax(220px,1.5fr)_minmax(160px,1fr)_minmax(160px,1fr)_auto]">
              <div>
                <label htmlFor="q" className="mb-2 block text-xs font-semibold text-slate-600">
                  Buscar serviço
                </label>
                <input
                  id="q"
                  name="q"
                  type="search"
                  defaultValue={query}
                  placeholder="Cliente ou identificação..."
                  className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#e47b26] focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="status" className="mb-2 block text-xs font-semibold text-slate-600">
                  Situação
                </label>
                <select
                  id="status"
                  name="status"
                  defaultValue={status ?? ""}
                  className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#e47b26] focus:ring-2 focus:ring-orange-100"
                >
                  <option value="">Todas as situações</option>
                  {statuses.map((item) => (
                    <option key={item} value={item}>
                      {statusLabels[item]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="attention" className="mb-2 block text-xs font-semibold text-slate-600">
                  Atenção
                </label>
                <select
                  id="attention"
                  name="attention"
                  defaultValue={attention ? "true" : ""}
                  className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#e47b26] focus:ring-2 focus:ring-orange-100"
                >
                  <option value="">Todos os serviços</option>
                  <option value="true">Precisam de atenção</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="min-h-11 flex-1 rounded-lg bg-[#14263f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#203b5e]"
                >
                  Filtrar
                </button>
                {hasFilters && (
                  <Link
                    href="/servicos"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                  >
                    Limpar
                  </Link>
                )}
              </div>
            </form>
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-[#14263f]">
                  Todos os serviços
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Registros encontrados na base de dados.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                {services.length} {services.length === 1 ? "registro" : "registros"}
              </span>
            </div>

            {services.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500">
                  ▤
                </div>
                <strong className="mt-4 block text-sm font-semibold text-slate-700">
                  {hasFilters
                    ? "Nenhum serviço encontrado"
                    : "Nenhum serviço cadastrado"}
                </strong>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  {hasFilters
                    ? "Não encontramos serviços com os filtros informados. Experimente alterar os critérios da busca."
                    : "Os serviços cadastrados aparecerão nesta lista."}
                </p>
                {hasFilters ? (
                  <Link
                    href="/servicos"
                    className="mt-5 inline-flex text-sm font-semibold text-[#d96f20] hover:underline"
                  >
                    Limpar filtros
                  </Link>
                ) : (
                  <Link
                    href="/servicos/novo"
                    className="mt-5 inline-flex text-sm font-semibold text-[#d96f20] hover:underline"
                  >
                    Cadastrar primeiro serviço
                  </Link>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] border-collapse text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-[11px] font-bold tracking-wider text-slate-500">
                      <th className="px-5 py-4">IDENTIFICAÇÃO</th>
                      <th className="px-5 py-4">CLIENTE</th>
                      <th className="px-5 py-4">ORIGEM E DESTINO</th>
                      <th className="px-5 py-4">DATA</th>
                      <th className="px-5 py-4">SITUAÇÃO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {services.map((service) => {
                      const firstStop = service.stops[0];
                      const lastStop = service.stops[service.stops.length - 1];

                      return (
                        <tr key={service.id} className="transition-colors hover:bg-slate-50/80">
                          <td className="px-5 py-4">
                            <Link
                              href={`/servicos/${service.id}`}
                              className="font-mono text-xs font-semibold text-[#d96f20] transition-colors hover:text-[#a94f12] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e47b26]"
                            >
                              {service.id}
                            </Link>
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm font-semibold text-slate-800">
                              {service.client}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex min-w-48 flex-col gap-1 text-xs text-slate-600">
                              <span>{firstStop?.address ?? "Não informado"}</span>
                              <span className="text-[#e47b26]">↓</span>
                              <span>{lastStop?.address ?? "Não informado"}</span>
                              {service.stops.length > 2 && (
                                <span className="mt-1 text-[11px] text-slate-400">
                                  + {service.stops.length - 2} paradas intermediárias
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                            {firstStop?.scheduledAt
                              ? new Intl.DateTimeFormat("pt-BR", {
                                  day: "2-digit",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }).format(firstStop.scheduledAt)
                              : "—"}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex flex-col items-start gap-2">
                              <StatusBadge status={service.status} />

                              {service.status === "cancelled" &&
                                service.cancellationReason && (
                                  <p
                                    className="line-clamp-2 max-w-64 text-xs leading-5 text-slate-500"
                                    title={service.cancellationReason}
                                  >
                                    <span className="font-semibold text-slate-700">
                                      Motivo:
                                    </span>{" "}
                                    {service.cancellationReason}
                                  </p>
                                )}

                              {service.occurrences.length > 0 && (
                                <span
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700"
                                  title={service.occurrences
                                    .map((occurrence) => occurrence.description)
                                    .join(" | ")}
                                >
                                  <span className="size-1.5 rounded-full bg-amber-500" />
                                  Atenção
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </AppShell>
  );
}


export default function ServicesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <AppShell active="services">
          <main className="p-6">
            <div className="mx-auto max-w-7xl rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              Carregando serviços...
            </div>
          </main>
        </AppShell>
      }
    >
      <ServicesContent searchParams={searchParams} />
    </Suspense>
  );
}
