import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AppShell } from "@/components/app-shell";
import { prisma } from "@/lib/prisma";
import type { ServiceStatus } from "@/domain/services";
import { allowedStatusTransitions } from "@/domain/service-status";
import { StatusUpdateForm } from "@/components/services/status-update-form";
import { OccurrenceManager } from "@/components/services/occurrence-manager";
import { StopExecutionButton } from "@/components/services/stop-execution-button";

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

const stopLabels = {
  pickup: "Coleta",
  delivery: "Entrega",
  other: "Parada intermediária",
};

function formatDate(date: Date, includeTime = true) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    day: "2-digit",
    month: "long",
    year: "numeric",
    ...(includeTime
      ? { hour: "2-digit", minute: "2-digit" }
      : {}),
  }).format(date);
}

async function ServiceDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();

  const { id } = await params;

  const service = await prisma.service.findUnique({
    where: { id },
    include: {
      stops: {
        orderBy: { sequence: "asc" },
      },
      occurrences: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!service) {
    notFound();
  }

  return (
    <AppShell active="services">
      <main className="min-w-0">
        <header className="flex min-h-18 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 max-sm:px-4">
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" className="text-slate-500 hover:text-[#e47b26]">
              Início
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/servicos" className="text-slate-500 hover:text-[#e47b26]">
              Serviços
            </Link>
            <span className="text-slate-300">/</span>
            <strong className="font-semibold text-slate-800">Detalhes</strong>
          </div>
          <span className="text-xs font-semibold tracking-wide text-slate-500 max-sm:hidden">
            AMBIENTE LOCAL
          </span>
        </header>

        <div className="mx-auto w-full max-w-5xl space-y-6 p-6 max-sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.16em] text-[#e47b26]">
                OPERAÇÃO
              </span>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#14263f] sm:text-3xl">
                Detalhes do serviço
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Consulte as informações e o percurso deste serviço.
              </p>
            </div>

            <Link
              href="/servicos"
              className="inline-flex min-h-10 items-center rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
            >
              Voltar para serviços
            </Link>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  IDENTIFICAÇÃO DO SERVIÇO
                </span>
                <p className="mt-2 break-all font-mono text-sm font-semibold text-slate-700">
                  {service.id}
                </p>
                <h2 className="mt-4 text-xl font-bold text-[#14263f]">
                  {service.client}
                </h2>
              </div>

              <span
                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[service.status]}`}
              >
                {statusLabels[service.status]}
              </span>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <StatusUpdateForm
                serviceId={service.id}
                currentStatus={service.status}
                availableStatuses={allowedStatusTransitions[service.status]}
                pendingStopsCount={service.stops.filter((stop) => !stop.executedAt).length}
              />
            </div>

            {service.cancellationReason && (
              <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 p-4">
                <p className="text-sm font-bold text-rose-800">
                  Motivo do cancelamento
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-rose-700">
                  {service.cancellationReason}
                </p>
              </div>
            )}

            <div className="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  CADASTRADO EM
                </span>
                <p className="mt-1 text-sm text-slate-800">
                  {formatDate(service.createdAt)}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  ÚLTIMA ATUALIZAÇÃO
                </span>
                <p className="mt-1 text-sm text-slate-800">
                  {formatDate(service.updatedAt)}
                </p>
              </div>
            </div>

            {service.notes && (
              <div className="mt-5 border-t border-slate-100 pt-5">
                <h3 className="text-xs font-semibold text-slate-500">
                  OBSERVAÇÕES DO SERVIÇO
                </h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                  {service.notes}
                </p>
              </div>
            )}
          </section>

          <OccurrenceManager
            serviceId={service.id}
            occurrences={service.occurrences.map((occurrence) => ({
              ...occurrence,
              createdAt: occurrence.createdAt.toISOString(),
              resolvedAt: occurrence.resolvedAt?.toISOString() ?? null,
            }))}
          />

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#14263f]">
                  Percurso do serviço
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Paradas organizadas na sequência cadastrada.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                {service.stops.length}{" "}
                {service.stops.length === 1 ? "parada" : "paradas"}
              </span>
            </div>

            <div className="mt-6 space-y-0">
              {service.stops.map((stop, index) => (
                <div key={stop.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {index !== service.stops.length - 1 && (
                    <div className="absolute left-[15px] top-9 h-full w-px bg-slate-200" />
                  )}

                  <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[#e47b26] bg-white text-xs font-bold text-[#d96f20]">
                    {stop.sequence}
                  </div>

                  <div className="min-w-0 flex-1 rounded-lg border border-slate-100 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#d96f20]">
                        {stopLabels[stop.type]}
                      </span>
                      {stop.executedAt ? (
                        <span className="text-xs font-semibold text-emerald-700">
                          Realizada
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Horário previsto
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-semibold text-slate-800">
                      {stop.description}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {stop.address}
                    </p>

                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <span className="text-xs font-semibold text-slate-500">
                          PREVISTO
                        </span>
                        <p className="mt-1 text-slate-700">
                          {formatDate(stop.scheduledAt)}
                        </p>
                      </div>
                      {stop.executedAt && (
                        <div>
                          <span className="text-xs font-semibold text-slate-500">
                            REALIZADO EM
                          </span>
                          <p className="mt-1 text-slate-700">
                            {formatDate(stop.executedAt)}
                          </p>
                        </div>
                      )}
                    </div>

                    {!stop.executedAt &&
                      service.status !== "completed" &&
                      service.status !== "cancelled" && (
                        <StopExecutionButton
                          serviceId={service.id}
                          stopId={stop.id}
                        />
                      )}

                    {stop.notes && (
                      <div className="mt-4 border-t border-slate-200 pt-3">
                        <span className="text-xs font-semibold text-slate-500">
                          OBSERVAÇÕES
                        </span>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                          {stop.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  );
}

export default function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <AppShell active="services">
          <main className="p-6 text-sm text-slate-500">
            Carregando detalhes do serviço...
          </main>
        </AppShell>
      }
    >
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}
