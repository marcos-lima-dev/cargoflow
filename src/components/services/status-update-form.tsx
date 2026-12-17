"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ServiceStatus } from "@/domain/services";
import { updateServiceStatus } from "@/app/servicos/[id]/actions";

const statusLabels: Record<ServiceStatus, string> = {
  requested: "Solicitado",
  registered: "Registrado",
  planned: "Planejado",
  executing: "Em execução",
  completed: "Concluído",
  cancelled: "Cancelado",
};

type StatusUpdateFormProps = {
  serviceId: string;
  currentStatus: ServiceStatus;
  availableStatuses: ServiceStatus[];
  pendingStopsCount: number;
};

export function StatusUpdateForm({
  serviceId,
  currentStatus,
  availableStatuses,
  pendingStopsCount,
}: StatusUpdateFormProps) {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<ServiceStatus>(currentStatus);
  const [cancellationReason, setCancellationReason] = useState("");
  const [feedback, setFeedback] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const result = await updateServiceStatus(
        serviceId,
        selectedStatus,
        cancellationReason,
      );
      setFeedback(result);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div>
      <h3 className="text-sm font-bold text-[#14263f]">Atualizar status</h3>

      {availableStatuses.length > 0 ? (
        <form onSubmit={handleSubmit} className="mt-3 flex flex-wrap items-end gap-3">
          <label className="min-w-0 flex-1 text-xs font-semibold text-slate-600">
            Novo status
            <select
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(event.target.value as ServiceStatus);
                setFeedback(null);
              }}
              disabled={isPending}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-slate-800 outline-none transition focus:border-[#e47b26] focus:ring-2 focus:ring-[#e47b26]/20 disabled:cursor-not-allowed disabled:bg-slate-100"
            >
              <option value={currentStatus}>
                {statusLabels[currentStatus]} (atual)
              </option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </label>

          {selectedStatus === "completed" && pendingStopsCount > 0 && (
            <div
              role="status"
              className="basis-full rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
            >
              <strong>Atenção:</strong>{" "}
              {pendingStopsCount === 1
                ? "Existe 1 parada sem registro de realização."
                : `Existem ${pendingStopsCount} paradas sem registro de realização.`}
              {" "}Você ainda pode concluir o serviço. As paradas pendentes não serão alteradas automaticamente.
            </div>
          )}

          {selectedStatus === "cancelled" && (
            <label className="basis-full text-xs font-semibold text-slate-600">
              Motivo do cancelamento *
              <textarea
                value={cancellationReason}
                onChange={(event) => {
                  setCancellationReason(event.target.value);
                  setFeedback(null);
                }}
                required
                maxLength={500}
                rows={3}
                disabled={isPending}
                placeholder="Descreva por que este serviço está sendo cancelado..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none transition focus:border-[#e47b26] focus:ring-2 focus:ring-[#e47b26]/20 disabled:cursor-not-allowed disabled:bg-slate-100"
              />
              <span className="mt-1 block text-right font-normal text-slate-400">
                {cancellationReason.length}/500 caracteres
              </span>
            </label>
          )}

          <button
            type="submit"
            disabled={isPending || selectedStatus === currentStatus}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#e47b26] px-5 text-sm font-semibold text-white transition hover:bg-[#cf6c1d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Salvando..." : "Salvar status"}
          </button>
        </form>
      ) : (
        <p className="mt-2 text-sm text-slate-500">
          Este serviço está em um status final e não permite novas alterações.
        </p>
      )}

      {feedback && (
        <p
          role={feedback.success ? "status" : "alert"}
          className={`mt-3 text-sm font-medium ${
            feedback.success ? "text-emerald-700" : "text-rose-700"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}
