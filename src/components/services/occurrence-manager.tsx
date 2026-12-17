"use client";

import { useState, useTransition } from "react";
import type {
  OccurrenceStatus,
  OccurrenceType,
} from "@/domain/occurrences";
import {
  createServiceOccurrence,
  resolveServiceOccurrence,
} from "@/app/servicos/[id]/actions";

interface Occurrence {
  id: string;
  type: OccurrenceType;
  description: string;
  status: OccurrenceStatus;
  createdAt: string;
  resolvedAt: string | null;
}

const occurrenceLabels: Record<OccurrenceType, string> = {
  delay: "Atraso",
  address_issue: "Problema no endereço",
  damage: "Avaria ou dano",
  documentation: "Documentação",
  communication: "Comunicação",
  other: "Outro",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function OccurrenceManager({
  serviceId,
  occurrences,
}: {
  serviceId: string;
  occurrences: Occurrence[];
}) {
  const [type, setType] = useState<OccurrenceType>("other");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    startTransition(async () => {
      const result = await createServiceOccurrence(
        serviceId,
        type,
        description,
      );

      setMessage(result.message);

      if (result.success) {
        setDescription("");
      }
    });
  }

  function handleResolve(occurrenceId: string) {
    setMessage("");

    startTransition(async () => {
      const result = await resolveServiceOccurrence(
        serviceId,
        occurrenceId,
      );

      setMessage(result.message);
    });
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-[#14263f]">
          Ocorrências operacionais
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Registre situações que exigem atenção e acompanhe sua resolução.
        </p>
      </div>

      <form onSubmit={handleCreate} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="occurrence-type"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Tipo de ocorrência
          </label>
          <select
            id="occurrence-type"
            value={type}
            onChange={(event) =>
              setType(event.target.value as OccurrenceType)
            }
            className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#e47b26] focus:ring-2 focus:ring-orange-100"
          >
            {Object.entries(occurrenceLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="occurrence-description"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Descrição
          </label>
          <textarea
            id="occurrence-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={1000}
            required
            rows={3}
            placeholder="Descreva o que aconteceu..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#e47b26] focus:ring-2 focus:ring-orange-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">
            {description.length}/1000
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending || !description.trim()}
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#e47b26] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#cf6b1c] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Salvando..." : "Registrar ocorrência"}
        </button>
      </form>

      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"
        >
          {message}
        </p>
      )}

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-slate-800">
            Histórico de ocorrências
          </h3>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {occurrences.length}
          </span>
        </div>

        {occurrences.length === 0 ? (
          <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            Nenhuma ocorrência registrada para este serviço.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {occurrences.map((occurrence) => (
              <article
                key={occurrence.id}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {occurrenceLabels[occurrence.type]}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      occurrence.status === "pending"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {occurrence.status === "pending"
                      ? "Pendente"
                      : "Resolvida"}
                  </span>
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                  {occurrence.description}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  Registrada em {formatDate(occurrence.createdAt)}
                </p>

                {occurrence.resolvedAt && (
                  <p className="mt-1 text-xs text-emerald-700">
                    Resolvida em {formatDate(occurrence.resolvedAt)}
                  </p>
                )}

                {occurrence.status === "pending" && (
                  <button
                    type="button"
                    onClick={() => handleResolve(occurrence.id)}
                    disabled={isPending}
                    className="mt-4 min-h-9 rounded-lg border border-emerald-200 px-3 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Resolver ocorrência
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
