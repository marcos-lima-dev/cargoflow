import { StopExecutionButton } from "@/components/services/stop-execution-button";
import type { ServiceStatus } from "@/domain/services";

type StopType = "pickup" | "delivery" | "other";

interface RouteStop {
  id: string;
  sequence: number;
  type: StopType;
  description: string;
  address: string;
  scheduledAt: string;
  executedAt: string | null;
  notes: string | null;
}

interface ServiceRouteProps {
  stops: RouteStop[];
  serviceId: string;
  serviceStatus: ServiceStatus;
}

const stopLabels: Record<StopType, string> = {
  pickup: "Coleta",
  delivery: "Entrega",
  other: "Parada intermediária",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function StopCard({ stop, serviceId, canExecute }: {
  stop: RouteStop;
  serviceId: string;
  canExecute: boolean;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-slate-100 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`text-xs font-bold uppercase tracking-wide ${stop.executedAt ? "text-emerald-700" : "text-amber-700"}`}>
          {stopLabels[stop.type]}
        </span>
        {stop.executedAt ? (
          <span className="text-xs font-semibold text-emerald-700">Realizada</span>
        ) : (
          <span className="text-xs font-medium text-amber-700">Pendente</span>
        )}
      </div>
      <h3 className="mt-2 font-semibold text-slate-800">{stop.description}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{stop.address}</p>
      <div className="mt-4 grid gap-3 text-sm">
        <div>
          <span className="text-xs font-semibold text-slate-500">PREVISTO</span>
          <p className="mt-1 text-slate-700">{formatDate(stop.scheduledAt)}</p>
        </div>
        {stop.executedAt && (
          <div>
            <span className="text-xs font-semibold text-slate-500">REALIZADO EM</span>
            <p className="mt-1 text-slate-700">{formatDate(stop.executedAt)}</p>
          </div>
        )}
      </div>
      {canExecute && !stop.executedAt && (
        <StopExecutionButton serviceId={serviceId} stopId={stop.id} />
      )}
      {stop.notes && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <span className="text-xs font-semibold text-slate-500">OBSERVAÇÕES</span>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-600">{stop.notes}</p>
        </div>
      )}
    </div>
  );
}

export function ServiceRoute({ stops, serviceId, serviceStatus }: ServiceRouteProps) {
  const canExecute = serviceStatus !== "completed" && serviceStatus !== "cancelled";
  const completedCount = stops.filter((stop) => stop.executedAt).length;
  const firstPendingIndex = stops.findIndex((stop) => !stop.executedAt);
  const completedPrefixCount = firstPendingIndex === -1 ? stops.length : firstPendingIndex;
  const progressWidth = stops.length > 1 && completedPrefixCount > 1
    ? `${((completedPrefixCount - 1) / (stops.length - 1)) * 100}%`
    : "0%";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#14263f]">Percurso do serviço</h2>
          <p className="mt-1 text-sm text-slate-500">Acompanhe cada etapa da trajetória do serviço.</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
          {completedCount} de {stops.length} realizadas
        </span>
      </div>

      {stops.length === 0 ? (
        <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
          Este serviço ainda não possui paradas cadastradas.
        </p>
      ) : (
        <>
          <div className="mt-7 hidden overflow-x-auto pb-2 sm:block">
            <div className="min-w-full" style={{ minWidth: `${stops.length * 220}px` }}>
              <div className="relative grid items-center" style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(220px, 1fr))` }}>
                <div className="absolute top-4 h-1 -translate-y-1/2 rounded-full bg-amber-400" style={{ left: `${50 / stops.length}%`, right: `${50 / stops.length}%` }}>
                  <div className="h-full rounded-full bg-linear-to-r from-amber-400 to-emerald-500 transition-[width] duration-700 ease-in-out motion-reduce:transition-none" style={{ width: progressWidth }} />
                </div>
                {stops.map((stop) => (
                  <div key={stop.id} className="relative z-10 flex justify-center">
                    <div className={`flex size-9 items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-all duration-700 ease-out motion-reduce:transition-none ${stop.executedAt ? "scale-105 border-emerald-600 bg-emerald-500 text-white" : "border-amber-500 bg-amber-100 text-amber-800"}`}>
                      {stop.sequence}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid items-start gap-0" style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(220px, 1fr))` }}>
                {stops.map((stop) => (
                  <div key={stop.id} className="min-w-0 px-3 first:pl-1 last:pr-1">
                    <StopCard stop={stop} serviceId={serviceId} canExecute={canExecute} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-0 sm:hidden">
            {stops.map((stop, index) => (
              <div key={stop.id} className="relative flex gap-4 pb-7 last:pb-0">
                {index < stops.length - 1 && (
                  <div className="absolute bottom-0 left-4 top-9 w-1 bg-amber-400"><div className={`absolute inset-0 bg-linear-to-b from-amber-400 to-emerald-500 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${stop.executedAt && stops[index + 1]?.executedAt ? "opacity-100" : "opacity-0"}`} /></div>
                )}
                <div className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-all duration-700 ease-out motion-reduce:transition-none ${stop.executedAt ? "scale-105 border-emerald-600 bg-emerald-500 text-white" : "border-amber-500 bg-amber-100 text-amber-800"}`}>
                  {stop.sequence}
                </div>
                <div className="min-w-0 flex-1">
                  <StopCard stop={stop} serviceId={serviceId} canExecute={canExecute} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
