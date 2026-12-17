import { Suspense } from "react";
import { connection } from "next/server";
import { AppShell } from "@/components/app-shell";
import { prisma } from "@/lib/prisma";
import type { ServiceStatus } from "@/domain/services";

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

async function Dashboard() {
  await connection();

  const services = await prisma.service.findMany({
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

  const totalServices = services.length;
  const executingServices = services.filter(
    (service) => service.status === "executing",
  ).length;
  const completedServices = services.filter(
    (service) => service.status === "completed",
  ).length;
  const attentionServices = services.filter(
    (service) => service.occurrences.length > 0,
  );

  const metrics = [
    {
      label: "Total de serviços",
      value: totalServices,
      detail: "Serviços registrados",
      icon: "▤",
      iconStyle: "bg-blue-50 text-blue-700",
    },
    {
      label: "Em execução",
      value: executingServices,
      detail: "Operações em andamento",
      icon: "↗",
      iconStyle: "bg-orange-50 text-orange-700",
    },
    {
      label: "Concluídos",
      value: completedServices,
      detail: "Serviços finalizados",
      icon: "✓",
      iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Precisam de atenção",
      value: attentionServices.length,
      detail: "Verificações necessárias",
      icon: "!",
      iconStyle: "bg-rose-50 text-rose-700",
    },
  ];

  const today = new Date();

  return (
    <AppShell active="overview">
      <main id="visao-geral" className="min-w-0">
        <header className="flex min-h-18 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 max-sm:px-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-500">Início</span>
            <span className="text-slate-300">/</span>
            <strong className="font-semibold text-slate-800">
              Visão geral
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
          <section className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.16em] text-[#e47b26]">
                PAINEL OPERACIONAL
              </span>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#14263f] sm:text-3xl">
                Visão geral da operação
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Acompanhe os serviços de transporte e mantenha tudo no caminho
                certo.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span className="text-2xl text-[#e47b26]">▦</span>
              <div>
                <strong className="block text-sm font-semibold capitalize text-slate-800">
                  {new Intl.DateTimeFormat("pt-BR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }).format(today)}
                </strong>
                <span className="text-xs capitalize text-slate-500">
                  {new Intl.DateTimeFormat("pt-BR", {
                    weekday: "long",
                  }).format(today)}
                </span>
              </div>
            </div>
          </section>

          <section
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            aria-label="Indicadores operacionais"
          >
            {metrics.map((metric) => (
              <article
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                key={metric.label}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-500">
                    {metric.label}
                  </span>
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-lg font-bold ${metric.iconStyle}`}
                  >
                    {metric.icon}
                  </span>
                </div>
                <strong className="mt-4 block text-3xl font-bold tracking-tight text-[#14263f]">
                  {metric.value}
                </strong>
                <span className="mt-1 block text-xs text-slate-500">
                  {metric.detail}
                </span>
              </article>
            ))}
          </section>

          {attentionServices.length > 0 && (
            <section className="flex items-center gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-700">
                !
              </div>
              <div className="min-w-0 flex-1">
                <strong className="block text-sm font-bold text-amber-950">
                  Existem serviços que precisam de atenção
                </strong>
                <p className="mt-1 text-sm leading-5 text-amber-800">
                  Há {attentionServices.length}{" "}
                  {attentionServices.length === 1
                    ? "serviço sinalizado"
                    : "serviços sinalizados"}{" "}
                  para verificação da equipe operacional.
                </p>
              </div>
            </section>
          )}

          <section
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            id="servicos"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div>
                <span className="text-xs font-bold tracking-[0.16em] text-[#e47b26]">
                  ACOMPANHAMENTO
                </span>
                <h2 className="mt-1 text-xl font-bold text-[#14263f]">
                  Serviços recentes
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Uma visão rápida das últimas movimentações.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                {totalServices}{" "}
                {totalServices === 1 ? "registro" : "registros"}
              </span>
            </div>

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
                  {services.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-14 text-center">
                        <strong className="block text-sm font-semibold text-slate-700">
                          Nenhum serviço cadastrado
                        </strong>
                        <p className="mt-2 text-sm text-slate-500">
                          Os serviços cadastrados aparecerão aqui.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    services.map((service) => {
                      const orderedStops = service.stops;

                      return (
                        <tr
                          key={service.id}
                          className="transition-colors hover:bg-slate-50/80"
                        >
                          <td className="px-5 py-4">
                            <strong className="font-mono text-xs font-semibold text-slate-600">
                              {service.id}
                            </strong>
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm font-semibold text-slate-800">
                              {service.client}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex min-w-48 flex-col gap-1 text-xs text-slate-600">
                              <span>
                                {orderedStops[0]?.address ?? "Não informado"}
                              </span>
                              <span className="text-[#e47b26]">↓</span>
                              <span>
                                {orderedStops[orderedStops.length - 1]
                                  ?.address ?? "Não informado"}
                              </span>
                              {orderedStops.length > 2 && (
                                <span className="mt-1 text-[11px] text-slate-400">
                                  + {orderedStops.length - 2} paradas
                                  intermediárias
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                            {orderedStops[0]?.scheduledAt
                              ? new Intl.DateTimeFormat("pt-BR", {
                                  day: "2-digit",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }).format(orderedStops[0].scheduledAt)
                              : "—"}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex flex-col items-start gap-2">
                              <StatusBadge status={service.status} />
                              {service.occurrences.length > 0 && (
                                <span
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700"
                                  title={service.occurrences
                                    .map((occurrence) => occurrence.description)
                                    .join(" | ")}
                                >
                                  <span className="size-1.5 rounded-full bg-rose-500" />
                                  Atenção
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>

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

export default function Home() {
  return (
    <Suspense
      fallback={
        <AppShell active="overview">
          <main className="min-w-0 p-6">
            <p className="text-sm text-slate-500">
              Carregando painel operacional...
            </p>
          </main>
        </AppShell>
      }
    >
      <Dashboard />
    </Suspense>
  );
}
